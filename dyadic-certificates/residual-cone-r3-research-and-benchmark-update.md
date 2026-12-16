# Residual Cone R3 — production successor to R2

R2 is the fixed baseline; R3 is a self-contained successor with all required source, an executable build script, proof artifacts and matched benchmark records. The default discovery engine is `r3heavy` with the defect-indexed smooth scanner. No external newer engine is required. Integer complexity counts literal ones in formulas using + and multiplication, with no shared-subexpression discount.

## Executive result

Fresh, anchor-free proofs (subject to the inherited complete defect-three catalogue theorem) of **C(2^96)=192 and C(2^100)=200** were generated and replayed successfully by the unchanged R2 verifier. This extends the fresh benchmark reach of this standalone implementation from exponent 80 to 100. It is not a new historical frontier for the conjecture. The independent residual certificates remain C(Q-2)>=271 and C(Q-1)>=270, Q=(2^141-1)/7. Neither required residual is closed.

### Matched discovery and verification at exponent 80

Same K=282 regenerated mathematical tables, no inherited rows, no factor hints or cone seeds, four-second solver allowance, 30,000 expansion cap, 0.05-second short GNU-factor timeout. Both engines' output proofs were replayed by the unchanged R2 defect-index verifier. Three repetitions (IDs 321–323), sequential on this host. Medians in seconds; driver RSS is not process-group RSS. Native compilation, common table preparation and witness generation are not included in the displayed phase sums.

| Metric | R2 default fast/strata | R3 heavy/defect | R2/R3 |
|---|---:|---:|---:|
| Load | 1.26171 | 0.14923 | 8.45x |
| Search | 2.44093 | 0.50479 | 4.84x |
| Load + search | 3.72672 | 0.65401 | 5.70x |
| Load + search + independent replay | 8.31086 | 4.26419 | 1.95x |
| Driver peak RSS, KiB | 391448 | 144152 | 2.72x |
| Verified trials | 3/3 | 3/3 | same |

R3's proof has 1,771 unrestricted rows, the same count as R2, but it uses more atom-cover rows instead of factor rows; certificates are not identical across the different proof strategies. Discovery launches 244 GNU-factor calls in R2 versus six native proposals and one GNU fallback in R3; the number of actual factorizations requested is not identical because R3 chooses factorization-free proof rules first. In the separate R3 non-cover variant, the search and original proof schedule are unchanged: all 1,771-row certificates at k80 byte-match R2 (SHA-256 27663e846c6f31383d0f678f6d059d7d0fd5720eb1e6e317daec051ecbc13da3). Three R3 non-cover trials have median search 1.47932 s versus 2.57942 s in three R2 trials (1.74x); external factor calls 244 -> 60 with 244 native proposals. Replays in that second experiment use the old independent linear-native scanner, not the R2 defect replay. The optimization to a compact cache adds a one-time measured 2.17715 s build from the existing 2,193,354-row text catalogue, excluded from warm phase times. Counting this full once-per-installation cost against the k80 median load+search reduces the advantage to approximately 1.32x; it is amortized across later runs. Logical cold timing is not an end-to-end table-regeneration measurement.

### Proof reach at higher exponents

20 s solver limit, 300,000 states, same full K282 catalogue, short factor timeout 0.05 s. R2 cover/defect (its factorization-free experimental strategy, stronger than just using the slowest baseline) and R3 heavy/defect, one matched run per target; setup and replay separate.

| k | R2 cover search/status | R3 heavy search/status | unchanged R2 replay internal time | proof unrestricted + additive rows |
|---:|---|---|---:|---:|
| 96 | 7.39244 s, UNKNOWN | 5.88248 s, VERIFIED | 7.46020 s | 36,329 + 3,458 |
| 100 | 7.49934 s, UNKNOWN | 13.40893 s, VERIFIED | 13.22956 s | 81,603 + 8,144 |

R2 stops at the same heavy pair in both experiments, not the time limit. No ratio is claimed for UNKNOWN versus successful proofs. R3 non-cover at k96 also reached its 20-second limit (UNKNOWN). R3 cover without recursive heavy-pair work stops at that heavy pair (UNKNOWN). R3 heavy with raw index solved k96 in 9.37582 s; its output is byte-identical to the defect-index run, which therefore also has the recorded successful R2 replay. The raw-index run at k100 returned UNKNOWN after 18 seconds. R3's production default is consequently defect-indexed and recursive-heavy, not the raw scanner. The final wrapper additionally generated and independently verified k60 in a single smoke trial (0.22181 s discovery). The remainder of the ladder is not benchmarked in this round.

### Fixed proof replay: same residual certificate, exact same counts

Three matched repetitions using prebuilt tables and the generated cache; wall time includes Python startup and imported modules. This compares the current verifier implementations rather than unlike proof workloads.

| Metric | R2 defect | R3 smooth + mapped | Reduction |
|---|---:|---:|---:|
| Median internal replay | 5.25822 s | 3.95509 s | 24.8% |
| Median process wall | 6.02 s | 4.78 s | 20.6% |
| Median driver peak RSS | 384940 KiB | 240164 KiB | 37.6% |

