# Paired ternary digit bounds for mixed integer complexity

Let C(n) count the fewest literal ones in a formula using addition and multiplication. Let λ(n) = 3 log₃ n, η = 2 − λ(2), δ(n) = C(n) − λ(n), and s(n) be the ternary digit sum. The standard maximum-value theorem gives δ ≥ 0. The proof below uses the earlier project results for all rows through a = 79 and pure powers through 84. The run on 80 repeats an already checked row. The extension beyond 80 can instead start from the previous all-height certificate through 80.

## 1. A budget for products of small terminal values

Take an optimal formula for n with defect ≤ 8.01. Stop at values ≤ 512. At a larger product continue on both sides. At a larger sum x + y, x ≤ y, retain x as a single terminal and continue on y. Costs of subexpressions are optimal. The smaller child costs at most δ(x+y) + λ(2), hence at most 9 ones and x ≤ 27. This applies inductively since defect is additive at products and the following charge is positive at these sums.

For x = 1 the defect increase over y is at least 1 − λ(513/512) > .99. Treat this terminal as free. For x ≥ 2 the increase is δ(x) + λ(xy/(x+y)). The second term exceeds .99, since for x = 2 use y ≥ 511 and for x ≥ 3 use xy/(x+y) ≥ 3/2. Thus with q retained sums,

    .99 q + sum of terminal defects (excluding units) ≤ δ(n).

Write each terminal as u times a power of three, with 3 not dividing u. Call u its core. The small table verifies 2^(C(v)−3v₃(v)) ≥ u² at each terminal v, implying δ(v) ≥ η log₂ u. For any z in hundredths of a leaf, define S(z) to bound the digit sum of a product of cores with total terminal defect ≤ z/100.

For z ≤ 410, round each individual terminal defect DOWN in hundredths by exact comparison. For each core keep the lowest rounded price. Multiply these cores with arbitrary repetitions at total rounded price ≤ 410. The code stores the cheapest price c(u) for each resulting core. This is unbounded knapsack by product. If a generator is already represented at lower or equal price, its copies can be replaced by copies of that representation. All nonunit generators have positive price. S(z) is the maximum s(u) among entries of price ≤ z. This relaxation only enlarges the possibilities. For z > 410, choose h with ηh > z/100, and r with 3^r ≥ 2^h. All such products are below 3^r, so use S(z) = 2r. This analytic bound uses actual terminal defects.

## 2. Paired selections

If δ(n) ≤ Z/100, put w = Z − 99q. Assign one bit to each retained sum. Keep the indicated child at each sum and both children at every product. This chooses a term in the expanded formula. Every term occurs at least once among the 2^q assignments, even when some bits go unused. Ternary digit sum is subadditive and a ternary shift preserves it. Consequently

    s(n) ≤ 2^q S(w).

For q ≥ 1 and w ≤ 410, pair each assignment with its bitwise complement. The terminal occurrences common to the two selections are precisely those reached through products only. Indeed, the first intervening sum on a terminal's path routes the two assignments to opposite sides. The product m of the common cores divides n. After removing the common part the selected terminal sets are disjoint. If their core products are u and v, the budget therefore implies

    c(m) + c(u) + c(v) ≤ w.

It follows that for some listed m dividing n,

    s(n) ≤ 2^(q−1) max [s(mu)+s(mv)]  over c(u)+c(v) ≤ w−c(m).

The code computes the maximum using prefix maxima indexed by remaining price. Different pairs may have different u and v. Nothing requires the maximum for one pair to be attained simultaneously by the other pairs. This is an upper bound. Commonality refers to occurrences, irrespective of accidental arithmetic gcds.

## 3. Removing the infinite height dimension

In a fixed row take the smallest failing b. A proper product would use two smaller smooth factors, each covered by earlier rows or smaller heights. The standard construction gives the matching upper bound. Only a sum can fail and b ≥ 1 by the pure prerequisite. For N = 2^a 3^b the defect of a failure is at most ηa − 1. The code chooses D in hundredths so D/100 ≥ ηa − 1 + .001. It verifies D ≤ 801 and λ(2) < 1.99, so the smaller summand x costs ≤ 9 and x ≤ 27. It also checks λ(N/(N−x)) < .001 using N ≥ 2^a. The residual n = N−x has defect ≤ Z/100 for Z = D − 100C(x).

