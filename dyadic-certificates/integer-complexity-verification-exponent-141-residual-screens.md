# Exponent 141: independent additive screening of the unit-branch residuals

Let Q=(2^141−1)/7. The following necessary screens use only residue and growth envelopes. The later [v30 joint replay](dag-v30-residual-closure.md) supplies the current residual bounds.

Exact results (targets shown with disallowed maximum leaf budgets).

Q = 398227592830903984670280683440149312606793, budget 274: coarse width 81, exact-small growth filter 60, then 42 survive all seven modular envelope checks.

Q−1 = 398227592830903984670280683440149312606792, budget 273: coarse width 54, exact-small growth filter 44, then 29 survive all seven checks.

Q−2 = 398227592830903984670280683440149312606791, budget 272: coarse width 36, exact-small growth filter 30, then 22 survive all seven checks.

The coarse width 81 independently reproduces the denominator reported in v23. Our inexpensive filters are weaker than prior replay and close no frontier obligation. Both a=1 and a=2 survive the independent Q screen.

Reproduction and soundness. With at most t leaves, E(t) is the greatest value. Seed E(1)=1 and maximize over smaller positive budget splits and both arithmetic operations. In every additive split n=a+b with a≤b, if a receives i leaves then 2E(t−i)≥n, hence a≤max_i E(i) over those i. The three resulting scan caps before filtering are 162, 108, 81. For each a in that range first use the least i with E(i)≥a to obtain the coarse filter. Next compute the true C(a) up to the largest cap by trying all positive sums and proper divisors for each a in increasing order. Keep a only if E(t−C(a))≥n−a.

For a check modulo m, let R[t,r] be the exact greatest value in residue r achievable with at most t leaves, or 0 if no positive value is achievable. Initialize R[1,1]=1. Carry the previous row forward. For each positive budget split combine the residue maxima for both + and ×, placing each result into the corresponding residue and taking maxima. A nonempty residue maximum has a witness; each operation is increasing in each positive child, and the result class is determined by the two child classes, proving the recurrence. Enumerating unordered budget splits suffices by commutativity. A split is excluded if R[t−C(a),(n−a) mod m]<n−a. All arithmetic was BigInt except small indices and exact small costs. Use m in {5,7,11,13,17,19,31}. Respective exclusion counts ordered Q, Q−1, Q−2:

5: 13, 13, 5

7: 13, 11, 6

11: 15, 13, 7

13: 16, 14, 7

17: 15, 14, 6

19: 16, 14, 7

31: 16, 13, 6

Union exclusions: 18, 15, 8.

Remaining Q: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 45, 48, 54.

Remaining Q−1: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 30, 32, 36.

Remaining Q−2: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 24.

Partial product audit. Trial division through 20,000 found Q−1=2³·3²·47·139·846615458337381126312313305611147917 and Q−2=17·23425152519464940274722393143538194859223. These are exact decompositions; the large cofactors are not declared prime or completely factored. Missing factorization evidence must not count as an excluded root. Next: compare the exact-small survivor lists against the newest residual certificates, then target one uncovered divisor or additive dependency with a complete reusable proof. Do not count these screens again as new closures.
