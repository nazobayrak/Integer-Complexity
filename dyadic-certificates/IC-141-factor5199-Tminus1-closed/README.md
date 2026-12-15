# Close factor 5199 in the exponent-141 certificate

Let R=((2^141−1)/7−1)/72 and T=(R−2)/5199. At trial 232 for T−1, the pinned inherited and replayed packets left only the six unordered product IDs 2,4,5,8,10,16. They are all now excluded. There are 51 additional exact budget rows beyond the 63 in the [prior eight-root reduction](https://github.com/nazobayrak/Integer-Complexity/blob/74b920f2fc959978b0a4ff9269f904348ad8642f/dyadic-certificates/IC-141-factor5199-Tminus1-eight-roots/README.md), with complete factor and Lucas prime witness replay. The final six complement rows are recorded individually at budgets 230, 228, 227, 226, 225, 224, respectively. Smaller-factor costs are determined by exact DP.

Together with the imported bounds on additive and product roots, this proves **C(T−1)≥233**. At trial 233 for T, the +3 case is excluded by the [inherited +3 packet](https://github.com/nazobayrak/Integer-Complexity/tree/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three), the +2 case by the [T−2 closure](https://github.com/nazobayrak/Integer-Complexity/blob/3fe09c04a99287562b71cb221360d115bd19ed74/dyadic-certificates/IC-141-factor5199-Tminus2-closed/README.md), and the only remaining +1 case by the new bound. There are no inherited product roots at T under that budget. Hence **C(T)≥234**. The inherited exact C(5199)=26 makes this root cost at least 260, excluding it from trial 259 for R−2. The inherited 26-root list now has **25 unresolved product roots**. This is not a certification of exponent 141; 140 is still the highest fully verified exponent.

## Replay and dependency boundary

Save the [inherited results](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json) as `prior.json`. It supplies the fourteen tracked IDs and the inherited exclusions, including the sole additive survivor at T−1 before importing the T−2 closure. The standalone verifier uses only the new lower rows and one imported numerical additive bound; it is intentionally more permissive outside the inherited census. In particular the standalone printed list includes untracked product IDs 29,145,2197,25170184,251701840 and logs the additive candidate with smaller operand 2. None of these belongs to the inherited live list. Do not interpret a standalone candidate as a reopened root, or ignore the pinned dependencies.

Compile [bound-table.cpp](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) and generate all lookup tables at horizon 231. Both sides of each root use at most 231 leaves. Verified using:

    g++ -O3 bound-table.cpp -lgmpxx -lgmp -o bound
    for m in 125 128 169 243 343 256 729 225 512 625 648 1024 216 432 864 972 1000 875 810 992 896; do
      ./bound "$m" 231 2 >"m$m"
    done
    python replay.py verify 125,128,169,243,343,256,729,225,512,625,648,1024,216,432,864,972,1000,875,810,992,896 | cmp - results.json

The checker replays all 114 exact budget rows in sequence, including the original 63, then intersects the independent census with the original 14 tracked roots. It verifies complete positive factor lists via recursive Lucas tests and uses no exploratory factorization in verify mode. For the full outer deduction replay the two imported proof packets as well.
