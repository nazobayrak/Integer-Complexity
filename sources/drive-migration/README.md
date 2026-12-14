# Drive migration audit

Audit before retiring a Drive copy: preserve the exact original, link a navigable proof and its dependencies, verify Git contents and replay, then remove only that duplicate. Do not treat a paraphrase or a bibliography link as an exact duplicate.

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

Previous three exact-match notes in `migration-audit/2026-12-13-reconciliation-batch-04.md` were not reprocessed. Current Drive search found a residual window-counting note and original replay log.

- Drive ID `1hudhR3Nq7jJxq2Zu0fwKw6WXV-VIYLUl`: [integer-complexity/ranked-residue-window-counting.md](../../integer-complexity/ranked-residue-window-counting.md), exact fetched text, blob `1432b8b7ea4df15b918179b1df49deea418edafa`.
- Drive ID `1g3F_mCdK8xov7DSY39TJH3Yv1D-gNgjp`: [sources/drive-migration/ranked-residue-audit-log-original.txt](../../sources/drive-migration/ranked-residue-audit-log-original.txt), exact fetched text, blob `4184337bbaad66384584b4300f285be4f5356300`.

The window-counting note differed solely by the original date prefix; restored without changing assumptions or proofs. Conditional good-cover and Presburger dependencies remain, as do finite-check limitations and the exponential rank barrier. The original replay log records 10,176 exact cells, 1,536 projection cells, 985 eligible cases all excluded at rank 1, and zero additional rank-8 exclusions, agreeing with the canonical ranked-residue audit. Neither replay was independently executed in this batch; both Drive copies retained pending replay under this log's audit rule. Other ranked frontier, concentration and shell research are not treated as interchangeable versions.
