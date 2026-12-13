# Endpoint lifting and divisor-cone certificates

Integer-complexity research continuation, 12 December 2026. Based on `additive-lift-and-heavy-bounds-135.zip` and `heavy-atom-certificates-135.md`. Write C(n) for integer complexity, C_+(n) for additive-root complexity, E(t) for the maximal value with t ones, κ=3/ln 3, and δ_t(n)=t−κ ln n. Defect δ(n)=δ_C(n)(n). All expressions use positive + and ×, no shared-subexpression discount. A budget is an upper bound on leaf count. Unknown is never a certified negative.

## 1. Inclusive lifting via exact boundary strips

For rational θ define B_θ(t)=ceil(3^((t−θ)/3)). The condition δ_t(n)≤θ is precisely n≥B_θ(t), computed by integer power comparisons. Assume a complete catalogue of C(n)≤t and δ(n)≤θ, up to the finite relevant cost cap. For an optimal additive-root decomposition f=a+b, 1≤a≤b, let t=C(a)+C(b) and suppose δ_t(f)≤θ+1. The bound C(a)≤θ+1+κ ln 2 restricts a to a finite alphabet (by E). If δ(b)≤θ, ordinary additive lifting from the catalogue captures f. Otherwise j=C(b)=t−C(a) and b<B_θ(j). The necessary strip is

    max(2a,B_(θ+1)(t)) ≤ f ≤ min(E(t), B_θ(t−C(a))+a−1).

Since C(a)≥1, B_θ(t−C(a))≤B_(θ+1)(t). Each strip has at most a integer values, independent of t. For a=1 it consists of at most the single value B_(θ+1)(t). For a≥2 the underlying real threshold difference grows geometrically with t, so eventually the strip is empty. Each exceptional candidate is a necessary possibility, not automatically constructible: check C(f−a)≤j or conservatively propagate Unknown.

For θ=13/4, d=17/4, C(a)≤6 hence a≤9. For b≥56, initially a≤9, so κ ln((b+a)/b)≤κ ln(65/56)<3/4. Therefore C(a)<5 and a≤4. For t≥25, a≥2, the real threshold x=3^((t−17/4)/3) exceeds 729 and the larger-summand cutoff is at most 3^(−1/3)x<3x/4. Hence the difference exceeds 9 and all strips for a≥2 are empty. Exact enumeration in the implementation gives 240 entries over budgets 2–243 (last budget with multiple entries is 8). Unit strips remain possible at arbitrarily large budgets. Also δ_j(b)≤θ+1−C(a)+κ ln(f/b)≤θ+κ ln 2<6.5, so boundary witnesses can be checked within the existing factorization-free engine for this θ, without extending the catalogue.

## 2. Inclusive product-root coverage and divisor cones

In a minimum product-root construction, flatten the displayed multiplication into r≥2 nonunit factors admitting optimal additive-root constructions (replace nonoptimal subtrees and recursively flatten optimal product displays). Their defects are nonnegative and sum to the displayed product-root defect. If a product is feasible under budget t with δ_t(n)≤2(θ+1), at least one factor has additive-root defect at most θ+1. Therefore ordinary lifted candidates together with the strips give a complete necessary divisor list; test remaining quotient at budget t−c, where c is a witnessed cost or a candidate cost validated separately. No complete factorization is necessary. Here the inclusive supported cutoff is D=17/2=8.5 (previous construction was strict D<8.5).

**Divisor-cone reuse.** For fixed root N and budget T, scan every eligible additive candidate of cost ≤T−2 and value a proper divisor of N. If n|N and t≤T, every eligible factor in a product-root query at n,t also divides N and is in that same list, as long as δ_t(n)≤8.5. Thus one full scan serves all qualifying multiplicative descendants. Filtering by divisibility and remaining budget is exact. A new additive subquery n−a may not divide N; it may require a separate cone, or be handled by existing low-defect machinery. All candidate costs remain tied to constructive witnesses or explicitly checked boundary candidates.

**Bounded additive depth.** Suppose δ_t(n)≤8.5 and n>3,000,000 (smaller values are in the exact table). For any feasible optimal additive-root split, C(a)≤floor(8.5+κ ln 2)=10, hence a≤E(10)=36. The larger child has budget t−C(a), so

    δ_(t−C(a))(n−a) = δ_t(n)−C(a)+κ ln(n/(n−a))
                    < δ_t(n)−0.999.

The logarithmic inequality follows from the exact integer check 3000001^3000 < 3*(3000001−36)^3000, and monotonicity of the ratio. Multiplicative descent cannot increase budget defect: subtracting a witnessed factor cost c≥κ ln f gives δ_(t−c)(n/f)≤δ_t(n). Consequently after at most three large additive descents all remaining queries have defect ≤6.5; if the starting defect is ≤8.498, at most two suffice. Small branches are handled by exact DP. This bounds the depth of the expensive cone-building phase independently of the numerical size of the root, but not the number of cones or total search time. It is not an efficient complexity-class result. A generic complete finite implementation may recursively generate a new cone whenever a high-defect query is uncovered; the supplied prototype instead returns Unknown for an uncovered query.

