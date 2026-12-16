# Original-source provenance

Legacy source-ID mappings: [contextual/pruning transfer](https://github.com/nazobayrak/Integer-Complexity/blob/184dba9e94b5db015400ccff753cdf4c58f8b0c3/sources/drive-migration-audit-2026-12-13-contextual-batch.md) and [hidden valuation/order-defect duplicate transfer](https://github.com/nazobayrak/Integer-Complexity/blob/184dba9e94b5db015400ccff753cdf4c58f8b0c3/sources/drive-migration/exact-duplicate-audit-hidden-valuation-order-defect-2026-12-13.md).

Original source identities and replay evidence are retained where needed. Routine ledgers: [historical reconciliation records](https://github.com/nazobayrak/Integer-Complexity/tree/c17ef15a0a4c7178a58b8c1cefa1b31c006488b3/migration-audit) and [Drive deduplication records](https://github.com/nazobayrak/Integer-Complexity/tree/c17ef15a0a4c7178a58b8c1cefa1b31c006488b3/migration).

- [Batch 01: three proof packets and checkers](batch-01/README.md)
- [Batch 02: modular adder and smooth-power proof packets](batch-02/README.md)

## R−14 packet (2026-12-13)

- [Original Drive text, exact fetched content](r14-original.md), Drive ID `1P--W5AJAx2Q_tDASxLJoy4Y6NN8UGTEl`, Git blob `928d9a1d8ed4eb413bbe0e06ace90af6e6cc96df`.
- [Navigable proof](../../dyadic-certificates/ic-141-r14-proof.md): only three reference destinations differ; statement, arguments, exploratory screen and limitations match the Drive text. Blob `3212fd91da18efbdc550fa08d16ba6d5440e0270`.
- [Standalone Node replay](../../dyadic-certificates/IC-141-R14-replay-2026-12-13.js), Drive ID `1-D6sYJzn6TunRGppi4B_wXDaloJsrqHG`, blob `0e209a6c0866bd8eaec5b9f0ee9836b32e61d55e`, SHA-256 `5e3f6a6115beb501370cf82e2f6d2fc7d5c0d21cb478106ef43df1748a3fc9cc`. Compared byte-for-byte with Drive; original executed successfully using Node.js 22.16.0, verifying 29 prime nodes, 7 and 11 factor pairs, and both bounds. R definition checked by exact arithmetic.
- Both source copies eligible for recoverable Drive Trash removal; no change to the exponent-140 endpoint. The broader R−13 screen in this historical packet is not established by this replay.

## Exponent-141 initial residual screens (2026-12-13)

- Drive ID `1NmjT5AubIxQvVTl0M1mIiKhaOnR9bXHEoHeoYetiy7U`, native Docs revision 3 (2026-12-13 19:31:19 UTC); revision 1 was blank (BOM only). [Exact visible original text](dyadic-residual-screens-original.txt), Git blob `d02e9fe0e090b990bdaf7bdac1bf2c0b19e7714a`. Native document and its revision history remain in Drive; only duplicate body will be replaced by a GitHub pointer using the required revision guard.
- [Canonical proof](../../dyadic-certificates/integer-complexity-verification-exponent-141-residual-screens.md), blob `584c1f68caac9f52042c60c3e6c02345740fabf0`. All nonempty paragraphs match the original verbatim after restoring the historical scope, date and source links. Later v30 context remains explicitly distinguished from the earlier screening.
- Independent BigInt replay reproduced all three caps (162, 108, 81), coarse counts (81, 54, 36), exact-small counts (60, 44, 30), all seven modulus-specific exclusion triples, union exclusion counts (18, 15, 8), exact survivor lists (42, 29, 22) and both partial product identities. This is a necessary screen only; neither the inherited certificate nor the primality of the large cofactors was established by this replay. No new frontier closure.
- R−14 and batch-01 R−13/R−12 excluded from this pass. R−18 and odd-core notes had recent concurrent edits and were left untouched.

## Residual rank-residue audit (2026-12-13)

Previous three exact-match notes in [historical reconciliation batch 04](https://github.com/nazobayrak/Integer-Complexity/blob/c17ef15a0a4c7178a58b8c1cefa1b31c006488b3/migration-audit/2026-12-13-reconciliation-batch-04.md) were not reprocessed. Current Drive search found a residual window-counting note and original replay log.

- Drive ID `1hudhR3Nq7jJxq2Zu0fwKw6WXV-VIYLUl`: [integer-complexity/ranked-residue-window-counting.md](../../integer-complexity/ranked-residue-window-counting.md), exact fetched text, blob `1432b8b7ea4df15b918179b1df49deea418edafa`.
- Drive ID `1g3F_mCdK8xov7DSY39TJH3Yv1D-gNgjp`: [sources/drive-migration/ranked-residue-audit-log-original.txt](../../sources/drive-migration/ranked-residue-audit-log-original.txt), exact fetched text, blob `4184337bbaad66384584b4300f285be4f5356300`.

The window-counting note differed solely by the original date prefix; restored without changing assumptions or proofs. Conditional good-cover and Presburger dependencies remain, as do finite-check limitations and the exponential rank barrier. The original replay log records 10,176 exact cells, 1,536 projection cells, 985 eligible cases all excluded at rank 1, and zero additional rank-8 exclusions, agreeing with the canonical ranked-residue audit. Neither replay was independently executed in this batch; both Drive copies retained pending replay under this log's audit rule. Other ranked frontier, concentration and shell research are not treated as interchangeable versions.

## Prime-resource audit: cofactor geometry (2026-12-13)

- Drive proof `1gg6_LgxojifDC027dO5gsJwIOgL0P7py`, sole visible revision `0B-X2veHTvC4ueVFEaDROTk8zKzRnYkpIODhpalMrSHhucldnPQ` (2026-12-13 06:01:53.027 UTC), no comments. [Canonical proof](../../arithmetic-trees/cofactor-resource-geometry.md), blob `28c5c8be6a1f42357b9605d5fbe5c2447ea51eeb`, verified byte-for-byte with the Drive Markdown (11647 bytes). No earlier revision returned; all assumptions, caveats, and symbolic arguments preserved unchanged.
- [Original finite-check log](prime-resource-cofactor-replay-original.log), Drive ID `1IkXADARQ7qH3pwa_PGlI-7R11a-c9nNx`, blob `d652aed8deccd68dd761f0aa5037b6d4beff2260`, exact readable text compared after Git write. [Checker](../../code/cofactor_check.py), blob `02c4549e5f926689d4fa8337c771ed92f7f9056f`. Independent Python all-additions and all-divisor DP to 6561 reproduced C(1499), C(2998), C(4497), C(5996) = 25,24,27,26; M(23)=4374, M(24)=6561; trial primality of 1499 and all 6144 allocation checks passed. This is a finite replay, not a certification of all symbolic claims.
- Earlier dependencies: [joint prime robustness](../../arithmetic-trees/joint-prime-robustness-and-finite-core-audit.md) and [inverse precision](../../arithmetic-trees/inverse-precision-duality.md). Original filename references remain unchanged for exact preservation. The stated exact-cofactor m>1 catalogue bound using C(m) deserves a separate audit: the replacement argument would immediately give a bound using max_{d|m} C(d), not necessarily C(m), unless the needed divisor-cost inequality is proved. Do not treat this audit as endorsing that stronger bound.
- Prime compatibility nonflag and fractional compatibility: current Drive texts appear to differ from GitHub only in the date line; kept pending complete ordered comparison, witness-packing certificate replay and dependency audit. Division hierarchy and older drafts also retained. No dyadic packets touched.
- Removal: Drive Trash operation succeeded after rechecking the unchanged Git blob, source modification time, sole revision and active folder listing. Post-removal folder listing confirms the proof is no longer active. Original Drive replay log retained.


## IC-10R independent replay

- [Replay record](ic-10r-independent-replay.md), exact output reproduced independently in JavaScript from archived checker parameters. 10,176 ranked cells, 1,536 projections, 985/985/985 exterior counts, zero additional exclusions. Both original source texts still match their recorded blobs; each has one visible revision.
- Replay-log source is eligible for recoverable Trash after final recheck. Window-counting source remains intact: its distinct companion checkers have not been replayed. No new theorem or endpoint claim.

- Removal: original ranked-residue replay log moved to recoverable Drive Trash successfully after final exact text and revision recheck. Window-counting original was not modified.

## IC-20B window-counting transfer

- [Original-script replay and revision record](ic-20b-window-counting-replay.md). All three source blobs verified and executed with g++ 14.2.0 / Python 3.13.5. Reproduced 111 exact-cost comparisons, 147 binomial checks, 10,000 each sparse carry and comparison checks, 96 seed/order checks, and all reported sample rows. [Regenerated counts.csv](../../packages/ranked-residue-window-counting-code/counts.csv) archived with verified blob and SHA-256; no historical full CSV found, so no historical byte-equivalence claim.
- Current and sole visible Drive revision match the canonical proof exactly; no comments or older revisions returned. All reported computational checks reproduced; cited symbolic theorems not independently reproved. Eligible for recoverable Trash after final recheck. No other source in scope.

- Removal: recoverable Drive Trash succeeded after final exact proof, unchanged single revision, no-comments and active-source checks. Post-removal active-name search confirmed source absent. No other Drive source changed.
