# Verification

| Claim or finite check | Evidence in this migration |
|---|---|
| $C(Q-2)\ge273$ and $C_+(Q-1)\ge274$ | Reference v30 replay completed with 2 queries, 0 unknown, 9,929 negative rows, 115 positive rows, 447 factorizations and 920 cones. Catalogue completeness is a mathematical input. |
| $C((R-14)/3)\ge250$ and $C(R-14)\ge253$, $R=(Q-1)/72$ | Standalone Node checker with recursive prime witnesses. |
| Prime minimum-multiple values and witness allocations | Three-prime minimum-multiple enumeration and four-prime hypergraph checker completed. The latter checked 6,561 allocation profiles and equal demands 1 through 12. |
| Two intersection formulas | Exact comparisons at 729 depth profiles and independent graph enumeration through six leaves for moduli 1, 2, 3, 5. General proofs are in the Markdown notes. |

The cycle checker compares exact walk counts to independent binary Gaussian elimination through 10 variables, to the Wilson formula through 64 variables for degrees 1–34, and to direct paired multiplication through five symplectic pairs. The Betti checker enumerates 1,254 optimal profiles at values 2–256 and checks the rational threshold comparisons for the first-failure bounds.

The atom-degree checker enumerates 711 normalized optimal states through value 256, retaining each full binary polynomial, atom counts and Betti number. It checks the exact rational thresholds for savings one, two and three.

Run from the repository root with Python 3 and Node. The v30 checker also needs a C++17 compiler and GMP.

```sh
python intersections/check.py
python intersections/check_boolean_cycle.py
python intersections/check_dyadic_betti.py
python intersections/check_ternary_loss.py
python intersections/check_atom_degree.py
python code/prime_fractional_gap_check.py
python code/prime_hypergraph_certificate.py
node dyadic-certificates/IC-141-R14-replay-2026-12-13.js
cd packages/dag-v30-residual-closure
python ref/Algorithms/dag14/v18/replay.py verified/joint verified/joint.cert
```

[Source notes](sources/README.md) preserve theorem-specific dependencies and link to complete archived packages, including large multipart pure-power certificates. The original pure-140 induction and all-height mixed-84 computation retain the evidence level reported by their authors. Packages in the source tree contain editable algorithms and selected replay inputs. For runs that check a complete archive manifest, extract the corresponding original package into a clean directory. Shared-circuit claims use their own cost model.
