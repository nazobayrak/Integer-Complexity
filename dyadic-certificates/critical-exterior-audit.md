# Critical exterior cut certificates and independent code audit

12 December 2026 — follow-up to the ranked-residue audit. This is an additive checkpoint, not a replacement of earlier research. New results are root-constrained, not a proof of the unrestricted powers-of-two conjecture. No claim of literature priority.

## 1. Verified new results

Let C be the usual positive integer formula complexity with operations + and ×, and C_× require a nontrivial multiplicative root (both factors >1). C_+ requires an additive root. The independent replay establishes

- C(15)+C_×(2^140−15) ≥ 280;
- C(21)+C_×(2^140−21) ≥ 280.

Previous divisor-lattice results recorded 279 for each exterior. The two new bounds use no assumed pure-power or mixed-power complexity anchors. The earlier A=9 result is inherited and not replayed here. Do not conclude C(2^140)=280 or even that all other exterior classes have been verified. A global conclusion requires all root classes and independent replay of their prerequisites.

## 2. New general lemma: critical-path refinement

For factored B, construct the divisor DAG with edges d→df, f>1, excluding the single edge 1→B. Flattened multiplicative formulas decompose into additive-root factors, and every path describes their product. Thus C_×(B) is the shortest-path distance with exact C_+(f) edge prices. Let L(f) be independently certified lower prices, and let D(v), H(v) be shortest distances from 1 and to B using these prices. Set s=D(B). Then an edge d→df lies on a shortest path exactly if D(d)+L(f)+H(df)=s (assuming finite endpoint distances). This follows by concatenating minimum prefix and suffix paths, since strict increase ensures no repeated vertex. For any path P, its old lower weight w(P) is an integer ≥s. If one proves a one-unit increase for a set of factor labels that hits every old shortest path, all old shortest paths now have weight ≥s+1; nonshortest paths already do. Therefore the refined shortest distance is ≥s+1, hence the complexity lower bound increases by one. The analogous test for a cap T uses only edges with D(d)+L(f)+H(df)≤T, and requires every old path of weight ≤T to acquire enough increments. No assumption that lower prices are attainable is needed.

This gives a certificate-directed alternative to uniformly increasing precision across all divisors. The critical subgraph is a finite, computable description of the remaining proof obligations. An ordinary edge cut is a sufficient hitting set; a label hitting set can be cheaper because a single improved factor price updates multiple edges. The latter is a separate combinatorial optimization problem.

## 3. Root-envelope and nested divisor replay

The independent C++ table generator computes exact at-most-budget maxima for all-root, additive-root and nontrivial product-root expressions in each residue class. Initialize the leaf at budget one; copy earlier maxima; at split i+j=b, for positive inputs x,y update the sum class with x+y, and if x,y>1 the product class with xy. Monotonicity ensures maxima suffice for each residue pair. All root-conditioned maxima are exact by induction. Positive sums/products preserve output residue and a larger replacement cannot violate the nontrivial-product restriction. Use 256-bit exact integers; budget ≤280, so values are bounded by the classical maximum M(280)<2^150. The arithmetic cannot overflow in this recurrence. The generator covers 39 moduli (24 inherited plus 15 primes not in that list). A separate exhaustive reachable-set oracle compared 73,644 table entries through budget 18 in all three modes, with no differences.

For any n and budget t, the recursive feasibility relaxation rejects only if a certified lower bound exceeds t, or every allowed split is excluded. A product is conservatively allowed whenever the product-root maxima do not exclude it. For a sum n=x+y, x≤y, necessarily C(y)≥h=least i with M(i)≥ceil(n/2); hence x≤M(t−h). The oracle examines all x up to this width, or conservatively returns possible when width>3000. It uses exact small costs (all values through 2000). For a fully factored residual n, its divisors can be processed in increasing order to obtain a certified lower bound on each d by taking the minimum of additive-root and product-root bounds, then maximizing with the general residue bound. All child values are smaller. No circular reasoning is involved. Pocklington verification proves all supplied primes recursively by trial division below 10^6, and otherwise checks certified q^e factors of p−1, distinct q, positive exponents, modular witnesses, their product F dividing p−1, and F²>p. Complete factorization of each target is checked by exact multiplication. No external probable-prime results are trusted by replay. Missing data cause rejection or a conservative unresolved branch.

## 4. A=15: seven critical residuals

Here B=2^140−15 and C(15)=8. Initial graph lower bound is 271 for C_×(B), hence total 279. All critical additive-root factors above the exact small-table range have only a unit split surviving at their critical budget. Factoring their residual f−1, certifying the primes, and applying nested divisor-lattice bounds closes all seven branches. The new minimum graph path has labels 103 and 13532005581632659673261964971267209651687 with certified additive lower prices 15 and 257. Thus every path costs ≥272; total ≥280. The path is a minimum of lower prices, not a construction of cost 272. Full residual data and results are in replay.log and verified_140.json.

| f | budget for f−1 | verified lower bound for f−1 |
|---|---:|---:|
| 56401 | 32 | 33 |
| 20607870062509 | 86 | 87 |
| 1162304479395570109 | 116 | 117 |
| 1199166483151623069583429 | 153 | 155 |
| 67634188816234692747574979029 | 183 | 185 |
| 24712267068104536202301065442820563361 | 237 | 238 |
| 13532005581632659673261964971267209651687 | 255 | 256 |

