# Independent verification: mod-3 inverse formula, and the three-factor barrier

2026-12-14 UTC. The existing report of exact equality through dyadic exponent 140 and the split-14 certificate at 141 are unrelated to this result; this is a check of the new inverse-formula packet, not a frontier extension.

[IC-09C's symbolic result](../../../research-tracks/ic-09c/symbolic-envelope-IC-20B.md) proves the mod-3 residue-1 maximum at 3K+1 leaves is 3^K+1 for K≥6. The 16-leaf value 256 is a genuine counterexample to using the same formula at K=5. The proof combines uniform classical growth and two independent nonzero-residue factors at a product root, with at least one child of 17 leaves when needed. I checked its finite bases separately, reviewed the two sum estimates (the endpoint split and the convexity bound), and independently tested all 1,521 unordered exponent pairs a,b≥2 with a+b≤80 using BigInt. The six original certificate maxima are reproduced exactly. The symbolic proof, rather than this finite sweep, establishes optimality for all pairs in that family.

## Exact obstruction to this modulus for triples

For a,b,c≥2, K=a+b+c and N=(1+3^a)(1+3^b)(1+3^c), the displayed construction uses 3K+3 leaves and N≡1 mod 3. Unless a=b=c=2, one exponent is at least 3, so N/3^K ≤ (10/9)^2(28/27)=2800/2187 < 4/3. Yet 4(3^(K−1)+1) is residue 1 and fits the competing budget 3K+2: four ones for 4, and 3(K−1)+1 ones for the other factor. This competitor exceeds N, so the residue-1 maximum is too high to certify its cost by modulus 3. In the remaining case N=1000 and K=6, the residue-1 competitor 4^5=1024 uses twenty leaves, again 3K+2. This obstructs the *screen* for every triple here, not the optimality of the displayed construction.

In an independent finite test of all 35 unordered triples of exponents 2..6, modulus 27 certified 15 cases, 54 certified 26, and 81 certified 24. “Certified” means the exact target residue envelope at the one-leaf-lower budget was strictly below N. None of those finite counts says anything about remaining triples. See [replay.js](replay.js). Run Node.js without third-party dependencies. No Drive changes: existing Drive research material was compared in scope; this verification is new rather than a duplicate migration packet.

Next: find a structural modulus-54 bound that applies uniformly when all three exponents are sufficiently large, or exhibit a competing number of the target residue that rules out that approach.
