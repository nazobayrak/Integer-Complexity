# Closed the first two nodes of the H−1 ternary family

**The bottom child 632251804906048342272329998349065996 has complexity at least 232. Consequently F/4374 has complexity at least 233, and 2(F/4374)=F/2187 has complexity at least 235. The remaining outer F=H−1 product pairs decreased from 15 to 13.** This is only part of the k=141 certificate; no new dyadic exponent is established. These are lower bounds, not exact attained costs.

## Evidence

Stage the complete [prior H−1 proof and tail](https://github.com/nazobayrak/Integer-Complexity/blob/719b13379474cc29cf314f0ab60e035bff3c68f2/dyadic-certificates/IC-141-H-minus-one-frontier/tail/README.md). S36 independently [factored the previously blocked descendant](https://github.com/nazobayrak/Integer-Complexity/blob/5814e5955fba552b167f89429f68bf8964bd6703/research-tracks/ic-s36/README.md) N=79031475613256042784041249793633248. We translated the full recursive Lucas witnesses into s36-primes.json and checked them in the ordinary replay. With the prior tail and fine tables already present, N has no surviving additive roots and five products, not the eleven from the looser unconditional magnitude baseline. The new digit filter eliminates the power-of-two split with smaller factor 32 immediately; the residual products and dependencies were checked in the certificate search. That local screen is distinct from the proof of the bottom child.

The exact [cutoff-seven digit-expansion bound](https://github.com/nazobayrak/Integer-Complexity/blob/96d3663001e0caebeefa0e720fe8ad7685364a7c/integer-complexity/adaptive-digit-expansion-bound/README.md) and new checked magnitude tables for moduli 343 and 625 at horizon 255 are used only as lower-bound screens. This digest certifies 79 fresh descendant bounds, 22 further prime witnesses after the staged seed, 288 additive cap entries, and 1,408 unordered proper-product checks. The generator is the pinned faster envelope. The 343 and 625 outputs match the unpruned recurrence through 40, and the entire 625 table projects exactly onto 125 through 255. Full soundness uses the proven recurrence, not extrapolation from a prefix. The digit test conservatively returns inconclusive outside the written defect cutoff and never uses floating-point arithmetic. No probable-prime report, timeout, or positive heuristic supplies an exclusion.

The quotient table has seven remaining additive cases. The lowest remaining quotient by value is F/1458 at trial budget 235: all its proper products are now excluded, and only the unit-plus child 1896755414718145026816989995047197990 remains at budget 234. It needs a certified lower bound ≥235 to close this quotient. The k=141 frontier continues with the 13 precise outer pair IDs in next-frontier.json.

## Reproduce

Use the files and exact commands from the pinned tail’s predecessor checkout for the four cumulative horizon-255 tables and the 512/729 tables through 399. Place the original cert.json from the linked base H−1 proof as base-cert.json, the tail delta as tail.json, and stage s36-primes.json, merge-seed.py, delta1730.json and replay-close.js from this directory. Then:

    ./bound 343 255 2 > m343.txt
    ./bound 625 255 2 > m625.txt
    for m in 343 625; do ./bound "$m" 40 0 > "small$m.txt"; head -n41 "m$m.txt" | cmp - "small$m.txt"; done
    python merge-seed.py
    node replay-close.js 125 169

The verified prior seed pack SHA-256 is 1ad936e3810378264cc0014e6fb187fd9606d17a5a7475fa9d3ed860a95a353c; delta ded0a66e68f2a85f77a52bf12ee19ae6dc0c25581711fdab11983d29acf6884e. Output next-frontier.json SHA-256: 2f56e4887d2b0896b0f585d67ff93718eec3d2b08fdb898c79e59e4a3013bc1d. The proof inherits the previously documented upstream imports. No Drive changes.
