# First-counterexample attack: exact small atoms and the two surviving paths at k=135

Research checkpoint, 12 December 2026 (Chicago). Target: C(2^k)=2k. This is a partial certificate improvement, not a proof of the conjecture or of equality at k=135.

## Sources and dependencies
Read in Google Drive: START HERE.txt, pure-rows.csv, combinatorial-minimum-counterexamples.md, frontier-cyclotomic-modular-defect-2026-12-12.md, multifactor-descent-research-2026-12-12.md, spectral-sequences-and-counterexample-duality.md, and Divisor-DAG-research-summary-2026-12-12.md. Also inspected the freshly generated Library archive Integer-Complexity-DAG-v10.zip, specifically dag8–dag10, and materialized the Drive archive pure-bounds-140.zip. The latter's historical numerical rows are proposals until replayed. The previous equality through 134 and v8/v9 certificates are dependencies, not reverified in full here. The defect-three catalogue completeness theorem remains a mathematical dependency of the large-atom replays.

## 1. Why the unit branch matters
If k=135 is the first failure and the smaller exterior is 1, the dominant product B=2^135-1 has to satisfy C_times(B) <= 268 for a one-leaf saving, or <=267 for a two-leaf saving. Its ten distinct prime factors are 7,31,73,151,271,631,23311,262657,348031,49971617830801. Flatten the product into additive-root atoms. The 115,974 nontrivial partitions of these primes cover the possible multiplicative decompositions. For a partition with atoms f_i, its cost is at least sum C_plus(f_i). The v8/v9 checked weights give minimum 264. The archived proposals in v10 leave two paths below goal 267 even with grouped lower bounds.

## 2. Exact small-atom theorem and independent computation
Let E(j) be the maximum value on j leaves, with the familiar integer-break formula. For an upper construction of n with h leaves, an improving additive split n=a+b, a<=b, of cost at most h-1 has some budget i for a and h-1-i for b. Hence E(i)+E(h-1-i)>=n and 2E(h-1-i)>=n. It follows that a<=W(n,h-1), the maximum of min(E(i),floor(n/2)) over these eligible i. If no i qualifies then no improving sum exists.

Compute C(n) in increasing order. Initialize h=C(n-1)+1; enumerate all proper divisor pairs via the smallest-prime-factor sieve, update h by their exact costs, then enumerate all a in [1,W(n,h-1)] and take the best sum. Induction proves exactness: every expression has a sum or product root, and every excluded sum cannot improve the known upper construction. For any n>1, the exact additive-root cost is min_{1<=a<=n/2}(C(a)+C(n-a)), not necessarily C(n). This is computed directly for the small divisors of B. Clipping E(i) at the table limit is safe for comparisons with n within that limit.

Two separate C++ implementations (the old divisor-propagation small4.cpp and new independent SPF explicit-divisor implementation small_reference.cpp) yielded byte-identical complete tables through 2,000,000. SHA256 of this byte table: 724e327df9bde9ff901995866b484e9e13c3f622bde4aaee34c903c1208d5847. The new implementation was then run through 10,000,000 in 1.65 seconds on this machine (one run, not a controlled benchmark). The longer table was not independently reproduced by the old implementation. It increases 20 atom labels, including 511: 19->20, 6955513: 48->50, 5301031: 47->49, and 8142367: 48->50. All labels and both C and C_plus are in frontier10m-results.json.

## 3. Two concrete surviving partitions now excluded below 267
The two paths surviving the v10 group-proposal test at goal 267 are

- 722641 * 60273556255291525561533250606132687 = B.
- 348031 * 125150181925978212640000315349110657 = B.

The exact small tables give C(722641)=C_plus(722641)=42 and C(348031)=C_plus(348031)=40, improving v8's 41 and 39, respectively.

Two newly extracted and independently replayed archive shards give:

C_plus(60273556255291525561533250606132687) >= 225;
C_plus(125150181925978212640000315349110657) >= 227.

