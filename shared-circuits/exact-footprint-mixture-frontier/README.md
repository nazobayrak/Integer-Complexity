# Exact box-mixture frontiers for footprint-weighted graph-tensor restrictions

This replaces the finite rational grid search in the [footprint-weighted restriction bound](https://github.com/nazobayrak/Integer-Complexity/blob/f3d225ce3298a479371b3aa80147fc7e4ec8ef84/shared-circuits/footprint-weighted-diagonal-retention/README.md) with exact primal and dual certificates. The seven boxes and integer error weights are fixed. The work concerns the project's q=37, n=9 finite graph model, motivated by [Arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex); it is not a Euclidean wire-price theorem. No fractional-error or literal-one complexity inference follows.

## Normalize by the covering obstruction

For box i let T_i be its integer covering obstruction, M_iσ its weighted off-support syndrome multiplicity, and D_i its weighted zero-syndrome coefficient. If λ_i are box probabilities then the useful comparison is
```
sum λ_i(D_i ρ₀ + M_iσ ρ₁) < sum λ_i T_i    for every σ≠0.
```
Here ρ₀ and ρ₁ are relative squared error on and off the target support. Normalizing x_i=λ_i T_i/(sum λ T) makes x an arbitrary probability distribution. Put L=lcm(T_i), A_iσ=L M_iσ/T_i and d_i=L D_i/T_i. For t=ρ₀/ρ₁≥0 with ρ₁>0, the exact optimum of this fixed family of sufficient tests is
```
V(t) = min_x max_σ sum_i x_i(A_iσ+t d_i).
```
Success is certified when ρ₁ V(t)<L. The finite game dual averages over off-support columns, using max_y min_i sum_σ y_σ(A_iσ+t d_i); storing a sparse rational y and checking all seven rows proves optimality when it matches a feasible primal distribution. We verify the primal against **all** off-support columns, including columns no box in the old optimum used.

## Exact answers

| Required clean labels | Scale L | Exact-support open threshold | Robust game value |
|---|---:|---:|---|
| 2 | 30 | 7/2 | 60/7 + 60t |
| 3 | 8 | 408/385 | 385/51 + 20t |
| 4 | 4 | 1101/3308 | Three segments below |

For k=2 and k=3 the certified t=0 strategy also minimizes the diagonal coefficient. Since each row's diagonal coefficient is at least that minimum, the shown line holds for all t≥0. For k=4 the exact affine pieces for V(t), in order, are:

| t interval | Off-support intercept | Support slope |
|---|---:|---:|
| [0,56/79] | 13232/1101 | 16880/1101 |
| [56/79,17/19] | 1136/93 | 1400/93 |
| [17/19,∞) | 233/19 | 15 |

Each displayed strategy is optimal at both endpoints of its finite interval. Every competing strategy has an affine payoff in t because the diagonal contribution is independent of σ; checking the endpoints of that interval is therefore enough. Beyond the last breakpoint, no strategy has diagonal coefficient below 15, so optimality continues. For ρ₁=0 the limiting sufficient inequalities use the minimum diagonal coefficients in the table: respectively 60ρ₀<30, 20ρ₀<8, 15ρ₀<4. As a concrete mixture comparison, four-label exact support improves from the prior grid's 12/37 to 1101/3308; its best probability weights are (30,34,30,28,34,28,365), with the final entry referring to the four-label box. For that box at k=4 use unit weights on all footprints of size at most four and obstruction 1.

These thresholds are sharp **for this weighted expectation game only**. A matching dual does not construct an actual integral error tensor with no clean k-subset. Integrality of the error and any additional p-integrality conditions on summands still matter for downstream uses. A different weighting or singleton-only bound can also beat a particular line in parts of the error plane.

## Replay

    node replay.js | cmp - results.json

All certificate inequalities are checked using integer cross multiplication. The replay reconstructs the box histograms, verifies 32,720 finite covering states, checks 405,216 off-support primal inequalities, and verifies 56 dual row inequalities. The committed replay does not depend on a floating LP solver. No new arithmetic or dyadic endpoint is certified.
