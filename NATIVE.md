# Computing C(2^k) locally

The conjecture concerns the minimum number of ones in an addition/multiplication formula for a power of two. Multiplying k copies of (1+1) gives the upper bound 2k. The proof command tries to exclude every formula costing at most 2k−1.

## Run

From a source checkout on 64-bit Linux or WSL2, install the build dependencies once. On Debian or Ubuntu:

```sh
sudo apt-get install g++ make libgmp-dev libboost-dev coreutils
make -j2 -C native
```

In a prebuilt Linux bundle, extract the archive and change into its directory. The bundled executables target x86-64 Debian 13 and use the system GMP, GMP C++, libgomp, libstdc++ and glibc libraries. The launcher uses Bash and GNU coreutils. All numerical computation, including certificate checking, runs in native code.

```sh
./dyadic screen 141 256 > candidates.json
./dyadic frontier
./dyadic prove 104 90 300000
```

* **screen FIRST LAST [--regroup]** accepts 1 through 256. JSON gives the surviving smaller addends at each exponent and the total passing each test. Each survivor is an outstanding possibility for a first failure. The command defaults to 141–256.
* **frontier** replays the exponent-141 regrouping arithmetic from four archived files. It assumes their published exclusion lists.
* **prove K [SECONDS STATES]** creates a fresh directory under `dyadic-runs/` in the current directory and writes `proof.ic18`. It prints VERIFIED only after replay. It accepts 1–175. The catalogue generator supports depth 350 and the solver needs depth max(4,2k−1). Above the archive's certified endpoint of 140, this is an experimental search. The defaults are 90 seconds of search and 300,000 states. Preparation, replay and I/O add wall time. An unfinished search reports UNKNOWN and exits with code 2. Larger exponents can require gigabytes of memory and substantial disk space.
* **replay K CERTIFICATE** regenerates the arithmetic inputs and checks a saved power certificate. For example, pass the printed run directory's `proof.ic18` as the second argument. Both proof commands assume the repository's defect-13/4 catalogue completeness theorem.

## Unit-split experiment at k=140

Run `./dyadic screen 140 140 --regroup` to list a sufficient set of additive cases for the proof. The default screen still lists every addend passing its numerical bounds.

Suppose the smaller addend a is greater than one and its exact cost satisfies C(a)=1+C(a−1). A witness for a+b can then be regrouped as 1+((a−1)+b) at the same cost. It suffices to keep the unit split and omit each such a when deciding whether any additive witness exists. This transfers the obligation to the unit branch. The argument works at every target and budget for which those small costs are exact.

At k=140 and budget 279, 80 splits pass growth and 23 pass the digit bound. Regrouping leaves 13 representative addends. In a separate one-state measurement of the native additive job generator, the same query queued 62 child jobs, down from 108 before regrouping. Job counts are taken before the children's digit tests. The experiment measured work counts and did not run a complete exponent-140 proof.

Proof search applies the rule automatically and records certificate version IC18D2. Replay checks the unit branch and every unmerged branch. It continues to check IC18 and IC18D using their original rules.

## Bounded refinement at k=140

```sh
./dyadic refine 140
# Reuse a complete catalogue from a previous local run:
./dyadic refine 140 12 /path/to/run/index
```

The first command generates a catalogue and prints its path. The optional depth is 0–20 and defaults to 12. Use a trusted, freshly generated defect-13/4 catalogue of depth at least max(4,2k−1). Generating the k=140 catalogue produced a 222 MiB file in 11.1 seconds on the test host.

The output lists representative smaller addends. Choose a feasible additive witness with the smallest possible smaller addend a. Every summand exposed under its outer additions must be at least a, because otherwise reassociation could put that summand at the root. This lower limit propagates through addition. Inside a product each child starts again at 1. The program tests both operations and uses the complete catalogue inside the half-defect range. Outside that range it can enumerate proper product splits from a complete factorization checked by the existing witness verifier. Missing factorizations and exhausted bounds keep a candidate open. Work limits are 50,000 state expansions per root addend and 128 factor-list attempts per invocation. The `failed_factor_lists` count covers attempted lists that were unavailable or exceeded the divisor limit.

| k=140 experiment | Remaining representative addends |
|---|---:|
| Unit regrouping | 13 |
| Catalogue refinement only, depth 1 | 10 |
| Catalogue refinement only, depth 4 | 7 |
| Catalogue refinement only, depth 7 | 6 |
| Catalogue refinement only, depths 9–20 | 5 |
| Depth 12 with checked factor lists | 4 (1, 6, 8, 12) |

The last run left three attempted lists unresolved. Time-limited factor proposals can vary by machine. Additive re-splitting of the 13 inputs, digit-bound shifts and multipliers up to 32, charge caps through 3^7, and fine residue maxima with second rank modulo 243 each gave zero additional exclusions in their respective k=140 comparisons. Refinement emits a case list. The proof command separately generates and replays whole-exponent certificates.

Ordinary proof search also reuses an eligible-atom list along a paid quotient. Dividing by d and paying its cost c raises the squared index cutoff by the factor 3^c/d³ ≥ 1. Every candidate divisor of the child divides the parent. Search filters the parent list by the new cutoff and exact divisibility, and replay still reconstructs the full index query. A k=140 search capped at 12,000 states reused 1,427 scans. The capped run returned UNKNOWN. Full-proof speedup at k=140 remains unmeasured.

## Which mathematics the executable uses

