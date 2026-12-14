# Close the +3 branch of the factor-5199 complement

Let T=(R−2)/5199=1063846660765168474360135184758151441. The exact cost C(5199)=26 leaves trial 233 at T. This pass eliminates its +3 root, leaving only the +1 and +2 roots, with larger child budgets 232 and 231. No product survives at T. **The factor 5199 is still open**, as are all 26 previously remaining R−2 products and exponent 141.

The key factor-two child of T−3 is 531923330382584237180067592379075719 at trial 228. The replay proves its budget impossible, then proves C(T−3)≥231 by its full product and additive census. That same lower bound also removes the +1 root of T−2 and the +2 root of T−1. T−2 has five surviving proper products and no sum, while T−1 has fourteen surviving proper products and its unit sum. Results contain the exact IDs and budget data.

## Replay

Use the input setup and seven certified residue tables from the [pinned factor-1733 proof](https://github.com/nazobayrak/Integer-Complexity/tree/238170bf91ec728618267092e7a99d1058966c5f/dyadic-certificates/IC-141-Rminus2-factor1733). Additionally copy its replay.py as latest.py, its ext.json as latest-ext.json, and its results.json as latest.json. The wrapper replays the inherited JSON before proceeding. It validates six new factorizations and fourteen prime witnesses, then proves all six added budget rows by the exact additive and proper-product census. No factor search or probable-prime test is required for verification.

    python replay.py verify | cmp - results.json

This is the Y/3 track, disjoint from the designated Y−1 and Y/7 obligations.
