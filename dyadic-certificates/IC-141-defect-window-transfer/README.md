# Transfer check: strict defect windows on the exponent-141 product frontier

The exact 3.279-defect inverse removes **one** additional capacity allocation on the direct R product frontier. It proves C(23456245263019)≥88 by rejecting trial 87. That product root still has higher-capacity allocations. No R−2 or Y allocation is excluded, and none of the 59 checked product roots closes. This is a measured applicability result, not a dyadic endpoint.

| Scope | Root trial | Product roots | Matched allocations before → after | 12δ(2) / 2.28 / 3.279 applicable allocations |
|---|---:|---:|---:|---:|
| R | 261 | 31 | 112 → 111 | 0 / 0 / 3 |
| R−2 | 259 | 26 | 48 → 48 | 4 / 7 / 16 |
| Y=(R−2)/1733 | 236 | 2 | 3 → 3 | 3 / 3 / 3 |

The same three strict windows are evaluated on the original paired child capacities. A pair is excluded iff either child fails a certified in-window trial. The narrower windows exclude none; the new exclusion is on the smaller factor, with no left/right overlap. For a root a·b, a recorded capacity pair [capB,capA] allows a's budget k from B−capB to capA, with b's budget B−k. The complete inherited lists already reflect exact small costs, the digit bound, residue envelopes through their recorded horizon 259, and earlier exact descendant exclusions. This transfer adds no residue row and does not extrapolate the strict defect ceilings. Ordering these more expensive inverses before the existing general pruning is not advised on this cohort; only 22 of 163 paired allocations are even inside the broadest window for at least one child.

Use the [R proof's results](https://github.com/nazobayrak/Integer-Complexity/blob/238ee3a59caabdd855759bd5d5f5c98279219ea6/dyadic-certificates/IC-141-Rminus2-and-R-product-frontiers/results.json) as r-products.json, and the [later R−2 and Y proof results](https://github.com/nazobayrak/Integer-Complexity/blob/238170bf91ec728618267092e7a99d1058966c5f/dyadic-certificates/IC-141-Rminus2-factor1733/results.json) as rminus2-products.json; those pinned replays certify the complete prime lists and starting frontiers. Use [the 2.28 source](https://github.com/nazobayrak/Integer-Complexity/blob/371a6c8878b5b69620cd7a8aeb6ed2bfe72c813c/dyadic-certificates/IC-141-Rminus1-defect-228/replay.cjs) as defect228.cjs and [the 3.279 source](https://github.com/nazobayrak/Integer-Complexity/blob/51c3ecbc01110344f308fc9a4eacb586e717580f/dyadic-certificates/IC-141-Rminus1-defect-3279/replay.cjs) as defect3279.cjs. In Node 24 the importer reads exact source lexemes for unsafe integer IDs. All interval identities and excluded allocations are preserved.

    node replay.cjs | cmp - results.json

By contrast, the 3.279 test gave 9,973 marginal allocations on the deliberately broad R−1 matrix. Do not extrapolate that rate to the already-screened direct product frontiers or treat an allocation as a complete product root.
