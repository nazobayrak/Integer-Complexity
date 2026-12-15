# Close the factor-1733 additive case at exponent 141

Let Y=(R−2)/1733=3191539982295505423080405554274454323, Z=(Y−1)/2=1595769991147752711540202777137227161, X=Z−1. This packet proves **no additive root at Y at trial 236**, closing the corresponding line of the [regrouped outer frontier](https://github.com/nazobayrak/Integer-Complexity/blob/72bd256f04790ef2b5d797a95effd6553ca64f28/dyadic-certificates/IC-141-additive-only-consolidation/README.md). After the [factor-21 +4 closure](https://github.com/nazobayrak/Integer-Complexity/blob/25f270630716ab0074b2f7425cf6cf14d6591018/dyadic-certificates/IC-141-factor21-minus4-closed/README.md), this reduces the outer additive obligations **from 12 to 11**. Y itself is not asserted to have complexity greater than 236: the possible shared factor-12131 route is a separate outer obligation. No new dyadic exponent is certified; the verified endpoint stays 140.

## Regroup the 17 remaining products of X

We independently replayed [S58's exact 17-product census](https://github.com/nazobayrak/Integer-Complexity/blob/43b2d1adfa7e572f3ffcbd9632a61487ec206d8d/research-tracks/ic-s58/peer-check-Zminus1-232.py), including its 16 local budget exclusions and matching inherited row hashes. It has no additive root at X at 232. The proof depends, as that replay states, on the 37 imported exact lower bounds from the pinned factor-1733 archive; the imported proof chain is not re-proved by this new packet.

Flatten a hypothetical optimal product-rooted formula for X into its nonunit additive-rooted atoms. Its complete factorization has three prime factors above 2,197 (8,627; 18,617; and 7,689,618,456,814,257,391). They must be in one large atom: splitting two onto opposite sides would give both factors greater than the largest surviving product ID. All remaining atoms multiply to some d among the 17 surviving IDs, since regrouping all of them as one factor must be a permitted top split. Their total literal-one cost is at least C(d). Therefore the large atom must be X/d with an additive root at budget 232−C(d). This replaces the 17 multiplicative branches with 17 additive-only tests.

At seven values of d (2,10,13,26,145,290,2197), the ten exact residue tables directly give no additive root. On the other ten d values they leave precisely 11 smaller summands: +1 for each d, and also +2 for d=30. This packet verifies all 11 child exclusions with 23 new ordered rows, using complete factorizations and recursive Lucas certificates. It then rechecks that all 17 exact additive lists are empty. Thus **C(X)≥233**.

## Close the chain

- Z at trial 233 has no product roots. Its two additive possibilities X and Z−2 are excluded at 232 and 231; the Z−2 proof is also rechecked locally. Therefore C(Z)≥234.
- Y−1=2Z at trial 235 has no product root after using the bound on Z. The ten-table additive list also closes after a direct check of Y−4 at 232: Y−4 is prime, with Lucas witness 11 and complete prime factors 2, 691, 963556233170899, 2396708307587019551 of Y−5. It has no additive root at 232. Therefore **C(Y−1)≥236**.
- At Y’s trial 236 the exact table and child screen now leave no additive root. The only additional permitted imports explicitly consulted by the new replay are C(Y−2)≥235 and C(Y−3)≥234, both from the [verified factor-1733 archive](https://github.com/nazobayrak/Integer-Complexity/tree/238170bf91ec728618267092e7a99d1058966c5f/dyadic-certificates/IC-141-Rminus2-factor1733). No product-rooted claim about Y follows.

## Replay

1. Replay the pinned S58 17-product census and its quoted imports. Its seven expected data hashes match the first 233 rows of the corresponding exact mode-4 files when copied to a separate replay directory.
2. Replay the two quoted archive child bounds. Use the ten [budget-258 tables and pinned hashes](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier); the [faster mode-4 builder](https://github.com/nazobayrak/Integer-Complexity/blob/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers/README.md) regenerates the same files.
3. Run `python verify.py 64,81,125,128,169,243,256,343,625,729 | cmp - results.jsonl`. This step checks all new rows, the 17 additive lists, and the final chain, with no factor discovery or extrapolated residue bounds.

The bridge from emptiness of the 17 additive lists to C(X)≥233 is the regrouping proof above. The script does not replace the prior exact product-root census with a weaker fresh screen.
