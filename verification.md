# Verification

| Claim or finite check | Evidence and scope |
|---|---|
| $C(Q-2)\ge273$ and $C_+(Q-1)\ge274$ | Reference v30 replay completed with 2 queries, 0 unknown, 9,929 negative rows, 115 positive rows, 447 factorizations and 920 cones. Catalogue completeness is a mathematical input. |
| $C((R-14)/3)\ge250$ and $C(R-14)\ge253$, $R=(Q-1)/72$ | Standalone Node checker with recursive prime witnesses. |
| Prime minimum-multiple values and witness allocations | Three-prime minimum-multiple enumeration and four-prime hypergraph checker completed. The latter checked 6,561 allocation profiles and equal demands 1 through 12. |
| Prime prices and ranked residue envelopes | Exact comparisons at 729 depth profiles and independent graph enumeration through six literal-one leaves and four weighted leaves for ranks 1–3 and moduli 1, 2, 3, 5. |

The cycle checker compares exact walk counts to independent binary Gaussian elimination through 10 variables, to the Wilson formula through 64 variables for degrees 1–34, and to direct paired multiplication through five symplectic pairs. The Betti checker enumerates 1,254 optimal profiles at values 2–256 and checks the rational threshold comparisons for the first-failure bounds.

The atom-degree checker enumerates 711 normalized optimal states through value 256, retaining each full binary polynomial, atom counts and Betti number. It checks the exact rational thresholds for savings one, two and three.

## Consolidated replays

| Source | What the replay checks |
|---|---|
| [Divisor pairs](integer-complexity/cubic-head-criterion/README.md) and [R−2](dyadic-certificates/IC-141-additive-only-consolidation/README.md) | Partition controls through 4096, parent regrouping and stored residual budgets. Child exclusions and completeness of the imported lists remain assumptions. |
| [Grounded K4](shared-circuits/grounded-k4.md) | Six families, 659 direct profiles, symbolic carry bounds, dual-tree determinants and collision exceptions. Add **--legacy** for the original larger offset boxes. |
| [Atom series](integer-complexity/atom-series-density.md) | Exact complexity and efficient product ties through one million, unpruned recurrence through 5,000, outward bounds and both induction inequalities. |
| [Growing defect](integer-complexity/growing-defect-count.md) | Ternary recovery from 2,882 prefixes, 2,294 weighted forest reconstructions and 36 nested pairs. The joint asymptotic uses the analytic proof. |
| [Leader shells](integer-complexity/leader-shell-density.md) | Corrected census, finite induction budgets and rational bounds on the critical exponent. The analytic estimates remain inputs. |
| [Finite determination](arithmetic-trees/finite-prime-inversion.md) | Direct modular counts and rational reconstruction on all 89 reduced nonleaves through six multiplications at 2, 3 and 5. Flat collision checks through 24 multiplications at 2, 3, 5 and 7. Direct residue counts for the recursive pairs through 180 leaves at 2 and 3, and 44 leaves at 5. |
| [Mixed branches](arithmetic-trees/mixed-branch-inversion.md) | Leading differences for 6,959 pairs of flat sums through 16 multiplications. Exact tail interpolation for 247 nonpure products through eight multiplications. |
| [Modular images](arithmetic-trees/modular-images.md) | All supports and targets in 1,024 three-leaf cases, plus signed, composite and sharpness examples. |
| [Weighted phases](arithmetic-trees/multi-resource-phase-injectivity/README.md) | 901 synthetic windows against exhaustive search, including equality of retained allocations for both mask implementations. |

Run from the repository root with Python 3.9+ and Node 22+. The v30 checker also needs a C++17 compiler and GMP.

```sh
python3 research-ops/find.py --check --archives
(cd integer-complexity/cubic-head-criterion && node replay.js | cmp - results.json)
(cd dyadic-certificates/IC-141-additive-only-consolidation && node replay.js | cmp - results.json)
python3 dyadic-certificates/IC-141-additive-only-consolidation/check_reduction.py
node code/grounded-k4.js
python3 code/check_atom_series.py
python3 code/check_forest_prefix.py
node code/leader-shell-density.js
node code/weighted-phase.js
python3 intersections/check.py
python3 intersections/check_boolean_cycle.py
python3 intersections/check_dyadic_betti.py
python3 intersections/check_ternary_loss.py
python3 intersections/check_atom_degree.py
python3 code/check_prime_inversion.py
python3 code/check_mixed_branches.py
python3 code/check_modular_images.py
python3 code/prime_fractional_gap_check.py
python3 code/prime_hypergraph_certificate.py
node dyadic-certificates/IC-141-R14-replay-2026-12-13.js
cd packages/dag-v30-residual-closure
python3 ref/Algorithms/dag14/v18/replay.py verified/joint verified/joint.cert
```

## Extended reconstruction checks

The [branch reconstruction proof](arithmetic-trees/branch-reconstruction.md) has two extended replays. The standard prime inversion checker above also tests the seven-gate example and large-prime reconstruction coefficients for 1,500 shapes. The C++17 scan checks 157,647,407 nonleaves and needs about 3 GiB of available memory. Supply a smaller limit such as 13 to the executable for a quick run. The Python check needs python-flint (tested with 0.9.0) and separates all 87,855 nontrivial branch types through 13 multiplications. Run with assertions enabled.

```sh
g++ -std=c++17 -O3 code/check_mod8_trees.cpp -o /tmp/check_mod8_trees
/tmp/check_mod8_trees
python3 code/check_branch_factors.py
```

[Source notes](sources/README.md) preserve theorem-specific dependencies and link to complete archived packages, including large multipart pure-power certificates. The original pure-140 induction and all-height mixed-84 computation retain the evidence level reported by their authors. Packages in the source tree contain editable algorithms and selected replay inputs. For runs that check a complete archive manifest, extract the corresponding original package into a clean directory. Shared-circuit claims use their own cost model.