For b ≥ 3 the last b ternary digits of n are the complement of x−1, giving exactly

    s(n) = s(2^a−1) + 2b − s(x−1).

The unpaired inequality maximized over 0 ≤ q ≤ floor(Z/99) gives a finite upper bound on b. Heights 1 and 2 are handled directly. The paired inequality then tests each remaining residual. The resulting list can have gaps. Only the listed requests require recursive checks. No monotonicity in b is assumed.

For intermediate requests (n,t), if t−λ(n) ≤ z/100 and the unpaired envelope at z is below s(n), the request is impossible too. The code tries z in steps of ten hundredths. Each tested threshold is sufficient on its own. It computes ceiling roots in three congruence classes and uses ceil(r/3) = ceil(ceil(r)/3). No floating-point comparisons decide proof branches.

## 4. Product coverage in the remaining finite search

Here use leaf units. The constants A, F, Q, W and Y are stored in thousandths in check.py. They satisfy F = A + .999, Q = D/100 − 1, W = Q − F and Y = W − .999. A is 1.99 for rows 80–83 and 2.03 for 84. The direct table now reaches 4096. For a sum above it, a smaller value x ≤ 5 costs x ones. The charge over the larger child's defect is at least .999x by the exact check (4097/(4097−x))^3000 ≤ 3^x for each x from 1 to 5, verified in test_bounds.py.

Every recursive request requiring expansion is checked to have budget defect at most Q ≤ 7.01, so the smaller summand costs at most eight and its value is at most 18 (λ(2) < 1.99). Exact small costs and the growth test cover all these sums. For products split an optimum into atoms admitting no optimal proper product decomposition. Their defects are nonnegative and sum to the total. Only optimal coverage is required.

* The basic catalogue includes all optimal values through defect A. Generate by cost, adding 1 through 4 or splitting off one additive atom. The smaller additive side costs ≤ A + λ(2) < 5. The cost layers can include redundant expressions, which are safe. At a query of defect ≤ A only the last four budgets need checking by growth.
* At defect ≤ 2A some atom has defect ≤ half the budget defect. Rounded-up half-budget gates or the full basic list cover it. Where the budget exceeds 2A the code uses the full basic list as well.
* Ordinary extra atoms through defect F have a smaller summand of cost at most five. Four and five already cost too much by the charge above. Adding 1, 2 or 3 to a basic entry suffices. At defect ≤ 2F at least one atom is covered.
* For a product above 2F with no covered atom, there must be exactly two atoms since 3F > Q. Each has defect ≤ W. For n ≡ 5 modulo 6, one factor is 5 modulo 6. Otherwise require budget defect ≤ Q−.600 and either n is not 1 modulo 9 or t ≤ 160. The former forces a factor different from 1 modulo 9. The latter permits all residues at costs up to 160. These guards are checked, never assumed.
* A required special atom above 4096 opens as x+y with x ≤ 5 by growth. Four and five are excluded by W < 3.996. For x = 2 or 3 a basic entry suffices by W−1.998 ≤ A. For x = 1, y has defect ≤ Y. If the atom is 5 modulo 6 then 3 does not divide y. In the tighter branch the defect of y is ≤ Y−.600 and 9 cannot divide y unless its cost is at most 160. The child catalogue therefore keeps 3-free entries through Y and entries divisible by 3 through Y−.600, excluding multiples of 9 above cost 160. At products of a retained optimal child each factor satisfies the same restrictions. At sums, Y < 2.997 permits only 1 or 2 added to the basic catalogue by Y−.999 ≤ A. Bucketing by min(v₃,2) permits discarding entire Cartesian products whose valuation sum is too high. The branch covering all residues at small cost is essential for (2^81·3−1)/5, which is 1 modulo 9.

Screening by divisibility into the product of targets retains every factor of any individual target. The first pass records requests without the two extra lists. The second regenerates the recursion with both filtered lists. A previously unlisted high query must pass an explicit defect guard Q−A, and the full unfiltered list through half that guard is then used. A newly needed special target would stop the computation. Thus skipped edges in the first pass cannot certify a target by themselves. Every actual recursive edge decreases n. For each endpoint request, rejecting all sums and the covering set of products rules out any saving.
