# IC-141-R14: a self-contained descendant certificate

**Status:** proved by exact arithmetic and replayed here. **Date:** 2026-12-13, 16:30 Central.

## Claim

Let C(n) be the least number of literal ones in a read-once expression for n using addition and multiplication. Put Q = (2^141 − 1)/7 and R = (Q − 1)/72 = 5530938789318110898198342825557629341761. Set N = R − 14 and B = N/3.

**C(B) ≥ 250 and C(R − 14) ≥ 253.** Neither bound is claimed as equality. These are finite lower bounds, not a result about the whole exponent.

## Replay without reading a chat

Download [IC-141-R14-replay-2026-12-13.js](https://drive.google.com/file/d/1-D6sYJzn6TunRGppi4B_wXDaloJsrqHG/view?usp=drivesdk). The only dependency is Node.js; no package installation, other project files, or inherited integer-complexity catalogue is needed.

```sh
node IC-141-R14-replay-2026-12-13.js
```

Expected final line: `Verified C((R-14)/3) >= 250 and C(R-14) >= 253.`

SHA-256 of the replay file: `5e3f6a6115beb501370cf82e2f6d2fc7d5c0d21cb478106ef43df1748a3fc9cc`. A matching hash checks file identity, not the mathematical argument.

## Why the replay proves the claim

1. **Exact residue envelopes.** For a modulus m, M(t,r) stores the largest positive output attainable with at most t ones and residue r, or 0 if the class is empty. Carry the previous row forward. For each positive split of t, combine the two child maxima by addition and multiplication, keeping their respective result residues. This retains the exact maximum: a gate's residue is determined by the two child residues, and both operations increase with each positive operand. Conversely each stored maximum is attainable by the child witnesses. Example: with at most three ones, the only positive values are 1, 2, and 3; the residue-4 class modulo 5 is empty. The replay uses the same argument up to budget 252.
2. **Additive roots.** If n=a+b with a≤b and a given i leaves, the maximum E(t−i) must satisfy 2E(t−i)≥n. Hence a≤E(i), giving a finite cap. Compute small C(a) by exact sum-and-divisor DP. Every remaining split is excluded if some stored M(t−C(a),b mod m) is smaller than b. For B at 249, growth and exact small costs leave only a=1; the modulus-11 envelope already excludes B−1 at 248. The replay also excludes the additive root of N at 252.
3. **Product roots.** The factorization is N=3²·11·13·4297543736843909011809124184582462581. The script checks this exactly and verifies the 29 prime nodes of the certificate tree, including base 2. For each p, the witness lists a complete verified factorization of p−1 and, for each listed prime q, a base u with u^(p−1)=1 mod p and gcd(u^((p−1)/q)−1,p)=1. Pocklington proves p prime. Proposed factors were obtained separately; the replay trusts only these checks. It enumerates all seven proper unordered factor pairs of B and eleven of N. Exact small costs and residue bounds make all B pairs cost at least 250. Only 3·B can survive the initial product check for N at 252; substituting the unrestricted B bound closes it because C(3)=3.

A separately written GMP implementation also returned no additive split and a minimum lower-bound sum of 250 on B's product side. The portable JavaScript replay independently checks both B and N from raw arithmetic data.

## What changes at exponent 141

The bound excludes the 1+(R−14) additive split for R−13 at budget 253 and the 2+(R−14) split for R−12 at budget 254. It does **not** exclude the split 14+(R−14) of R at budget 261; that needs C(R−14)≥254. A broader exploratory residue pass on R−13 left its 2- and 4-factor product cases open. This packet's verifier does not certify that broader exploratory screen.

Exponent 141 remains open. The [previous descendant packet](../dyadic-certificates/integer-complexity-verification-certified-descendant-r-minus-18.md) records the earlier R−18 exclusion and the separate product-root bound for R−12. The [v30 report](https://drive.google.com/open?id=1GJ9cJo-PUTdx7kKefQa4p7uApFfxUv6_) records stronger parent-side bounds; it is context, not a dependency of this replay.
