# Computing bounds on C(2^k)

Use Python 3.11+, GNU factor, Make, a C++17 compiler and GMP development files. Node is needed for the campaign regression tests. Run these commands from the repository root. Use a fresh repetition number for each power search.

```sh
D=dyadic-certificates/IC-residue-delta-and-multiplication-fibers
R=packages/integer-complexity-residual-cone-r3/Algorithms/cone141

# Fast necessary conditions for a first failure, with surviving smaller addends.
python3 "$D/screen.py" --first 141 --last 200 > candidates.json
python3 "$D/screen.py" --first 256 --last 256 > k256.json

# Fresh certificate search and replay within the R3 domain, 1 <= k <= 140.
bash "$R/run.sh" power 100 1 --seconds 90 --states 300000
bash "$R/run.sh" power 104 1 --seconds 90 --states 300000
bash "$R/run.sh" test
bash "$R/run.sh" verify

# The optional table pass and exact old/new comparisons.
g++ -O3 -std=c++17 "$D/envelopes.cpp" -lgmpxx -lgmp -o envelopes
python3 "$D/screen.py" --tables > checked.json
python3 "$D/test_envelopes.py" -v
```

At a least failing positive exponent, every proper product of two powers costs at least 2k. The [minimality argument](../../dyadic-theory/first-counterexample.md) therefore requires an additive root. The screen enumerates necessary conditions for such a root. A survivor is a smaller addend still requiring proof work. It is neither a construction nor a counterexample. The default range is 141–200. The command supports 1–256, with the optional table pass limited to 200 by its budget horizon. The repository [reports equality through 140](../README.md). These computations do not advance that endpoint.

## Ternary digit test

[Implementation](../../packages/integer-complexity-residual-cone-r3/Algorithms/cone141/digit_bounds.py) · [Original normalization](../../integer-complexity/near-ternary-power-windows/README.md) · [Subtuple argument](../../integer-complexity/sharp-dyadic-width-ternary-windows/README.md)

For an optimal formula of value n and cost b, use the ratio R = 3^b / n³. Ratios multiply at products. Normalize each maximal subtree of value at most M by recursively splitting cost-preserving proper products. Compute the remaining atoms by exact small-cost dynamic programming. An atom p costs C(p) and contributes 3^C(p) / p³. This is greater than one except at 3, which only shifts ternary digits. A unit at an addition is charged together with its parent.

At each remaining addition x+y > M, charge at least q = 3(M/(M+1))³. For a unit addition the other summand is at least M. For two nonunits the ratio multiplier is (xy/(x+y))³, at least (2(M−1)/(M+1))³ ≥ q for the cutoffs used. Products by one cannot occur in an optimum.

Expanding A remaining additions gives at most 2^A terms. Each term is a ternary shift of a product u of a submultiset of the atoms. Taking a term with largest digit sum and dropping all unused atom charges gives both

- s₃(n) ≤ 2^A s₃(u), since carries only reduce the digit sum
- R ≥ q^A ∏(3^C(p) / p³), with multiplicity over that submultiset.

Enumerate every such pair (u,A) of charge strictly below 3^5. Sort atom types by exact rational charge, which makes an early break safe. For each digit demand take the minimum charge over all sufficient capacities and the sentinel 3^5. Any omitted pair costs at least the sentinel. Reject only when 3^b / n³ is **strictly less** than the minimum. No log approximations or empirical onset assumptions enter the test. The independent [test](../../packages/integer-complexity-residual-cone-r3/Algorithms/cone141/test_digits.py) enumerates coefficients in a different order with rational arithmetic and checks all thresholds at M = 45, 90 and 512.

The direct [screen](screen.py) bounds the smaller summand by the largest integer-break maximum at a feasible cheaper budget. For each smaller summand it uses its exact cost and tests the remaining budget on the complement. At M = 512 the 141–200 screen retains 4,389 of 19,112 growth-compatible splits. The corresponding counts for M = 45 and 90 are 4,662 and 4,474. Raising M to 1,024 gave no further reduction. The remaining IDs at M = 512 form a strict subset of the [8,116 previously retained](../IC-K200-dominant-product/README.md). They include 23 at k = 141 and 156 at k = 200. The fine residue maxima and second rank modulo 243 eliminated no more on this corpus, so their pass is optional. For 201–256 the growth and digit counts were 129,913 and 26,865.

## Exact envelope generator

[envelopes.cpp](envelopes.cpp) has four output formats. `envelopes M T` emits the same cumulative maxima as `bound4 M T 4`. Append `top2` or `product` to also emit the second distinct values or proper-product maxima. `envelopes roots T M ...` emits the R3 unrestricted, addition and proper-product columns. Original generators remain available for differential checks.

