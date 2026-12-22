# Dyadic performance baseline

The permanent solver reference is [a90014c](https://github.com/nazobayrak/Integer-Complexity/commit/a90014ce5eb8426094b94788d4fe0abd6343e961). The [reference measurements](a90014c.json) contain all wall-time samples, outputs or their digests, settings, build and input fingerprints, setup times, and machine details. The workload definitions are versioned in [run.py](run.py).

## Recorded results

Three serial samples per case on an AMD EPYC 9V74, Linux x86-64. Use the native C++/GMP solver as the reference. At k=100 it delivered a replayed proof in about half the R3 time. For listing all growth/digit survivors the native screen produced the same complete maps as Python. For downstream proof work, unit regrouping further reduced the high range from 31,254 to 20,832 representatives in 0.0244 seconds, including 727 at k=256.

| Workload | Native median | Historical reference median | Outcome |
|---|---:|---:|---|
| Screen 1–64 | 0.0044 s | Python 0.3382 s | 29 survivors |
| Screen 141–256 | 0.0207 s | Python 0.7439 s | 31,254 survivors |
| Proof and replay at 40 | 0.2551 s | R3 3.7176 s | Verified 80 |
| Proof and replay at 100 | 12.0457 s | R3 23.5400 s | Verified 200 |
| Refine 140 at depth 12 | 5.8566 s | | Four representatives: 1, 6, 8, 12 |
| Search 140, 12,000 states | 11.7104 s | | UNKNOWN |
| Standalone search 256, 2 million work units | 0.0980 s | | UNKNOWN |

The [previous native search](bce483a.json) verified k=40 in 0.276 s and k=100 in 13.127 s. The [previous refinement](6df4c96.json) took 4.876 s at depth zero and 6.011 s at depth 12. Current medians were 0.276 s and 5.857 s respectively. All four comparisons used matching mathematical outcomes; small timing differences should be rechecked locally.

## Run a comparison

From the repository root on Linux or inside WSL, use Python 3.11+, GNU Make, G++, GMP development headers and GNU coreutils. Compilation and data generation use a temporary directory that is cleaned up after the run. Allow several minutes and a few GB of free space for the complete suite. Run one benchmark at a time.

```bash
python3 native/benchmarks/run.py --output candidate.json
```

For quick feedback on screening, run a matched low/high pair:

```bash
python3 native/benchmarks/run.py --cases screen-low screen-high --output screen-change.json
```

For timing decisions on your own laptop, compile the frozen revision and the candidate on that laptop with the same harness. Keep the first JSON file for subsequent comparisons. These commands assume a Git checkout containing the pinned commit.

```bash
git worktree add --detach ../dyadic-reference a90014ce5eb8426094b94788d4fe0abd6343e961
python3 native/benchmarks/run.py --source ../dyadic-reference --record-only --output local-reference.json
python3 native/benchmarks/run.py --baseline local-reference.json --output candidate-local.json
```

The runner defaults to three serial repetitions and reverses case order on alternate passes. Each timed sample starts a new process, writes/reads any required certificate and uses the ordinary filesystem cache. Increasing `--reps` helps resolve small differences. Reports use new filenames and never overwrite an old result. An output change is flagged with exit code 1 after the report is saved. Investigate a new exclusion or stronger result before promoting it. Crashes, replay errors, invalid outputs and unexpected exit codes fail the run. Timing variation alone does not fail it.

## Fixed workloads (protocol 1)

| Case | Input and timing boundary | Outcome to preserve or improve |
|---|---|---|
| screen-low/high, python-low/high | k=1–64 / 141–256, growth and digit screen, process start through completed JSON output | Same stages and SHA-256 of the complete canonical survivor map. When both engines run their outputs must agree. |
| regroup-low/high | Same ranges, C++ screen with unit regrouping enabled | Representative counts and survivor-map digest |
| proof-40, proof-100 | Fresh seedless search with pre-generated per-k native tables, 90 search seconds, 300,000 states, 100 rounds, small-cost table 200,000. Time includes engine startup, evidence writing and a separate replay process. | VERIFIED at the specified k, plus states, certificate bytes, negative rows and phase timings |
| proof-140-limit | Same native pipeline at k=140, 60 search seconds, 12,000 states, one round | Track UNKNOWN or a replayed proof. Work counters are diagnostic. A faster UNKNOWN earns no proof speedup. |
| refine-140-0/12 | One existing depth-279 catalogue, fresh process at depth 0 / 12 | Full list of representative addends and count of failed factor lists; variation is possible under local time limits |
| laptop-24/256 | Standalone decision at k=24 / 256, 30 seconds, 2,000,000 work units, small table 256 | Exact decision or UNKNOWN; this program emits no replay certificate |
| r3-40/100 (optional) | Historical production choices r3heavy / r3digits, defect index and replay, pre-generated K282 tables, 90 search seconds, 300,000 states | Verified proof of the same target. Wall time covers the whole driver including startup, formatting, witnesses and replay. |

The native proof profile fixes one thread, a 64-bit cheap-check threshold and the engine's rho parameter at 30,000. The previous and current native engines receive identical settings. R3 uses its own mathematical representation, table depth and internal state accounting. Only successful search-plus-replay wall times are compared between families. Catalogue and residue generation are reported separately for native workloads. They are excluded from timed proof and refinement samples. Startup, loading tables into each process, and building in-memory indexes are included. Screening times include interpreter or executable startup and JSON serialization. Median ratios compare times only for matching outcomes on matching reported host/toolchain configurations.

To include the historical proof challenger, prepare its tables once and pass the prepared directory. The harness copies the tables into an isolated working directory and rebuilds the helpers from the selected revision. This optional comparison uses substantially more setup time than running the native cases alone.

```bash
R=packages/integer-complexity-residual-cone-r3/Algorithms/cone141
make -C "$R" prepare-r3
python3 native/benchmarks/run.py --r3-data "$R" --cases proof-40 r3-40 proof-100 r3-100 --output proof-comparison.json
```

Keep the baseline immutable. For a proposed successor, retain the old and new reports, repeat close timings on the same machine, and require the same verified result or independent support for a stronger bound. The [historical pilot ladder](../../tables/IC-Power2-Benchmark-pilot-results-v1.csv) used different budgets and timing boundaries.