Every run verifies the same 3,827 unrestricted rows and 6,301 additive rows, 30,412 sum checks, 347,010 ordinary product checks, 79,861 heavy checks, 1,526 eligible incidences across 462 atom rows and 950 Lucas witnesses. Both residual targets are identical. Earlier original Python linear replay was around 25 s in R2's separately measured experiment; do not compound ratios across sessions. For the k100 certificate, R3 optimized replay also passes, with identical counts: 13.25452 s internal, 14.26 s wall versus R2's 13.22956 s internal, 13.98 s wall, one run each. Memory improves (319756 vs 458940 KiB) but a runtime speedup is not established for this larger fixture. The default fresh-proof wrapper uses the unchanged R2 verifier to score discoveries, while the fixed residual verifier defaults to R3.

## 1. Mathematical and implementation changes

**Smooth-divisor bucket index.** Fix a finite set of primes P. Write f=s*u, n=S*v where s and S contain all prime-power factors supported on P and u,v are coprime to every prime of P. Then f divides n iff s divides S and u divides v. Index atoms by exact s. For a query either enumerate the divisors of S and look up existing buckets, or traverse existing buckets and require exact s|S; both cover all possible atoms. In each group, the candidate prefix is defined by exact integer defect keys J=f^3*3^(K0-c), with J^2 >= n^3*3^(2K0-t); K0 is at least the maximum atom cost and at least 141, so t<=282 is supported even for very short prefixes. The raw variant sorts by f instead. For a block product of the residual cores, u|v implies u|gcd(v,product). Reject a block only if that gcd is below its minimum u or all f exceed n/2. Each retained atom passes exact proper divisibility and cost checks. Default P={2,3,5,7} in defect mode; raw mode additionally includes 11,13,17,19. These are tuning choices, not necessary mathematical assumptions. Every descendant value in an unrestricted proof is strictly smaller than the root, and every proper factor is at most root/2. Hence the index may safely load only a prefix of the atom catalogue at a root, and must rebuild on an increased root cap. The fixed proof replay uses the entire atom file.

**Persistent native factoring proposals.** Reuse a C++ GMP process with small-prime division, probable-prime detection, perfect-square splits and bounded Brent-style Pollard rho (batch 32). Up to 3,000 polynomial evaluations per ordinary query, 10,000 for high-defect queries; if not complete fall back to GNU factor with the inherited timeout. The probable-prime test is a discovery proposal, not a proof. Verify the exact product and use independent trial division or full Lucas witnesses before accepting any resulting proof. UNKNOWN is never a factorization. Reuse sorted known-factor pools and recognize powers of two exactly. Resource limits are operational; expensive GNU fallbacks may overrun the internal soft deadline by a bounded individual call. No claim that every factorization succeeds.

**Mapped core catalogue.** Store sorted nonnegative integer keys in 20-byte big-endian form, with two-byte costs; binary-search in a read-only memory map. Check source and cache SHA-256, record count and format. Source generator is unchanged. Rebuild explicitly if source changes. A matching hash manifest is not a mathematical proof that an arbitrary adversarial cache is valid; the source-generated table and independent unchanged R2 replay are the audit path. Cache is not shipped. Regenerated binary map is a discovery/replay engineering artifact, not a new bound. Sum screening first checks the maximum value attainable at the remaining budget; any impossible split may be discarded before a full lower-bound query. The optimized verifier computes the same width by searching largest feasible smaller-side allocation first; all fixed proof check counts match.

**Recursive heavy-pair exclusion (main proof-reach improvement).** Suppose t is the forbidden budget, n the product value, and 6 < t-3 log_3(n) <=9. A complete low-defect atom cover excludes every feasible optimal product with an atom of defect <=3. All remaining flattened atoms have defect >3, so exactly two remain. For f*g=n, conditional heavy floors are floor(3 log_3 f)+4 and floor(3 log_3 g)+4. Combining them with unconditional unrestricted and additive-root bounds gives pair prices l_f,l_g. If these sum to less than h=t+1, request additional *unconditional additive-root* lower bounds, trying all allocations of the small missing gap. For a requested C_+(x)>=H, exact additive width enumerates all positive sums at budget H-1; recursively prove C(x-a)>=H-C(a) for every allowed correction a. Each dependency is strictly smaller. A failed proof request remains UNKNOWN. A conditional heavy floor is never exported as an unconditional additive bound. The R2 verifier already supports the required additive-root rows and checks all heavy pairs, so the new discovery rule needs no new trusted proof rule. In the k96 run it closed 67 heavy pairs using recursive requests; k100 closed 820. The prior engine's open pair f=107185, g=739172109103553086658991 at n=2^96-1 and h=191 had conditional prices 35+155=190. Recursive additive work supplies the missing one leaf. This is a concrete improvement in proof search, not just a scanner throughput gain.

## 2. Budgeted congruence theory: implemented as an experimental module, not claimed as production acceleration