For any newly retained value at budget t, choose a witness whose cheaper root child has minimum possible cost i among all witnesses of that root kind. Both child values must first become attainable at their allocated costs. Otherwise the result was already available one row earlier. Each child must also be among the retained unrestricted ranks for its residue, since replacing it by distinct larger values gives distinct larger results by strict monotonicity, preserving the root kind. This is the [ranked closure argument](../../integer-complexity/ranked-residue-canonical-synthesis.md). The code tracks whether a value is new even when the old maximum moves into second place.

If the cheaper child's stored witness starts with the same operation as its parent, reassociation exposes a child costing less than i. This contradicts minimality. Thus a proper product needs only an additive left child, and a sum needs only a product or a literal on the left. Moreover a right product with a recorded split of cost less than i can expose that cheaper factor as well. Group right partners by the left costs that still need consideration. A tie may favor a product witness because either valid stored witness permits this argument. Both children of a proper product have value at least two. Sorted lists stop at the previous row's minimum destination threshold, using the appropriate root column or second rank. This proves the recurrence by induction, including initially empty residues.

On the 729 × 399 stress run, three alternating pairs on a shared Linux host with GCC 14.2 and GMP produced identical output SHA-256 `adeb33ecd75e98fc380afbf141137207c750259a7f68e7683afe5accb301f5c3`. Median reported computation fell from 29.819 s in mode 4 to 0.177 s. The generator evaluated 1,701,025 products including stopping checks, versus 1,584,436,688 candidate products in mode 4. This measures table computation only. The full-set oracle through 19, the ten budget-258 hashes, both factor-21 tail replays and the three archived k=200 checks reproduced their original results.

## R3 search and replay

The [driver](../../packages/integer-complexity-residual-cone-r3/Algorithms/cone141/run.sh) regenerates the standard K=282 tables, using the shared generator in the full checkout. Outside the checkout the original Boost source remains the fallback. Fixed-fixture tests read the archived slice if missing. The search incorporates the [prior R3 optimization branch](https://github.com/nazobayrak/Integer-Complexity/commit/7d05b450b3002c1058b96f6a07e4ad63880b7a16) for catalogue blocks, quotient scans, heavy-pair tests and bounded replay. After paying c for f in N = fn at budget T, the new ratio is (3^T/N³)(f³/3^c) ≤ 3^T/N³. Thus the eligible child atoms are a subset of the parent scan. Filter that list only along paid atom divisions. A heavy-pair screen uses conditional floors only for the two-heavy case. It never exports them as unconditional bounds.

For k ≥ 96 the numeric wrapper selects `r3digits` with M = 90, a smaller setup for repeated recursive queries. Its defaults are 60 seconds and 300,000 states. The older `r3heavy` defaults remain four seconds and 30,000 states. Both limits are overridable. `IC_R3_MODE=r3heavy` requests the previous proof rules. Search failure is UNKNOWN. Only a successful replay gives VERIFIED.

The new certificates declare `digit_cutoff: 90`. R3 replay regenerates the digit thresholds and independently inverts their inequality using ceiling division. Discovery and replay share the threshold generator, which has a separate rational test. Legacy proofs still use the unchanged R2 checker in the benchmark driver. Both paths retain the inherited complete defect-three catalogue premise. No R3 proof uses a previously certified dyadic exponent as an anchor. Fresh digit proofs at k = 96, 100 and 104 replayed with 26,124, 57,895 and 77,445 unrestricted rows, respectively.

## Matched power timings

At k = 100 on this host, two completed pairs averaged 33.66 s on main at e5b7807 and 21.56 s on the updated solver (1.56×). The measured sum is table load, discovery and replay on prebuilt tables. It excludes compilation, certificate serialization and Lucas witness generation. The old and new runs both used the defect index, 90 seconds for discovery and 300,000 states. The old driver calls the R2 verifier, while the new one checks the smaller proof with R3 plus the digit rule. These are different proof workloads for the same target. Pair 41 was excluded because the baseline exceeded its fixed 25-second replay timeout. Its certificate and witnesses matched the successful repetitions byte for byte.

| Repetition | Original seconds | Updated seconds |
|---|---:|---:|
| 42 | 34.812 | 22.339 |
| 43 | 32.499 | 20.786 |

To repeat, run the following in each prepared cone141 directory using a fresh repetition ID. Set MODE to r3heavy on the original checkout and r3digits here.

```sh
IC_R3_INDEX=defect python3 bench_r3.py "$MODE" 100 44 --seconds 90 --states 300000 --replay defect
```
