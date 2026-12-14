# Exponent 141: the factor-7 complement of R−2

Let R=((2^141−1)/7−1)/72 and X=(R−2)/7=790134112759730128314048975079661334537. The factor-7 root at budget 259 needs C(X)≥254 because C(7)=6. This pass proves **C(X)≥250** (budget 249 and smaller excluded), but X at 253 still has **three additive and seven product roots**, versus four and eleven with the pinned prior screen. It closes four independent R−2 product roots via shared descendant bounds, taking that census from **31 to 27**. The outer factor-7 root remains, R−2 is not closed, and this does not prove exponent 141.

## Matched verification

[The preceding R−2/R replay](https://github.com/nazobayrak/Integer-Complexity/tree/238ee3a59caabdd855759bd5d5f5c98279219ea6/dyadic-certificates/IC-141-Rminus2-and-R-product-frontiers) is run first and its exact JSON is matched before adding new rows. It verifies the inherited neighboring certificates, the complete factorization of R−2, and the shared subproducts. X inherits the five factors after division by 7. The independent exact maximal-value recurrence gives smaller additive cap 18; the full factor product gives 15 unordered proper-product IDs at X. At trial 253, the existing imported/digit/residue screens reduce those to four additive and eleven product roots. New mod 256 and 729 envelopes project exactly to the prior mod 128 and 243 tables, respectively, and are verified through 259 (unpruned prefix 25). They do not themselves remove any of the 15 surviving local root IDs.

The added [dependency certificate](ext.json) contains 145 factorizations, 58 extra recursive Lucas certificates, and **151 exact budget exclusions**, in dependency order. Every factor list is verified for full multiplicity and primality before enumerating unordered pairs. For each listed exclusion the checker validates every sum with smaller operand within the exact growth cap and every proper product using certified child lower bounds. Known exact small DP costs are not treated as new obligations. Discovery software, probable-prime tests, and preliminary factor outputs are not used in verify mode. The same replay recomputes both matched frontiers with exact numeric IDs.

Four R−2 product IDs are now gone: **341401**, **1024203**, **8083595790909483253**, **24250787372728449759**. Those four also disappear as smaller-operand IDs at X. The only newly removed additive ID at X is 4. Surviving additive IDs are 1,2,3; the corresponding complement budgets are 252,251,250. X−2 at 251 has just 1+(X−3) and the product root with factor 5; X−3 at 250 has no additive root and ten proper-product roots. Thus obtaining C(X−3)≥251 would settle the shared +3 obligation and simplify the neighboring +1 paths, without by itself closing X.

## Replay

From the above pinned predecessor copy replay.py as base.py, its delta.json as delta.json, and its results.json as baseline.json. Copy the [exact S46 factor witness](https://github.com/nazobayrak/Integer-Complexity/blob/1d6c185242c0732e4166024137cc5b71b78ba895/research-tracks/ic-s46/frontier.json) byte-for-byte as s46.json (its last byte is a closing brace, with no terminal newline). Copy the same [pinned GMP generator](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) as bound.cpp. Then:

    g++ -O3 -std=c++17 bound.cpp -lgmpxx -lgmp -o bound
    for m in 125 128 169 243 343 256 729; do
      ./bound "$m" 259 2 > "m$m"
      ./bound "$m" 25 0 > "w$m"
    done
    python replay.py verify | cmp - results.json

All upper-bound trials use the source tables only within the verified horizon. This is a proof of the recorded exclusions, not a new endpoint or solver speed claim.
