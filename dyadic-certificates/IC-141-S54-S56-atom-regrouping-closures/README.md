# Close two S54/S56 descendants by regrouping their prime-power factors

This merges the returned [S54 trial-228 census](https://github.com/nazobayrak/Integer-Complexity/blob/f4d5e4961134f1a7a930cf602b1a13b00fe53c2a/research-tracks/ic-s54/Z-trial228.md) and [S56 trial-243 descendant census](https://github.com/nazobayrak/Integer-Complexity/blob/3eae959cdaec790ce3f6726d3e78213f3c17fa7a/research-tracks/ic-s56/a3-descendant-replay.py) with the exact cut-and-regroup method that [closed the factor-21 +4 case](https://github.com/nazobayrak/Integer-Complexity/blob/25f270630716ab0074b2f7425cf6cf14d6591018/dyadic-certificates/IC-141-factor21-minus4-closed/README.md). The new local proof uses no imported numerical complexity exclusions.

## Generic grouping rule

Suppose the target N has no additive root under budget B and the only possible proper product IDs after ordering are powers of a single prime p from a list S. Suppose the known factorization contains two primes greater than max S, and every prime other than p exceeds max S. Flatten the top product into additive-rooted nonunit atoms. Any complementary grouping of atom parts is a permitted top split. Therefore all primes greater than max S are in one atom: otherwise one atom with such a prime on each of two sides would give a smaller factor greater than max S, impossible. All other top atoms multiply to d in S, and their total cost is at least C(d). The single large atom must then have an additive root at budget at most B−C(d). Ruling out those additive roots for every d in S closes the target; no search in the large atoms' product branches is necessary.

## Exact application

| Track | Target N | Trial | Surviving product IDs before regrouping | Additive roots in large atoms |
|---|---:|---:|---|---|
| S54 | 538605393837580182899828885534874801 | 228 | 3,9 | None at 225,222 respectively |
| S56 | 158026822551946025662809795015932266904 | 243 | 2,4,8 | None at 241,239,237 respectively |

For S54 the certified factorization is 3²·353·169532701868926717941400341685513. For S56 it is 2³·74854050596333515687·263891568480608149. The replay verifies the full prime evidence and every top root under the ten exact tables, then recomputes all five additive-only tests. In particular the S54 blocker has complexity at least 229, and the S56 A:3 descendant has complexity at least 244.

**Consequences along the pinned chains.** The [S54 factor-1467 complement](https://github.com/nazobayrak/Integer-Complexity/blob/87afe709de0770776da2c2091f397204a3a70151/research-tracks/ic-s54/factor1467-trial229.md) previously had only that unit-sum blocker. This closes the factor-1467 ID inside X−3 relative to that earlier census. The S56 factor-5 complement loses its A:3 at trial 246; A:1, A:2 and its surviving products are still outside this proof. X−3, X−2, and their top-level k=141 lines are not closed. The outer case count stays 12 and the fully certified dyadic endpoint stays 140.

## Replay

Reuse the ten exact budget-258 tables and hashes from the [factor-3 and factor-21 child packet](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier). They regenerate identically with [builder mode 4](https://github.com/nazobayrak/Integer-Complexity/blob/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers/README.md).

    for s in 54 56; do python verify.py 64,81,125,128,169,243,256,343,625,729 "$s"; done | cmp - results.jsonl

No discovery factorization, heuristic bound, or probable-prime certificate is used.
