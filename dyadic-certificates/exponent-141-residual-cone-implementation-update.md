# Exponent-141 residual cone engine — 2026-12-13

This is a standalone supplement to the accessible DAG v10 source. It is **not** a modification of the later v28 engine or a new frozen-ladder release. The later v28 and v23 Drive notes are background; their code/complete certificates were not locally available for comparison. The target is Q=(2^141-1)/7 = 398227592830903984670280683440149312606793.

## Completed proof results

The independent ascending-value replay certifies (using the inherited complete defect-three catalogue theorem, exact maximum-value recurrence, and no dyadic anchors or historical proposed lower bounds):

- C(Q-2) >= 271 (required 273; two leaves remain).
- C(Q-1) >= 270 (required 274; four leaves remain).

These are unrestricted lower bounds, not just product-root or additive-root bounds. These are newly replayed in this implementation; they are not a claim of improvement over every historical unpublished bound. They do NOT settle either residual, C_+(Q)>=275, the entire unit exterior, or exponent 141. The archived through-140 equality was not replayed in this run.

Complete factorization certificates:

Q-1 = 2^3 * 3^2 * 47 * 139 * 178481 * 2796203 * 168749965921 * 10052678938039 (768 divisors).

Q-2 = 17 * 1100591 * 39529547999 * 538436660154627448799047 (16 divisors).

All factors were checked for primality by trial division or the Lucas witness closure. `residual.lucas` supplies the five large-prime witnesses needed for the two ancestor factorizations. The final proof slice includes 950 Lucas witnesses in `slice.lucas`.

## Mathematical rules

All bounds are capped at K+1=283 and used only for budgets <=282. The exact growth envelope M(t), exact small table through 2,000,000, stripped-core catalogue lower bound, and nine root-conditioned modular maxima (m=5,7,11,13,17,19,31,64,81) provide unconditional baseline bounds under the inherited catalogue theorem. All computations use integer comparisons. The two large tables and residue tables are regenerated, not shipped as trusted bytes.

For a completely factored ancestor N, its proper divisors are processed in ascending value. Every nontrivial product child is also a divisor, and its bound is available before its parent. A row's additive branch is checked by the exact M-width bound and small C(a); its unrestricted lower bound is the smaller of verified root-specific bounds, improved by the baseline. The seed labels are treated as claims and independently replayed.

For an optimal product formula with budget t and n>1, flatten multiplication into at least two optimal additive-root atom occurrences f_i>1. Defects delta_i=c_i-3 log_3(f_i) are nonnegative and sum to at most t-3 log_3(n). If the available defect is <=6, some atom has defect <=3 and <=half the available defect. A complete catalogue of such atoms (constructive costs, includes an optimal atom witness) suffices. Every eligible atom divisor f with cost c must satisfy C(n/f)>=h-c for a target lower bound h=t+1. Eligibility is checked as n^3*3^(2c) <= f^6*3^t. GCD block rejection is sound: if f divides n and block product P, then f divides gcd(n,P); if gcd is below the minimum f in that block there is no hit. The independent checker uses a direct linear scan instead.

For 6 < t-3log_3(n) <=9, first exclude all low-defect atoms (any defect <=3 is automatically eligible). If a putative optimal product survives, each flattened atom has defect >3, hence exactly two atoms occur. Certified factorization permits all proper unordered pairs to be checked. The heavy cost floor is floor(3log_3 f)+4. It can be strengthened by unrestricted lower bounds, additive-root modular envelopes and separately checked additive-root rows. For a small f with exact C(f) below the heavy floor, that atom is impossible in an optimal formula, because replacing it by a cheaper formula improves the entire product. This is a bound on optimal products, not on arbitrary wasteful displays. The heavy rule requires full prime certification. `replay.py` checks both defect guards and all heavy pairs. High-defect branches without a complete coverage method are UNKNOWN.

Search requests are bounded, cached, and resumable; factorization failures are not negative mathematical decisions. In the final search, low-defect queries use short factor attempts and fall back to complete atom cover. High-defect queries allow longer factor attempts, and oversized lattices in defect (6,9] use the two-heavy fallback. Exact small values terminate the recursion even if an excessive bound is demanded. Prime factorization output is only a proposal until replay verifies all factors.

A proof slice is extracted by descending-value reachability from the two target claims. For each split, choose a combination of existing proved label proposals satisfying the required sum, prioritizing already selected dependencies; no dependency can point to a same or larger integer. Root-specific labels are kept separate. Only after a complete independent replay can the slice serve as a trusted shard. The current extractor keeps existing complete label rows, rather than optimizing their requested strengths. It is greedy, not an optimal minimum-size proof solver.

