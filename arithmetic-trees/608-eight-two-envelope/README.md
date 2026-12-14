# Budget 608: exact eight-two slice

Target N=3^200−2^200. Scope: exactly eight optimal atoms of value 2, at most two other nonternary atoms, no nonunit residual additions (h=0), at most eight unit additions; use cutoff 45 and the same normal-form and charge hypotheses as the [pinned six-two predecessor](https://github.com/nazobayrak/Integer-Complexity/blob/81903f0084becbf5044e8105f340c4f57fdcd419/arithmetic-trees/608-six-two-exact-spare-exponent-envelope/README.md). All **38** labels in this slice are excluded conditional on that inherited classification. The code changes the atom count filter, omits unrelated all-odd checking, and runs the magnitude envelope before modular work. It retains 112 brute-force residue/cost checks and 193 exact exhaustive magnitude controls.

| Stage | Count |
|---|---:|
| Forest-shape instances | 137 |
| Placed atom configurations | 555,963 |
| Digit ceiling | 5,751 |
| Compulsory top factors fitted jointly | 645 |
| Child digit ceiling | 322 |
| Nested valuation | 76 |
| Joint child divisibility | 11 |
| Magnitude envelope | **0** |

For each compatible compulsory top assignment, divide the target by its exact exterior multiplier and all consumed factors, and subtract their exact exponents from the available budget. The envelope compares the resulting quotient with the exact maximum in the residual independent-slot relaxation. Every remaining placement fails for every assignment. No modular call on those assignments is needed, and no modulus-conditioned exclusion is attributed to this run. This is disjoint from the six- and seven-two slices. The full budget 608 and dyadic exponent 141 both remain open.

    node replay.js | cmp - results.json
