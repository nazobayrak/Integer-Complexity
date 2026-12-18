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