## 5. A=21: low-defect obstruction and independent catalogue

Here C(21)=9 and B=5Q where Q=278759314981632789269196478408104518824751. The original shortest lower-price path used 5 and Q, with prices 5 and 265. At additive budget 265 for Q, only the splits 1+(Q−1) and 2+(Q−2) survive. After full residual factorization and nested divisor replay we have C(Q−2)≥264, excluding the second. The initial lower bound C(Q−1)≥264 was insufficient. The remaining product paths for Q−1 are mediated by X=(Q−1)/10=27875931498163278926919647840810451882475, whose only surviving additive split at budget 257 is 1+(X−1). The residual X−1 has defect at budget 256 below 7/4. Instead of attempting full factorization of this residual, independently regenerate the following exact-cutoff catalogue.

**Full-layer low-defect completeness lemma.** Define δ(n)=C(n)−3 log_3(n), nonnegative by the classical maximum bound. Let D=7/4. In an optimal sum n=a+b with a≤b, the smaller operand cost satisfies C(a)≤D+3 log_3 2<4: indeed δ(n)=δ(b)+C(a)−3 log_3(1+a/b), and δ(b)≥0. Therefore a=C(a)∈{1,2,3}. For a≥2 the charge C(a)−3 log_3(1+a/b)≥2−3 log_3 2>0. For a=1,b≥3 the charge ≥1−3 log_3(4/3)>0. For b∈{1,2} both children are directly covered. The smaller child also has defect ≤7/4: each value 1,2,3 does. In an optimal product, both child defects are ≤D by nonnegativity and additivity. Thus all optimal children of a low-defect formula are themselves low-defect. Inductively generate layers S_m, starting with S_1={1}, taking sums a+b with a∈{1,2,3}, b∈S_{m−a}, b≥a, and products of S_i and S_{m−i} with 2≤i≤m−i; retain only n satisfying n^12≥3^(4m−7) (negative exponent interpreted rationally). Every retained value has a formula of cost m; some may be nonoptimal, harmless for exclusion. Every optimal value of defect ≤D and cost m is retained. The full layers do not use stabilization, stripping threes, or the earlier representative catalogue.

At m≤256 the independent generation contains 127,906 total layer entries, largest layer 1,158. The exact integer cutoff includes X−1 at budget 256, but X−1 is absent from every layer through 256. If a cheaper construction existed, its optimum would have no larger defect and would necessarily appear at its own layer. Thus C(X−1)≥257. With this fact and the independently proved C(Q−2)≥264, replay the full divisor lattice of Q−1 and obtain C(Q−1)≥265. This excludes both additive splits of Q at cost 265. The complete outer graph now has shortest lower-price path cost 271, using 5 and Q at prices 5 and 266. Total ≥280. The implementation recomputes the entire lattice rather than assuming that the informal bottleneck description exhausts every path.

## 6. Audit corrections and scope

- **Correction to previous ranked-residue report Corollary 5:** if a full top-K distinct list is absent of target n, exclusion is justified when n is greater than the smallest retained value, not when the smallest retained value is greater than n. If n equals the smallest retained value it is present. If n is strictly smaller, absence is inconclusive unless the list is incomplete (fewer than K). Prior implementation used the correct condition; prior numerical experiments are unaffected. Corollary 4 had the correct inequality.
- Reviewed the actual archived divisor-lattice, divisor-DAG and bridge source, rather than relying on their logs. Their root-constrained claims need explicit prerequisites; in particular the older bridge/replay executables should not be treated as standalone proof entrypoints with arbitrary externally supplied tables, primes and pairs. The trusted driver regenerates tables, validates prime data and emits the complete pair list. The direct C++ `replay` entrypoint for k>129 does not itself establish completeness of `pairs.dat`. This is a trust boundary, not evidence that the archived driver-generated results are false.
- The original lattice algorithm has optional assumed anchors. The new replay disables them explicitly and independently certifies the outer and all needed residual factorizations. Primality discovery was done with SymPy during development; replay uses only the recorded Pocklington data and standard-library arithmetic. No need to trust SymPy or the discovery phase.
- Additional 15 moduli and additive envelopes alone did not improve either prior 279 bound. The successful ingredient was critical residual factorization plus independent low-defect catalogue exclusion. Avoid misattributing the improvement to increased modulus count.
- Independent regression checked 73,644 envelope entries and 229 low-defect optimum values through budget 18. These are finite implementation checks; completeness follows from the induction arguments above.
- Not a complete line-by-line audit of all historical code snapshots. Large proof archives for pure equality through 134, mixed equality through a=77, A=9 edge derivation, and all remaining root classes were not fully replayed in this pass. No unrestricted equality, no publication-priority assertion.

## 7. Reproduction

Unpack critical-exterior-replay-2026-12-12.zip, run `sh replay.sh` (GNU C++17 compiler, Boost headers, Python 3; no SymPy needed). It regenerates all 39 residue tables, runs independent small exhaustive regressions, then verifies the two exterior bounds with explicit failing checks. The JSON contains final edge weights and potential values. `critical_generate.py` is the exploratory discovery script and is not required for proof replay; it uses SymPy and the prior baseline results. The report, log, and proof input data are kept separate from previous Drive files.
