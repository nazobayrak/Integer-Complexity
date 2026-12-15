# S65: first nonunit addition, trial 608

Target N=3^200-2^200, ternary digit sum 291. Sources: arithmetic-trees/608-eight-two-envelope at 5ac99f7411c74cb6cda50ffe6310ddd68b911a55 (disjoint h=0 control); arithmetic-trees/tensor-geometry-overlap-and-positive-polynomial-envelope/README.md at 20807013cceb7a14562f934dc6447bf7b733b26b. The pinned preliminary census, executed through its results[0].out before forest filtering, contains 130 h=1 labels. The seven rows below are matched to that census. No claim of completeness for placed h=1 shapes.

## New checked exclusions

Relax every residual sum (including the unique nonunit sum) to arbitrary binary addition, and erase all odd atoms and ternary powers by substituting 1. Keep each atom 2 as a separate formal t. The expanded polynomial has histogram H[k], counting monomials containing k copies of t, with multiplicities. A tree with a unit sums and h=1 has exactly a+1 sum nodes in this relaxed grammar. Products of atoms and ternary powers with no residual sums produce a single monomial t^u. Products involving an empty (zero sums, zero twos) component can be contracted after substitution. Thus the replay's binary sum/product recurrence covers every actual histogram; it may include unrealizable trees, safely. It is NOT the h=0 normalized forest enumeration.

Each original expanded monomial has coefficient 2^k times a submultiset product of the other nonternary atoms, times a power of 3. Define w[k] as the maximum ternary digit sum of such a coefficient over all odd submultisets. Digit sum is subadditive and invariant under multiplication by 3. Therefore digit(N) <= sum H[k]*w[k]. Also N is odd, so H[0] is odd: each original monomial without a two atom is odd and all others even.

Componentwise dominance of histograms with the same constant coefficient parity is preserved by addition and convolution with any nonnegative histogram; constant parity is preserved under both operations. Hence replacing dominated states cannot reduce the maximum of the nonnegative weighted digit objective in the required odd class. The replay uses only this dominance, no forest topology assumption or actual exponent allocation.

| Matched label (h=1) | a | relaxed digit ceiling |
|---|---:|---:|
| 2^4 | 6 | 259 |
| 2^5 | 6 | 285 |
| 2^4 times 5 | 5 | 259 |
| 2^7 | 5 | 223 |
| 2^8 | 5 | 237 |
| 2^9 | 5 | 257 |
| 2^10 | 5 | 269 |

All are strictly below 291. These are coefficient-label exclusions, conditional on the inherited atom/charge classification. They are disjoint from h=0. The replay was executed before committing and reproduced the listed ceilings. Run node replay.js. The ceilings also agree with the pinned general histogram H recurrence (with the corresponding weight function). Novelty relative to every other concurrent research track has not been verified.

## Next boundary

The fixed-shape positive polynomial envelope remains applicable to h=1 with independent exponent slots: at lower bounds L and spare exponent E, maximum = P(L)+(3^E-1) max_i L_i partial_i P(L) for multilinear P. For an exact residue-conditioned maximum, an independent sum node combines child maxima over all budget splits and compatible residue pairs by addition; a product node combines them by multiplication. Use only the actual residual quotient and exact spent budget of the same placement. No actual surviving placement or new matched residue/magnitude exclusion has yet been computed. A complete relaxed-label pass timed out, and the smallest actual survivor is not established. No global 609 or dyadic claim.