This audit covers the [consolidation at 93da5a2](https://github.com/nazobayrak/Integer-Complexity/tree/93da5a2), the [R3 research branch at 7d05b45](https://github.com/nazobayrak/Integer-Complexity/tree/7d05b45), and the linked dyadic methods. The broader repository has additional research tracks.

| Result | Use in this program |
|---|---|
| [Least-counterexample root classification](dyadic-theory/first-counterexample.md), integer-break widths, [ternary digit charge](dyadic-certificates/IC-residue-delta-and-multiplication-fibers/power-search.md) | The screen tests every smaller addend in the permitted range, prices it exactly and applies the cutoff-512 ternary digit inequality to its complement. Proof search and replay also apply the digit bound. |
| [Residue envelopes](dyadic-certificates/IC-residue-delta-and-multiplication-fibers/README.md) | Proof search and replay use unrestricted and additive maxima modulo 64, 81, 125 and 243. The stronger optional fine/rank-two pass in the historical screen removed zero further addends on 141–200. Its generator is included, and the default screen skips its cost. Its incremental effect on 201–256 has not been established. |
| [Defect catalogue and transfer](dyadic-certificates/dag-v30-residual-closure.md) | The solver builds the complete defect-13/4 catalogue, indexes eligible atoms by smooth part and defect, checks divisibility in blocks, and uses bounded cost allocations. Replay reconstructs the eligible atoms. The generator and several exact arithmetic routines are shared between discovery and replay. |
| [Divisor-pair theorem](integer-complexity/cubic-head-criterion/README.md) | For every fully enumerated product split, certified lower bounds give a covering set of smaller divisors. Search tries the cheap strict cubic cutoff first, then the strict pair cutoff on lists of at most 64 IDs, including repeated IDs. On success it tests the corresponding additive complements. Longer lists fall back to the existing transfer search. Replay checks the conclusion against its verified child bounds. |
| [Exponent-141 consolidation](dyadic-certificates/IC-141-additive-only-consolidation/README.md) | Frontier checks five parent records and the 40-ID descendant. It reproduces 581 compatible pairs and the strict pair inequality where the cubic cutoff fails. The three residual tests in the paper remain proof obligations. |
| [Separated square/cube splits](https://github.com/nazobayrak/Integer-Complexity/blob/58586d9/dyadic-theory/first-failure-power-splits.md) and [unit-root subcases](https://github.com/nazobayrak/Integer-Complexity/commit/7d05b45) | These branch-specific certificates do not exclude every display of the same exterior addend. The native commands do not replay those packets or remove their addends wholesale. |
| [Other theory lanes](THEORY.md) | Conditional leader-shell density estimates, weighted residue-face bounds and grounded K4 shared-circuit results are outside the pointwise literal-one proof here. The native executable also has no generic implementation of the contextual or structural obstructions. |

## Performance baseline

Use the [frozen dyadic benchmark](native/benchmarks/README.md) for performance changes. Its raw runs and comparison command cover screening through exponent 256, fresh certificate searches, bounded searches and refinement. The historical timings below come from different experiments.

## Checks and timings

From the source checkout, Python 3 runs the differential tests and Node runs the archived JavaScript replays:

```sh
make -C native test
python3 dyadic-certificates/IC-residue-delta-and-multiplication-fibers/test_envelopes.py -v
node integer-complexity/cubic-head-criterion/replay.js | cmp - integer-complexity/cubic-head-criterion/results.json
```

The native tests compare every survivor ID for k=1–256 with the Python reference, regenerate the digit charges, check the atom index against direct catalogue scans, compare lower bounds with exact small costs, compare the frontier output with the archived checker, run proof/replay and exercise damaged certificates.

| Measurement on one Linux x86-64 host | Earlier | Updated |
|---|---:|---:|
| Screen k=141–256, median of three fresh processes with output captured | Python 0.921 s | C++ 0.0260 s |
| Native proof at k=104, one end-to-end run per version, including fresh catalogue and replay | 50.6 s before block filtering | 31.2 s with block filtering |

The screen retained the same 31,254 addends from 149,025 growth-compatible splits over 141–256. Both proof runs verified 64,470 negative rows at k=104. The divisor-pair rule closed 63 states there. These measurements compare the indicated programs on those inputs. They provide no Rust benchmark or extrapolation to proving k=141.

## Standalone budgeted search through exponent 256

Build with `make -C native bin/laptop`. Run `native/bin/laptop K [SECONDS [WORK [SMALL_TABLE]]]`.
K ranges from 1 to 256. Defaults are 30 seconds, 2,000,000 work units and an exact small table through 256. The respective maxima are 86,400 seconds, 2,000,000,000 units and 10,000 entries. Setup counts against the limits. Each recursive decision, small-table addition and candidate split consumes work. Memoization uses memory proportional to completed search states. This standalone search tests budget 2K−1 by exhaustive additive and multiplicative splitting with integer-break bounds. It prints equality or a strict upper bound on completion, and UNKNOWN with exit status 2 upon exhaustion. It emits no replay certificate. Use the indexed proof engine for certificate searches through 175 and the fast screen for high-exponent candidate lists.


The regrouped screen also checks each surviving complement x at its remaining budget b after multiplication by 2, 4, 8 and 16. A formula for x costs only two additional ones per doubling, so failure of the digit bound on any doubled value excludes the original candidate. Each doubling increases the ratio of the budget allowance to the cube of the value by 9/8, allowing an early exit once the largest digit charge is affordable. Against a90014c this removed 25 representatives across k=1–256, including seven in 141–256. The ungrouped screen and the proof checker retain their previous rules.
