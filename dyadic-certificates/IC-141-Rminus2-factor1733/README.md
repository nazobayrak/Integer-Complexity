# Exponent 141: the factor-1733 complement of R−2

Put Y=(R−2)/1733=3191539982295505423080405554274454323. Exact small DP gives C(1733)=23, so the complement needs C(Y)≥237. We certify **C(Y)≥235** and reduce trial 236 from three sums and three products to one sum and two products. The same descendant bounds also close R−2 product ID **36393**, taking the parent count from 27 to 26. The factor-1733 root and exponent 141 remain open.

The remaining roots of Y are the sum with smaller operand 1 and the products with smaller operands 3 and 7, with complement trials 235, 233 and 230 respectively. At trial 235, Y−1 has no surviving sum and only product root 2. Its verified prime factors are 2, 593, 41570057, 84426162761, and 766757318236601. The resulting child is 1595769991147752711540202777137227161 at trial 233. Exact lists are in results.json.

## Replay

Regenerate the inputs and all seven residue tables through 259 (unpruned prefix through 25) as in the [pinned factor-7 proof](https://github.com/nazobayrak/Integer-Complexity/tree/fb687c6d1e68c283bb526a2f7ea1e1f0219c8691/dyadic-certificates/IC-141-Rminus2-factor7). Also copy that proof's replay.py as previous.py, ext.json as prev-ext.json, and results.json as previous.json. This wrapper runs and matches the previous proof before using its bounds. It checks 58 new factorizations and 37 recursive prime witnesses, then verifies 64 ordered budget exclusions by exact additive caps and complete proper-product censuses. Discovery is not required for verification.

    python replay.py verify | cmp - results.json

No work on S54 or S56 targets is claimed, and no new dyadic endpoint or speed claim is made.
