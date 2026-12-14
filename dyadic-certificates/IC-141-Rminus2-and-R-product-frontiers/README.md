# Exponent 141: shorter R−2 and R−1 additive frontiers

Let Q=(2^141−1)/7 and R=(Q−1)/72. This pass rules out **every additive root of R−2 at trial 259**. At **R−1 at trial 260**, **only the unit-addition root 1+(R−2) remains among sums**. It would be excluded by C(R−2)≥260, which is not yet proved. R−2 still has 31 proper product roots. The previously separate 14,335 proper-product roots of R−1 remain outside this replay. No closure of R or exponent 141.

The pass also certifies the complete squarefree factorization of R: 47·139·178481·2796203·168749965921·10052678938039. This gives 31 unordered proper product roots at R budget 261; all remain after this screen. The checker validates the product, all recursive prime witnesses, and every exact pair. The main-R additive branch is not recomputed here.

## Matched scope and inputs

* [Pinned S46 factorization](https://github.com/nazobayrak/Integer-Complexity/blob/1d6c185242c0732e4166024137cc5b71b78ba895/research-tracks/ic-s46/frontier.json). Both root types, with exact small-addend caps 18 (R−2) and 27 (R−1), using certified exact small costs. At R−2 raw/growth/imported/full additive counts are **18/17/5/0**; at R−1 they are **27/23/11/1**. Growth stage differs from S46/S48 only where named neighbor certificates are introduced; the checker declares its imports explicitly.
* Import established neighboring lower bounds for R−3 through R−14 from the repository snapshot 97387ed89e3f0c286127c53a9a9c424e2dbd52f3. See its paths `IC-141-R3-closed`, `IC-141-R4`, `IC-141-R5-closure`, `IC-141-R6`, `IC-141-R7`, `IC-141-R8`, `IC-141-R9-plus`, `IC-141-R10`, `IC-141-R11`, and `IC-141-R13-R12` under dyadic-certificates. These are imported statements, not an assertion that their whole ancestor chains are re-executed here. In particular the published repository bound C(R−10)≥255 removes R−1's last non-unit contender, ID 9 with complement trial 254.
* Five new exact magnitude-by-residue tables (mod 125, 128, 169, 243, 343) through **259**, checked against unpruned rows through 25, the full unconstrained maximum recurrence, all representative residues and row monotonicity. For a value above the cumulative max in its residue through row 259, the returned lower bound 260 is enough to record but not enough to infer absence at trial 260. R−1's unit child uses 259; R's product children use ≤259. The [digit bounds](https://github.com/nazobayrak/Integer-Complexity/blob/61085e81f111cb7c2dd47034236f7f0437948c9f/integer-complexity/near-ternary-power-windows/README.md) are independent lower bounds.
* Exact small C through 50,000: an incumbent u is the best of 1+(n−1) and all proper products. Any improving sum costs at most u−1 and its smaller **value** is bounded by the largest E(i) over supported cost splits with i≤(u−1)/2; using the smaller cost budget bounds at least one operand, hence bounds the smaller value. Check all such smaller values. This preserves exactness without the full quadratic addition loop.
* Ascending certified subproduct sweep accepts 50 negative budget rows below R−2 (143 additive cap entries, 244 product pairs) and 52 below R (138 additive cap entries, 236 product pairs). Each split uses only earlier child bounds; a surviving root ends the upward sweep for that child. These 102 new bound rows narrow capacity intervals but do not remove any entire product ID. Results retain the exact frontiers, with each product recorded as [smaller factor, maximum larger-factor budget, maximum smaller-factor budget]. These are necessary budget bounds, not formulas.
* Next direct obstruction in the R−2 proof: factor 3 requires proving C(1843646263106036966066114275185876447253)≥257; the scope includes the full list of 31 surviving pairs, not just that one. No extrapolation or timing claim.

## Replay

Put the pinned S46 JSON in this directory as s46.json. Save the [pinned GMP table generator](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) as bound.cpp and use this directory's delta.json (verified R factor proposals).

    g++ -O3 -std=c++17 bound.cpp -lgmpxx -lgmp -o bound
    for m in 125 128 169 243 343; do
      ./bound "$m" 259 2 > "m$m"
      ./bound "$m" 25 0 > "w$m"
    done
    python replay.py | cmp - results.json
