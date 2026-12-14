# Exponent 141: R−3 reduced to one product and one nested split

Integer Complexity Verification, 2026-12-14 UTC.

Using the [pinned R−3 proof](https://github.com/nazobayrak/Integer-Complexity/blob/0259ad20822ad546ea8837f61fb9d1363f8acb31/dyadic-certificates/IC-141-R3/README.md), write X=R−3=22P, H=X/2, P=251406308605368677190833764798074060989. The new replay proves **C(P)≥249** and **C(2P)≥251**. At X budget 258, the 22·P and 11·(2P) products are excluded, leaving only 2·H. At H budget 256 its product 11·P is excluded, leaving only 1+(H−1). To eliminate that sum it suffices to prove **C(H−1)≥256**. The bound remains 255 for that child. Exponent 141 remains open; this concerns the outer split 3+(R−3) only.

## Exact replay

Follow the pinned R−3 instructions, naming that script `replay3.js` and preserving its exact inputs and all four verified table hashes. In that working directory put [replay-plus.js](replay-plus.js) and [R3-plus.json](R3-plus.json). Run `node replay-plus.js 125 169`. This reruns the whole linked executable chain, with the same previously documented imported R−10/11/12 and R−14+ bounds. It recertifies 12 provided prime witnesses (10 new), 20 negative-budget rows in increasing value with all 57 additive cap checks and 551 proper factor-pair checks, and checks both root types at 2P at budget 250. It verifies the final scope at X and H. No residue table is extrapolated past 255; at those larger roots, cases with a 256-leaf child are handled by the same pinned dependency chain and explicit H obligation. Used Node 24.24.0 and g++ 14 with GMP.

For IC S28's N=1904593247010368766597225490894500461, the inherited tables and bounds, before new rows, gave C(N/13)≥224 and C(N−1)≥231. The new replay verifies C(N)≥231 with full factorization and cap 1. The hard budget-242 atom from the preceding discovery need not be closed to certify P with this search ordering. No discovery timeout or provisional factor is trusted by the replay.

At H−1=2765469394659055449099171412778814670878=(R−5)/2, the pinned factor list is exactly 2·3^7·199·28447·55373·2016984102829313540027113. At budget 255 no additive root survives; 114 product pairs survive the pinned one-pass screen plus these 20 small rows. Those 114 are not viable expressions, only exact remaining tests with this lower-bound set. A separate exploratory recursive search generated additional unverified descendant rows; they are deliberately not used here. Next: certify the smallest shared complements rather than repeating the 256-leaf H residue tests.

SHA-256: replay-plus.js `7c8e308742344ebef0d84a0a4a99ed04af3f789fe42ce841994af5b9250c1fee`; R3-plus.json `38b2f9598c37ffa2c0133c7bee00c530ffb27034223741615883434e27212010`. Drive proof register and migration ledger checked; no Drive edits.