## 3. Small-range verification

The existing exact small table covers 3,000,000 values. Endpoint lift ordinary witnesses cover 110,447 additive-root integers at δ_+≤4.25; boundary validation increases this to 110,455. The full reference using the proven alphabet a≤9 agrees exactly, and unrestricted additive partitions were additionally checked through 2,000. Light catalogue coverage matches the exact reference (110,444 values). Eight added witnesses occur at f=960,1384,4152,12454,17962,53884,161650,484948. See `boundary.log` and `boundary_lift.py`. Runtime 33.504s, concurrently with other experiments. This validates the finite experiment; the strip theorem supplies general coverage.

## 4. First complete large-integer no-factor cone certificate

The integer

    N=219521520486861427738526262014103495

was one of the difficult composite cofactor queries in the prior a=11023 run. We selected T=230 (budget defect about 7.783). A complete root scan at this budget used an exact catalogue cap 227 and generated 5,175,467 representatives, of which 4,945,448 were written to the shared scan file after the size cap. The C++ scanner tested 103,584,273 constructive candidate divisibilities and returned 14 distinct hits, plus one boundary candidate separately. It does not use endpoint factors. The initial single cone left two additive queries unresolved; scanning the roots 73173840162287142579508754004701164 at budget 226 and 219521520486861427738526262014103494 at budget 229 supplied complete additional lists. There were 2 and 3 ordinary hits respectively. All three scans reuse one representative file. The subsequent Cone solver calls no factoring or primality oracle and returned False for both product-root and unrestricted budget-230 queries (12 high-defect cone queries, 62 candidate probes, no missing cones in the combined run). Therefore

    C(219521520486861427738526262014103495) >= 231.

This bound is a separate no-factor certificate; it does not alone reprove the entire a=11023 two-atom path without factors. The replay regenerates the scan lists and solves the decision problem. It reuses the prior low-defect algorithm, not an independent catalogue implementation. The finite 128-bit scanner is safe for these roots and their candidates; general arbitrary-size use needs a bigint version or explicit checked limits. The reference table must be regenerated to independently verify its values.

## 5. Optimization experiment

Plain scanner on the first root using the shared representative file: 1.74 s, 103,584,273 divisibility probes. Coprime wheel W=49742 (product of small primes not dividing N): 2.14 s, 53,396,877 probes, 50,187,396 screened, same 14 hits byte-for-byte. The wheel cuts 48.45% of large-integer remainder probes but slows the overall scan by about 23%, so it is not the default. The modular screen is exact because gcd(N,W)=1 and every divisor f of N must have gcd(f,W)=1. It may be useful in a different bigint or batched regime. Root catalogue generation plus scan and boundary test took 10.351 s; the three shared-file scans took 2.193, 1.635, 1.679 s respectively (different runs, not directly comparable to isolated timing).

## 6. Targeted unit-root exclusions at k=135

All rows below are of the form 1+aQ=2^135. The small additive cost is exactly determined by the table and growth-pruned additive recurrence; the large additive-root decision at one below the stated bound is False. The new generation uses stronger recursive Pocklington proof search (fully factoring p−1 with GNU factor when possible, then verifying a sufficient certified factor product >sqrt(p)); the earlier bounded routine could not certify two prime cofactors. GNU factor output itself is not a primality proof. The offline replay checks all saved factor and prime proofs and reruns the complexity decision, with no factoring oracle.

| a | C_+(a) | lower bound C_+(Q) | total |
|---:|---:|---:|---:|
| 11023 | 29 | 240 | 270 |
| 4417 | 26 | 243 | 270 |
| 19561 | 30 | 239 | 270 |
| 58807 | 33 | 236 | 270 |
| 262657 | 37 | 232 | 270 |
| 4681 | 26 | 243 | 270 |
| 15841 | 29 | 240 | 270 |

Seven more targeted paths (including the previously partial 11023) are now excluded, for a project tally of 30 targeted fully excluded paths. These bounds concern constructions with exactly the two specified additive-root atoms, not every factor partition, nor all possible root types. No new global exponent bound or literature novelty claim.

## 7. Reproduction and scope

See `README.md` in the archive for exact commands. `replay-all.json` contains the seven results and accumulated factor proofs; `next.log` and `replay-all.log` are the generation and replay logs. The separate no-factor experiment uses `large_lift.py`, `scan_lift.cpp`, `multi_scan.py`, and `cone_solver.py`, with exact finite reference regression `boundary_lift.py`. The large temporary representative binary is deliberately regenerated instead of archived. New proofs are the boundary-strip principle, cone reuse, and bounded additive depth. Next target: integrate adaptive cone generation and a batch divisor index, then tackle queries beyond inclusive defect 8.5 using sharper light-atom bounds or another threshold layer.