## Recorded experiments

1. Initial search erroneously permitted C(1)>1; independent checker rejected the run at input validation (`rejected-replay.log`). The search was fixed to return failure for any excessive exact-small bound, and the unsound output was discarded. No numerical claim from that run is accepted. Regression tests cover 1, 2 and 2048 plus 511 exact small-DP comparisons.
2. Corrected complete factor/low-atom search with 4096-divisor cap and 0.1 s factoring attempts: 454 discovered rows; 1196 merged claims replayed, C(Q-2)>=270 and C(Q-1)>=269, 207 Lucas witnesses, 60331 product and 3476 sum checks; 11.73 s discovery, 8.06 s replay with prebuilt tables.
3. Add two-heavy fallback and cached failed cofactors; 1434 discovered rows and 587 additive claims, 2173 merged unrestricted claims, 529 Lucas witnesses. C(Q-2)>=271 and C(Q-1)>=269, verified; 19.03 s discovery, 17.14 s replay. `checkpoint-heavy/search.json` is the resume proposal for the next stage.
4. Resume with 0.08 s short factor attempts and >=3 s high-defect attempts. 17.81 s incremental discovery (excludes prior run and setup), 3660 search rows, 782 seed rows (overlapping), 4251 merged unrestricted claims, 8847 additive-root claims. 950 Lucas witnesses, 1260 distinct factor primes. Independent replay completed in 24.79 s, proving both final targets. No new equality.
5. Extract/replay seedless slice. 3827 unrestricted rows (-9.97%), 6301 additive-root rows (-28.78%), total 10128 versus 13098 (-22.68%). Sum checks 38953 -> 30412; product checks 359267 -> 347010; heavy checks 79861 unchanged; atom checks 1526 unchanged. JSON shrinks 1,007,706 to 913,029 bytes (-9.40%). One replay 24.93 s vs full 24.79 s: **no measured replay speedup**, only smaller proof and fewer checks; catalogue scan dominates. Slicing took 13.35 s, excluding prior setup. All timings single-run measurements, not a frozen v28 benchmark. The final seedless certificate needs neither search cache nor cone ledger.
6. 35 incidence comparisons against full linear scans, including all selected heavy rows, passed. The independent replay itself also uses full linear scans. Clean extraction independently regenerated all tables (13.56 s), then replayed the seedless certificate in a separate invocation (24.75 s, PASS); the combined invocation hit the host execution limit. No processes remain running.

## Reproduction

The package includes the necessary exact table generators from v10 and the new source. Linux, Python 3.11+, GNU C++17, Boost headers and GNU factor are required. From `Algorithms/cone141`:

```
python prepare.py
python replay.py slice.json slice.lucas
python test_regression.py
```

For full certificate replay (not required for the slice): `python replay.py search.json all.lucas`.

For fresh discovery: `python cone.py` then `python search.py --seconds 45 --states 50000 --factor-timeout .1`. Discovery depends on factor timing and may return a weaker result; it overwrites `search.json` so run in a separate extracted folder. To repeat resumed discovery: `python search.py --resume checkpoint-heavy/search.json --seconds 45 --states 50000 --factor-timeout .08`; then `python certificate.py`, `python replay.py`, `python slice.py`, `python certificate.py slice.json slice.lucas`, `python replay.py slice.json slice.lucas`. Replay requires the specific two targets and fails if they are not certified. Source replay logs from the actual runs are included.

## Next implementation targets

Current unresolved direct demands include C(1301397362192496681929021841307677492178)>=253 along the Q-2 branch via (Q-2)/17 and a subsequent correction; and C(2765469394659055449099171412778814670879)>=255 along the Q-1 branch via (Q-1)/72 and a subsequent correction. These are particular current blockers, not a complete list. For the former, GNU factor subsequently proposed a split of its odd cofactor 650698681096248340964510920653838746089 into 366521*6769522391179417*262254551714357977, but the final resumed search still timed out and this factorization was not incorporated/certified in that proof. The full required residual bounds still exceed our certified bounds. Next: persistent validated factor hints/cofactor cache, exact inverse atom cover to defect 3.99 for product defect <=7.98, and cost-aware demand splitting. Build a complete high-defect fallback; continue to fail closed when coverage is missing. Integrate with v28 once its actual source is accessible, using the frozen benchmark unchanged. No conjecture solved.