These are conditional on the prior dyadic anchor through 134 and the catalogue theorem. The first shard has 13 unrestricted dependency rows, 20 distinct prime factors, 18 Lucas witnesses, 210 checked pairs. The second has 23 dependency rows, 24 distinct primes, 14 Lucas witnesses, 979 checked pairs. Prime-stage and native arithmetic-stage checks each passed. Thus the two displayed additive-atom partitions have total cost at least 42+225=267 and 40+227=267. They are now genuinely excluded at budget <=266, subject to the stated dependencies. They are not excluded at 267 or 268. These inequalities recover existing archival proposals but give a new narrow replay for them.

## 4. Full partition enumeration
The table reports the number of partitions whose lower label sum is strictly less than each goal, not the number of actual representations. Checked labels inherit v8/v9; new small labels and large shards are checked as above. Proposal labels use all historical archive values and are NOT all independently checked.

| Goal | v10 baseline | checked upgrades through 10m + two shards | all archive proposals + new labels |
|---:|---:|---:|---:|
|265|275|269|0|
|266|879|842|0|
|267|1945|1833|0|
|268|3689|3527|463|
|269|7353|6810|1663|

The checked global minimum remains 264, so no improvement to the overall certified bound on C_times(B) follows. However, the proposed minimum is now 267 instead of 266. Unlike v10, it does not require group bounds to reach 267: single-atom labels suffice. These are a proof plan, not a verified global bound. To obtain C_times(B)>=267, extract and replay the remaining relevant archive lower bounds, rather than accepting the proposal table as evidence. For a two-leaf-saving exclusion at k=135 the required B bound is 268, and for one-leaf saving it is 269. Even those bounds would only close the unit exterior.

## 5. Attempted new overlapping-group relaxation
For a fixed atom partition let c_i be its unknown integer costs. Every proper subset I of atoms gives sum_{i in I} c_i >= L(product_{i in I} f_i), where L is a valid unrestricted complexity lower bound. Singleton bounds may be root-specific. Overlap is legal as a system of constraints but adding overlapping lower bounds as independent costs is not. To decide whether a budget t can satisfy all constraints, start at the vector of singleton bounds. If a group is violated, at least one member must increase. Branch on all its members, incrementing one at a time, and reject states whose sum exceeds t. Memoization and the remaining-slack test make this an exact finite decision algorithm for the relaxation. Proof: any feasible vector above a state violating group I must have some coordinate in I larger; branching preserves a path to it. Stop when no violation remains. This dominates disjoint group packing. A toy strict example is three variables each >=1, pair sums >=3: disjoint packing gives 4 while integer feasibility forces >=5.

On the original v10 inputs (before the new small-atom prices), overlap did NOT improve the disjoint packing counts: 2,534,1875 survivors at goals 267,268,269 respectively. This negative result is recorded in overlap-results.json. The two decisive v10 paths each have just two atoms, so overlapping proper groups cannot help them. The exact-small computation was the more productive direction.

## 6. Reproduction and next attack
The archive includes new code, input case, two small proof shards and their Lucas files, the prior table generator and native replay sources. Run from the extracted package:

```
g++ -O3 small_reference.cpp -o small_reference
./small_reference 10000000 > small10m.bin
python Algorithms/dag9/replay9.py 225.rows 225.lucas 60273556255291525561533250606132687 225 1
python Algorithms/dag9/replay9.py 227.rows 227.lucas 125150181925978212640000315349110657 227 1
python frontier.py Algorithms/dag8/batch8-cases.json /path/to/pure-bounds-140.zip small10m.bin reproduced.json
python overlap.py Algorithms/dag8/batch8-cases.json /path/to/pure-bounds-140.zip overlap-reproduced.json
```

The two replay components were executed separately using tables prepared by prepare9.py; the included replay wrapper is the same existing code, not newly run end-to-end here. GNU C++17 and Boost headers required. The complete archival proof and v8/v9 dependency certificates are not included; use the project versions. A separate prior-source excerpt is included only for reproducibility, not as a new proof of its catalogue theorem.

Next targeted improvement: use the checked 10m atom prices to rebuild the goal-267 demand planner; prioritize the remaining cheapest 269 paths below 265 and batch shared rows. For goals 268/269, the historical proposals still leave 463/1663 atom partitions and must be strengthened. No literature priority claim is made.
