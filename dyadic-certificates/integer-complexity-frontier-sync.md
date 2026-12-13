# Integer complexity — frontier synchronization and odd-support audit
Post-v30 consolidation. This is a status and reproducibility note, not a replacement for the existing research papers or certificates.

## 1. Authoritative frontier status
Let Q=(2^141−1)/7 and n=Q−1. The historical project reports C(2^k)=2k for k≤140; this synchronization does not replay the entire historical proof. At k=141 the v30 joint certificate verifies C(Q−2)≥273 (unrestricted) and C_+(Q−1)≥274 (additive root only). The remaining Q−1 obligation is C_×(Q−1)≥274. Closure of that obligation alone does not settle all exterior branches of k=141. No unrestricted exponent-141 equality is claimed.

Fresh verification in this synchronization: all 44 entries of v30 SHA256SUMS matched. Running the bundled independent IC18 replay on verified/joint and verified/joint.cert returned exit 0: 2 queries, 0 unknown, 9,929 negative rows, 115 positive rows, 447 factorizations, 920 cones; 21.31 s wall, 1,206,488 KiB peak RSS. The verifier regenerates its catalogue and checks cone coverage; the mathematical completeness theorem for the defect-13/4 catalogue remains a dependency, not a new theorem proved here. The separate k141 factor-certificate script also passed (45 primes including recursive dependencies). It was executed with normal Python, not -O; assertions in that script are an audit limitation. These new runs are recorded in the accompanying ZIP.

## 2. Reconcile overlapping recent work
- v30 (`DAG-v30-residual-closure-2026-12-13.md` and corresponding ZIP) supersedes v29's two open unrestricted residuals. Its provisional 87-atom batch and relaxed cost 270 were NOT independently replayed; do not import them as certified labels.
- Residual Cone R2 (`Residual-Cone-Optimization-Benchmark-Update-2026-12-13.md`, `Integer-Complexity-Residual-Cone-R2-Optimized.zip`) proves weaker residual inequalities C(Q−2)≥271 and C(Q−1)≥270 in its own proof format. These do not supersede the stronger v30 statements where applicable: C(Q−1)≥270 is useful as an unrestricted floor, while the stronger v30 274 bound is only additive. R2 is an optimization lane (valuation-stratified exact defect indexing, adaptive scanning, prime-pivot queries). Its k80 matched benchmark is valid within its supplemental profile; it is not a comparison to v28/v29/v30 on the original benchmark profile. No UNKNOWN run is a proof speedup. R2 source archive was retrieved; no new R2 benchmark was run here.
- `leading-core-envelope-XXXIII-2026-12-13.md`: 137,891 additional resource-tuple rejections on its coarse domain; 71 whole exterior removals are not 71 newly closed frontier obligations. Do not promote resource-state sieves to unrestricted root claims. The v30 Q−2 closure takes precedence over earlier statements that this target is open.
- `q3-architecture-and-effective-core-catalogue.md`: structural three-addition exclusions and bounded-excess finiteness; three families remain. The general q=3 exclusion and pure-power conjecture are not established. The numerical results are separate from the frontier DAG proof.
- `Integer Complexity Verification — exponent-141 odd-core demands — 2026-12-13 14:30 CT`: eleven explicit full-odd-core demands. Its 223 residue-screen survivors across these demands are necessary candidates, not witnesses. The value-sensitive defect ledger and synchronized CRT adder obstruction are separate theoretical lanes; the latter concerns shared-signal circuits, not literal-one formula complexity.

## 3. New finite profile decomposition and audit
Write n=72R with R=5530938789318110898198342825557629341761 a product of six distinct primes. A minimum product-root formula flattens into nonunit additive-root atoms. Every atom that contains any of the six nonsmooth primes corresponds to a nonempty subset S of the six primes and a pair (a,b) specifying its shares of the 2- and 3-valuations. The subsets form a set partition of the six primes; the shares satisfy sum a≤3 and sum b≤2. The leftover smooth factors multiply to 2^(3−sum a)3^(2−sum b). Exact small DP gives its minimum cost 2(3−sum a)+3(2−sum b), including zero for the *empty product*, not C(1)=0. Thus every cheap optimal product-root formula has a profile of the form

    sum_j L(2^a_j 3^b_j prod(S_j)) + 2(3−sum a_j) + 3(2−sum b_j) ≤ 273,

where L is any valid additive-root lower label for each nonsmooth atom. Exclude the singleton profile with S=all six and (a,b)=(3,2): this is not a product root. Conversely these profiles are only necessary, not sufficient, because L may not be attained. Canonical pivot recursion enumerates each profile once: choose the block containing the least remaining prime and allocate its shares; recurse on the complement. With no remaining nonsmooth primes, charge exactly the remaining smooth budget. The same minimum follows from the ordinary divisor-lattice partition DP because a smooth-only group can be replaced by canonical twos and threes at its exact small cost.

The exact number of profiles with k nonsmooth blocks is S(6,k) * binom(k+3,3) * binom(k+2,2), minus one when k=1 (Stirling partition count and two independent weak compositions with a leftover slot). Total 73,988. This is not a count of formula trees. Implementation independently checked the same minimum against ordinary divisor-lattice DP. Exact small C through 3000, additive-root growth envelope elsewhere, and all replayed negative A/C rows in v30 joint certificate were used. **None of those joint rows directly improves the 766 proper-divisor additive labels over these baseline bounds.** This negative result prevents a common accidental conflation of a verified unrestricted residual certificate with the unverified exploratory atom batch.

| Nonsmooth blocks | All profiles | Minimum relaxed cost | Profiles with relaxed cost ≤273 |
|---:|---:|---:|---:|
|1|11|263|11|
|2|1860|264|1860|
|3|18000|265|18000|
|4|34125|267|34118|
|5|17640|268|17247|
|6|2352|272|1361|
|Total|73988|263|72597|

This is deliberately a conservative baseline (not the strongest prior screen). It establishes a useful proof scheduling split: six-block profiles have at most one unit of slack above their stratum minimum; the one-block stratum has eleven explicit demands, exactly matching the 14:30 note. The 263 bound is only a product-root relaxation, not a new improvement on known bounds. Later independently verified atom labels can be inserted without changing the recursion. The program does not import exploratory/both.cert or experimental/q1atoms.cert. It requires successful reference replay as a precondition for trusting the verified joint labels and requires the factor certificate for the prime partition semantics.

## 4. Next reproducible work order
(1) Target the 11 full-odd-core A demands separately, especially A(R)>261; use small replayable proof shards rather than treating timeouts as established labels. (2) Recompute stratum profile histograms with only replayed labels, identify high-block strata whose low budgets are eliminated first, and then use complementary demands on surviving partitions. (3) Import R2 optimization only after an identical-certificate independent replay; use fixed profile and report compilation separately. (4) Integrate leading-core and q3 restrictions only where their respective hypotheses are established. Keep formula and shared-circuit results in different ledgers.