The supplied multilinear-template theory gives P(Y)=F(A+D Y), A_i=3^r_i, D_i=A_i*(3^h_i-1), and G_S=gcd of nonconstant support coefficients with sum of h_i<=S. Use gcd of empty set=0 and interpret 0|Delta as Delta=0. Every feasible activation uses only affordable supports; conversely affordable Boolean corners recover coefficients by Möbius inversion, establishing exact content. Joint activation minimizes support weight over V such that gcd of nonempty sub-support coefficients divides target difference. `template_sieve.py` implements these two rules exactly, including zero/negative coefficient cases, and the mandatory factor divisor gcd(P(0),G_S). Explicit support enumeration is exponential in template arity; the production catalogue is materialized, not a symbolic template cover. A read-once convolution would require disjoint variable supports for the simple gcd multiplication and addition rules; no assumption about arbitrary shared-variable addition is made.

A direct finite-family analogue was tested on actual atom blocks: the mandatory divisor gcd(u_0,gcd_i(u_i-u_0)) equals gcd of all residual atom cores in the block. Exclude the block if that common divisor fails to divide v. Compiled as `atomscan-smooth-common` with COMMON_SIEVE. All incidence outputs matched. Three process wall runs on fixed 462-query fixture (including index load): baseline smooth 1.10/1.13/1.11 s; common divisor sieve 1.10/1.14/1.27 s. No meaningful speedup; left off by default. This is not a negative result about symbolic template sieves: a complete symbolic low-defect cover is not implemented. Do not claim the activation dual, weighted convolution or lattice extension accelerates current search until they have executable, complete coverage and benchmark evidence.

## 3. Tests and residual status

- 20,000 sampled exact catalogue entries, 5,000 lower bounds, 20,000 exact widths compared to R2; all match.
- 462 full residual fixture queries and 231 additional exact threshold queries: both smooth backends match the unchanged R2 defect index (raw backend filtered by independent exact eligibility).
- 478 of 500 known-factor-product native proposals completed and matched exact factor multisets; the other 22 returned UNKNOWN, none accepted as factors. All prime factors of the fresh certificates were independently verified by R2 (56 Lucas proofs at k96, 112 at k100).
- 300 randomized exhaustive symbolic budget fixtures, plus both supplied strict separation examples, pass.
- R3 k96 proof SHA256: 16570fe49bb82c9c03358fa907c77ac8b0e9da217e957bbd27ca541649bfc2d2.
- R3 k100 proof SHA256: 412afbb976fb464edf8b57c8452c472135b1f614258b3f3158fb03abc85c77f9.
- Resume exponent-141 proof from slice.json: 13.19 s incremental discovery, 647 expanded states, two recursive heavy-pair closures, still no stronger target lower bound; difficult descendant cofactor factorizations remain. `r3-residual-try.json` is an unverified discovery proposal, not a new accepted certificate. No background work remains.

## 4. Reproduction and next steps

Linux, Python 3.11+, GNU C++17, GMP and Boost development headers, GNU factor, GNU time. The [complete source and certificate ZIP](../certificates/residual-cone-r3.zip) includes R2 and R3 code, proof JSON and Lucas witnesses, logs and benchmark results; generated binaries, large text tables and binary cache are excluded. The [editable source subset](../packages/integer-complexity-residual-cone-r3/) is not a complete replay package: use the ZIP for the original certificate inputs, logs and SHA256SUMS manifest. Use fresh output IDs, exact same K282 tables and profile to compare results. No dependencies on another research engine.

```
cd Algorithms/cone141
./run.sh verify                        # builds source and generates tables/cache if missing; fixed residual replay
./run.sh test                          # R3 differential/regression tests
./run.sh power 80 501                  # default R3 heavy/defect, unchanged R2 replay
./run.sh power 96 502 --seconds 20 --states 300000
./run.sh power 100 503 --seconds 20 --states 300000
./run.sh bench 600 --ks 24 40 60 80 96 100 --reps 3
./run.sh residual --resume slice.json --seconds 20 --states 30000 --out residual-next-r3.json
```

To independently verify shipped fresh proof files after `make prepare`:

```
IC_SCANNER=defect python3 replay_opt.py bench/r3heavy-96-302.json bench/r3heavy-96-302.lucas 79228162514264337593543950336 192
IC_SCANNER=defect python3 replay_opt.py bench/r3heavy-100-302.json bench/r3heavy-100-302.lucas 1267650600228229401496703205376 200
```

Explicitly regenerate mathematical tables before a clean audit (`make prepare-r3`). `run-r2.sh` retains earlier wrapper. New benchmark adapter only uses the already established supplemental K282 prebuilt-table profile; the full new ladder suite is supplied for future execution, not claimed to have run. Keep R3 as the production baseline, focus on fresh exponent 112 next and unresolved 141 descendant factors separately. Prioritize persistent certified factoring hints (never import them into fresh runs), native exact core-cache optimization, dependency-sliced high-k proof replay and complete symbolic template coverage above defect 3. Never record a timeout/UNKNOWN as a proof or a successful speedup.
