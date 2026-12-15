# Factor 5199: eight of fourteen T−1 product roots excluded

Let T=(R−2)/5199=1063846660765168474360135184758151441. At trial 232 for T−1, the [inherited +3 certificate](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json) leaves one additive case and exactly fourteen product IDs. The subsequent [T−2 closure](https://github.com/nazobayrak/Integer-Complexity/blob/3fe09c04a99287562b71cb221360d115bd19ed74/dyadic-certificates/IC-141-factor5199-Tminus2-closed/README.md) rules out the remaining unit sum. We import both facts. A standalone recomputation without all inherited proof dependencies is intentionally more permissive: it retains the split with addend 2 and untracked product IDs even after the new deductions. They are not new gaps in the inherited certificate. The new result is the exact intersection with the fourteen pinned IDs.

Independent exact growth/residue and recursive factor checks certify 63 previously unimported budget rows in this replay, some overlapping prior numerical conclusions. On the inherited frontier this removes IDs **13, 20, 26, 40, 52, 80, 104, 208**. Only smaller factors **2, 4, 5, 8, 10, 16** remain at this node, with large-child capacities **230, 228, 227, 226, 225, 224** respectively. Thus factor 5199 is not yet closed in R−2, which still has 26 tracked product roots, and exponent 141 remains open. Exponent 140 remains the highest exact endpoint.

## Replay

Save the inherited results linked above as `prior.json`. Build the exact at-most-budget table generator [bound-table.cpp at da0a69f](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp). The mode-2 recurrence discards an update only when the carried-forward thresholds dominate it; it has the same specification as the unpruned full two-root recurrence. Every lookup below is in a child budget ≤231. No extrapolation or factorizer invocation is needed in verify mode.

    g++ -O3 bound-table.cpp -lgmpxx -lgmp -o bound
    for m in 125 128 169 243 343 256 729 225 512 625 648 1024 216; do
      ./bound "$m" 231 2 >"m$m"
    done
    python check.py verify 125,128,169,243,343,256,729,225,512,625,648,1024,216 | cmp - results.json

Every recorded row is verified in order. The additive-root cap follows from E(i)+E(b−i) and the exact small-cost table, and product-root lists are enumerated from complete factorizations with recursive Lucas certificates (trial division for primes ≤1000). Mode `baseline` with only the first seven tables and no new rows leaves all fourteen matched IDs; independent baseline also gives the expected untracked extra candidates. Re-prove the two pinned imports for a full dependency replay.
