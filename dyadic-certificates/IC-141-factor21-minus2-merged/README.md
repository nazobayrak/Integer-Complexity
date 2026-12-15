# Factor 21: the +2 and +3 cases share one exact obligation

For W=(R−2)/21, the [consolidated dyadic frontier](https://github.com/nazobayrak/Integer-Complexity/blob/72bd256f04790ef2b5d797a95effd6553ca64f28/dyadic-certificates/IC-141-additive-only-consolidation/README.md) tests W−2 at 248 and W−3 at 247. The [earlier +4 closure](https://github.com/nazobayrak/Integer-Complexity/blob/25f270630716ab0074b2f7425cf6cf14d6591018/dyadic-certificates/IC-141-factor21-minus4-closed/README.md) establishes C(W−4)≥247. We now verify the exact equivalence
```
C(W−2) ≤ 248   iff   C(W−3) ≤ 247.
```
Thus one exact descendant proof now settles **both** outer cases. Neither is closed yet; there are 11 open outer additive IDs, not ten closures or a certified exponent.

The complete factorization of W−2=263378037586576709438016325026553778177 is
```
217235731249149229 · 1212406615026450395813.
```
Both factors have recursive Lucas witnesses in w2cert.json. The exact ten tables give additive smaller IDs 1,2 and one possible product ID (the smaller prime) with the sole available allocation 112+136=248. The larger prime has no product split, and has **no additive root at trial 136**, so the product is impossible. Additive ID 2 is impossible by C(W−4)≥247. The only remaining root is 1+(W−3), and a valid expression for W−3 at trial 247 can be lifted by a single one. This is an exact test, not an assumption that an unresolved screened split is attainable.

## Replay

Use the [pinned ten budget-258 residue tables and checksums](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier) and first replay the +4 closure linked above. The [faster exact builder](https://github.com/nazobayrak/Integer-Complexity/blob/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers/README.md) produces the same table files.

    python verify.py 64,81,125,128,169,243,256,343,625,729 | cmp - results.jsonl

This replay checks every additive and product candidate in these local trials and verifies that the two IDs truly share the exact same numeric target at the same budget. The fully certified endpoint remains 140.
