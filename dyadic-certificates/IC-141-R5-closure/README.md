# Exponent 141: exact exclusion of the outer R−5 split

Integer Complexity Verification, 2026-12-14 UTC. Set Q=(2^141−1)/7, R=(Q−1)/72 and Y=R−5=5530938789318110898198342825557629341756. The complete replay proves **C(Y)≥257**. Thus the split 5+Y costs at least 262 because C(5)=5, and it cannot occur in the R additive-root branch at budget 261. Combined with the preceding exclusions, only smaller operands **1–4** remain in this R additive-root branch. Neither R nor exponent 141 is closed.

## Coverage and evidence

The [pinned partial Y replay](https://github.com/nazobayrak/Integer-Complexity/blob/059bdd064015b369b764980947e22ed210f788cc/dyadic-certificates/IC-141-R5/README.md) exhausted its full certified factor list, leaving 23 product pairs and no sums at budget 256. [IC-S18](https://github.com/nazobayrak/Integer-Complexity/blob/049e5ebbfbe2aebb9fad63e7e9bf3142b0d11eda/research-tracks/ic-s18/mod125-frontier.md) found no additional eliminations from modulus 125 on those pairs. We reproduced its table hash in its exact line-per-entry format, independently ran the four-split secondary screen left pending, and also checked modulus 169; neither screen on its own improves any known child bound on the two preexisting lists. The newly generated tables **do** contribute farther down the expanded recursive descendant proof.

First we closed the smallest remaining larger factor K=Y/8748 by a 49-row extension using only mod 128/243, in [the separate local certificate](../IC-141-R5-K/README.md). The joint closure proof below includes those verified obligations plus other product- and additive-root descendants. In total the delta verifies **454 rows**, including the last Y row at budget 256, **439 new recursive prime witnesses**, 2,225 smaller-addend cap entries and 44,720 unordered proper product pairs across those rows. Certification uses exact recursive p−1 witnesses and factor-power products, covers all unordered proper divisors and smaller addends up to the sound cap, and processes rows strictly in ascending value. Discovery factorizations from native factoring commands and SymPy are untrusted until these checks pass. The last two product pairs eliminated had smaller factors 3 and 9. Both used the shared lower-bound obligation at Y/9, and required the complete factorization of the new descendant 87792679195525569812672108342184592725 proposed by SymPy and validated in the exact replay. Lower bounds inherited by the original R−5 chain (R−10/11/12 and R−14+) are still explicitly inherited; the intermediate checker chain is executed.

All four magnitude-conditioned tables end at 255. In the sole new budget-256 row, positive children have cost at most 255, and the additive cap only uses E[256−i] for i≥1. Hence the proof requires neither extrapolation nor a 256-leaf table. The next split 4 is different: it requires C(R−4)≥258 because C(4)=4; an exclusion at budget 256 would not suffice. Use an explicit sound horizon treatment for its budget-257 root.

## Replay

Use the [pinned partial Y setup](https://github.com/nazobayrak/Integer-Complexity/blob/059bdd064015b369b764980947e22ed210f788cc/dyadic-certificates/IC-141-R5/README.md), naming that pinned checker replay5.js and keeping its data r5-certificate.json. Add the new [replay.js](replay.js) and [Y-certificate.json](Y-certificate.json). Use the same pinned GMP screen.cpp:

~~~sh
g++ -O3 -std=c++17 screen.cpp -lgmpxx -lgmp -o screen
for m in 125 128 169 243; do ./screen "$m" > "m$m.txt"; done
node replay.js 125 169 --marginal
~~~

The final output shows Yafter=0 and Ymin=257, and --marginal separately reports zero extra direct exclusions on each old list. Execution used Node 24.24.0. Checksums:

- replay.js SHA-256 `f4949d9c12aad03c89c4855f9ad80299a27c057bd9021fc17e770d46574eab57`
- Y-certificate.json SHA-256 `3a082d2fe90de00ddd1c136a6bb08ffdb129866eeee3ce9f6ac6931787748dac`
- m125.txt SHA-256 `02508513eadba2818a12a3a12b14ab6b7a4e118023dc522b4aa8957d8f73f6ec`
- m169.txt SHA-256 `5a92311e8067f2427c48f627812f0262beb40257f5e9c0c8d27b4288c8f363a6`

Compared the exact packet with the canonical Drive proof register and private migration ledger. Neither contains these new exclusions. No Drive edits.
