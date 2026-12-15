# Retaining clean diagonal labels by separating error syndromes

This strengthens the project’s [seven-box averaging certificate](https://github.com/nazobayrak/Integer-Complexity/blob/4fc97e2d9149b830a57aee39aa8613a4783138f7/shared-circuits/retained-diagonal-exact-error-thresholds/README.md) at q=37, n=9 for integer entrywise errors with controlled energy on the target support. The primary [Arithmetic tensor geometry manuscript](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) motivates approximate shared-wire decompositions and local restrictions. The result here is a finite discrete restriction lemma for the project’s graph tensor; it is not a claim of the manuscript, not an abc consequence, and not a lower bound on literal ones. Applying any modular wire-sum bound downstream still requires each approximating summand to be p-integral.

## Dirty singletons versus dirty pairs

Fix an induced diagonal box of size m and one graph translation. Let d be the number of nonzero error entries of syndrome zero, and o the number at nonzero syndromes. Syndrome zero on this box consists exactly of the m all-equal tuples of labels. Delete the d singleton labels. A remaining erroneous entry uses at least two labels: an all-equal tuple is on the original diagonal, since the three respective map coefficients on such a tuple equal 3n,n,−n. Map each remaining error to any pair of distinct labels appearing in it. Avoiding all selected pairs implies avoiding every remaining error. Thus if no clean k-subset exists, the graph of selected pairs on l=m−d vertices has independence number <k. Its complement is K_k-free. Turán’s theorem now gives the lower bound
```
o ≥ T(l,k) = (k−1−r)·C(q₀,2)+r·C(q₀+1,2),
where l=(k−1)q₀+r and 0≤r<k−1.
```
For l<k this reduces to the vacuous 0. The proof is a necessary condition, even though multiple error entries may select the same dirty pair or may include a deleted label. For k≥2 choose an integer a such that a·d+T(m−d,k)≥T(m,k) for every d. A sufficient success test is E[a·d+o]<T(m,k), under any random choice of box and translation of the given size. With integer errors the expected counts are bounded above by the corresponding expected squared energies.

## q=37 quantitative consequences

Let ρ₀ and ρ₁ be relative squared error on the zero syndrome and on the union of the other syndromes, respectively, with normalization by q³ as in the [mixed-size model](https://github.com/nazobayrak/Integer-Complexity/blob/9d497d9180cd68ed7c72aa73f14cc2b61cc382bc/shared-circuits/mixed-size-retained-diagonals/README.md). For the four-label box the maximum nonzero syndrome multiplicity is 4; for the five-label mixture of relative weights (0,9,0,2,9,2) it is 81/11. The latter is optimal on the six five-label boxes for nonzero syndromes, using the same verified four-column dual. Zero-syndrome multiplicity is m. In particular:

| Clean labels | Box strategy | Sufficient strict inequality |
|---|---|---|
| 2 | Four-label box | 12ρ₀ + 4ρ₁ < 6 |
| 3 | Five-label mixture | 10ρ₀ + (81/11)ρ₁ < 4 |
| 4 | Five-label mixture | 5ρ₀ + (81/11)ρ₁ < 2 |
| 5 | Five-label mixture | 5ρ₀ + (81/11)ρ₁ < 1 |

The coefficients a for the four rows are 3,2,1,1. When the support is exact (ρ₀=0), the two- and three-label thresholds improve to 3/2 and 44/81, compared with 809/1060 and 431/812 from the unrestricted seven-box singleton accounting. One clean label is then automatic. The previous proof is still available when the target support is not preserved; the new inequalities are sufficient conditions, not a converse, and are not claimed optimal overall. Exact support is a separate hypothesis: neither global small Frobenius error nor p-integrality proves it.

A natural next refinement is to use the actual allowed label sets of each off-support syndrome instead of replacing all errors by arbitrary pairs. This packet obtains no transfer to the exact dyadic frontier, to positive arithmetic trees, or to fractional approximations.

## Replay

    node replay.js | cmp - results.json

The replay checks all 20,770 nonzero active syndrome columns, the exact five-box dual inequalities, and 4,306 pair-graph controls for l≤5. It also compares the four-label box and the fixed optimal five-label strategy and all probability mixtures of those two strategies, under the exact-support hypothesis. Those two-strategy mixtures do not improve the best separate thresholds here. This does not optimize freely over all original box weights under the new payoff.
