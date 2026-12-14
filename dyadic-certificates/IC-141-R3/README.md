# Exponent 141: R−3 one leaf from closure

Integer Complexity Verification, 2026-12-14 UTC. With Q=(2^141−1)/7 and R=(Q−1)/72, let X=R−3 and H=X/2. **The exact replay proves C(X)≥258 and excludes every budget-258 additive root of X. It does not prove C(X)≥259.** The outer split 3+X still needs one more leaf to exceed budget 261. Exponent 141 remains open.

## Coverage and remaining budget-258 products

The full factorization is X=2·11·P with P=251406308605368677190833764798074060989 certified prime. Thus the three proper unordered products are exactly the following; the entries are verified lower bounds, not expressions.

| Factor | Complement | Factor lower bound | Complement lower bound |
|---:|---:|---:|---:|
| 2 | H=2765469394659055449099171412778814670879 | 2 | 256 |
| 11 | 2P=502812617210737354381667529596148121978 | 8 | 250 |
| 22 | P | 10 | 248 |

The bounds make every sum of factor complexities at least 258. At H itself the only surviving budget-256 roots are 1+(H−1) and 11·P. This updates the [S25 residue-only screen](https://github.com/nazobayrak/Integer-Complexity/blob/4f2a3c155831a2d82692ee742127ce87b639afbc/sources/repo-organization/ic-s25-half-r3-residue-replay-2026-12-14.md), where additive candidates 1,2,3,4,6 survived. The budget and complete factor list of H are checked, not inferred from a modular positive screen.

The independently generated extra modulus 343 at 256 leaves does not exclude H: target residue 262 has cumulative maximum 32123785592717847334028751018187303345284. This optional check was done by changing only T to 256 in screen.cpp and is not used in the proof.

## Horizons and replay

Start from the [pinned R−4 chain](https://github.com/nazobayrak/Integer-Complexity/blob/383f4ee503eeafe6ef9ccc175ad6fae0de12ecd5/dyadic-certificates/IC-141-R4/README.md). Name its current checker replay4.js and keep X-certificate.json. Keep all four original 255-leaf tables and their hashes. The new checker independently verifies E[257]=2·3^85 for the candidate cap, which is 12 at X and H. At X, additive children with budgets above 255 could only have partner cost 1 or 2; the inherited exact R−4 and R−5 closures exclude these. A proper product child can use 256 leaves only for complementary factor 2, namely H. This delta does not claim exclusion at budget 256 for H. All 229 certified descendants use budgets ≤255; their checks plus H's root check need no extrapolation. (The optional modulus-343 negative result is separate.)

Add [replay.js](replay.js) and [R3-certificate.json](R3-certificate.json) to the same working directory and run `node replay.js 125 169`. The exact delta checks 282 new recursive Lucas prime certificates, 229 rows, 555 additive cap entries and 23,553 unordered proper factor pairs. Last output: low3=258, outer3=261, three unresolved products at X and two unresolved roots at H as above. R−10/11/12 and R−14+ bounds imported by earlier stages remain imported.

SHA-256:
- replay.js `1dad7a08a358b4662051bd09371648bbf7b3646844184449297b818a8e2a0e04`
- R3-certificate.json `e762d258a7d223a7f5dfd3da9add41166b6aca3bee4689a0234cf3f48c5eabd4`

Discovery stopped at two unresolved factorization subqueries: 98766764094966266039256121884957666815 at budget 242, and 1904593247010368766597225490894500461 at budget 230. They are discovery leads, not yet complete classifications of descendants. Prioritize P at budget 248 because that bound is shared by all three remaining products, then H−1 budget 255. Drive register and migration ledger checked against this new packet; no Drive changes.
