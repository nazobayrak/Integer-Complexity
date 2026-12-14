# Frontier 141: ranked residue and targeted divisor descent

12 December 2026 (Chicago). New finite conditional bound: **273 <= C(2^141) <= 282**, assuming the project's reported equality through 140. No whole-exponent certificate or literature priority is claimed.

## Context
The preceding shared-split-frontier-135 note targeted 135. The more recent Drive note `Extension through k = 140.md` (https://docs.google.com/document/d/1VKsuCmt7C2gHOIntEYHY3V2pcE7HRg7z/edit) reports a completed local certificate for 135–140; it was read but not independently replayed here. We therefore moved to 141. The previous ranked-residue, additive-atom and dyadic-descent approaches are reused; the new work is their combination at this exponent and the targeted residual certificates below.

## 1. Exhaustive root reduction
Write N=2^141, C(N)=282-s, s>=1, assuming all smaller powers have canonical cost. A product root is impossible by minimality. Flatten the root sums. A binary grouping with both sides >=N/3 would require each side to cost more than 140 (the exact maximum E(140) is smaller than N/3), exceeding budget 281. If no summand exceeds 2N/3, either a summand is in [N/3,2N/3] or a greedy accumulation first crosses N/3 with total below 2N/3. Hence there is a unique dominant product B=N-A>2N/3. The complement A is positive and optimally priced, as are all displayed factors and their proper subproducts. Put t=282-s-C(A). If j is the first cost with E(j)>2N/3, then A<=E(282-s-j). At s=1 this gives A<=243; exact small complexities and E(t)>=B reduce this to 114. For any s>=12, the screen below excludes every candidate at cap 270 (s=12), and hence every larger saving by monotonicity. No reliance on a floating logarithm enters the exclusions.

## 2. Ranked residue bound
At each cost cap c and residue r mod m keep the largest R distinct achievable values F(c,r), and separately G(c,r) for nontrivial product-root formulas (both factors >1). Combine every smaller cost split with addition and multiplication; carry the previous cap forward. This is exact: if an operand is below the largest R values in its residue, fixing the other operand produces R distinct larger results in the same output residue, by strict monotonicity. For nontrivial products these replacement operands are still >1. Therefore such a pair cannot produce an output among the top R distinct values. A target absent from a full list and above its minimum is impossible; an incomplete list is exhaustive. Below a full list the result is unknown. Use the maximum lower cost over all moduli. The code uses uint256_t; even the crude bound 2^(c-1) is unnecessary, since the exact E(289)<2^154, and the candidate results at every transition are values of formulas within the current cap. No overflow occurs.

Baseline maxima: m=11,13,16,19,23,27,31,32,37,49,64,81,96,125,128. Ranked tables: R=64 for m=1 and R=4 for m=7,11,16,27,32. Exact C through 2000 from all additive and proper product splits. At each n and candidate additive cost c, larger child >=ceil(n/2) requires j=min{l:E(l)>=ceil(n/2)}. The smaller child lies in [1,min(floor(n/2),E(c-j))]. Check all such values with exact C(a) and ranked lower bound on C(n-a); if the width exceeds 2000, do not reject. This yields additive-root lower labels L_+(n).

## 3. Conditional lattice cap and unique even atom
Flatten B into factors whose roots are additive, each >1. Every partition is a path on the divisor lattice with edge label L_+(f). The direct 1->B edge is forbidden. Since each displayed subgroup d is optimal, its total cost cannot exceed a constructive Horner upper bound U(d). If q=2^j divides both A and d, replacing A by A/q and d by d/q gives N/q and forces subgroup cost <= U(d/q)+2j-s-C(A)+C(A/q). This conditional upper cap is not an unrestricted lower bound. Every genuine path survives the lower-cost prefix test. If v2(B)=1, exactly one flattened atom f is even, and it is proper. Enumerating all even proper divisors f suffices to test L_+(f)+L(B/f)<=t and L_+(f)<=cap(f). This avoids building the 98,304-vertex A=2 divisor lattice. For incomplete factorizations the scan does not reject the branch, and for the large A=32 lattice it reports unknown unless a modular screen rejects it.

## 4. Completed runs
The rank screen alone leaves 47 roots for s>=1 (48 without ranks), and the complete certified divisor cases exclude 9 more: A=19,25,28,29,33,37,44,54,56. Hence 38 root corrections remain at s>=1. A<=56 is a uniform consequence. Counts at exact hypothesis saving s (caps are also necessary for saving at least s, with descent cap weakened accordingly):

| s | Growth candidates | Ranked root survivors | After lattice/unique-even-atom screen |
|---:|---:|---:|---:|
|1|114|47|38|
|2|80|32|27|
|3|60|24|23|
|4|44|19|18|
|5|30|14|12|
|6|23|9|7|
|7|17|7|5|
|8|11|5|4|
|9|9|3|2|
|10|6|2|2|
|11|4|2|0|
|12|3|0|0|

At s=10 the two roots are A=1,2. At s=11 both fail. The baseline without rank information still leaves A=1 at s=11; rank information increases the dominant-product path lower bound there from 270 to 271.

## 5. Targeted certificate excluding s=10
A=1: the complete divisor lattice of 2^141-1 has 64 vertices. Enumerating all unordered additive-atom paths costing at most 271 under lower labels leaves exactly one path: (7,398227592830903984670280683440149312606793), with labels 6 and 265. For the large atom n, the complete small-child scan at cost 265 leaves only 1+(n-1), with residual budget 264. Complete verified factorization of n-1 is 2^3 * 3^2 * 47 * 139 * 178481 * 2796203 * 168749965921 * 10052678938039. Its additive-root lower bound is 266, and the minimum nontrivial product-root path label is 265. Thus C(n-1)>=265 and the only viable additive split fails.

A=2: valuation of B is 1. Among all 49,152 even divisors (including B), the proper-divisor screen at total product budget 270 leaves exactly one even atom n=185839543321088526179464318938736345883170, with odd complement 15, labels 262 and 8. Its additive scan at budget 262 leaves only 1+(n-1), residual budget 261. Complete verified factorization of n-1 is 3^3 * 1858081 * 3166129 * 377409678313 * 3100045615288331. Additive-root lower bound is 264 and nontrivial product-root lower bound is 263. Thus this path fails too.

Both residual lower bounds are unconditional computational statements using the exact recurrence and certified factorizations. The deduction about N depends on smaller dyadic equality. Since a saving >=10 is excluded, C(2^141)>=273. The canonical construction gives <=282. Saving 9 and below are still not excluded. The root count 38 is not a count of actual feasible trees; incomplete factorization remains a major limitation.

## 6. Reproduction and verification
From companion ZIP directory, with GNU C++, Boost, Python 3 and SymPy (for factor proposals only):

```
g++ -O3 residues.cpp -o residues
g++ -O3 rank.cpp -o rank
for m in 11 13 16 19 23 27 31 32 37 49 64 81 96 125 128; do ./residues $m > /tmp/141mod$m.txt; done
./rank 1 64 > /tmp/141rank1.txt
for m in 7 11 16 27 32; do ./rank $m 4 > /tmp/141rank$m.txt; done
python target.py > target-run.log
python verify_records.py
```

Target script imports scan.py and recomputes the rank results. Each accepted prime has recursive Pocklington proof or exact trial division below 100000, not reliance on a probable-prime predicate. Independent integer-only validation passed for 129 Pocklington records and 21 complete factorizations; exact exhaustive small-value-set comparison passed through 10 leaves for all six ranked tables. The full rank tables were not independently implemented at cap 289; their rank-one entries agree with the separate maxima implementation for overlapping moduli. All large labels are necessary bounds, not exact complexities. No new proof of the unbounded conjecture is asserted.
