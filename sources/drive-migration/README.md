# Drive migration audit

Audit before retiring a Drive copy: preserve the exact original, link a navigable proof and its dependencies, verify Git contents and replay, then remove only that duplicate. Do not treat a paraphrase or a bibliography link as an exact duplicate.

- [Batch 01: three proof packets and checkers](batch-01/README.md)
- [Batch 02: modular adder and smooth-power proof packets](batch-02/README.md)

## R−14 packet (2026-12-13)

- [Original Drive text, exact fetched content](r14-original.md), Drive ID `1P--W5AJAx2Q_tDASxLJoy4Y6NN8UGTEl`, Git blob `928d9a1d8ed4eb413bbe0e06ace90af6e6cc96df`.
- [Navigable proof](../../dyadic-certificates/ic-141-r14-proof.md): only three reference destinations differ; statement, arguments, exploratory screen and limitations match the Drive text. Blob `3212fd91da18efbdc550fa08d16ba6d5440e0270`.
- [Standalone Node replay](../../dyadic-certificates/IC-141-R14-replay-2026-12-13.js), Drive ID `1-D6sYJzn6TunRGppi4B_wXDaloJsrqHG`, blob `0e209a6c0866bd8eaec5b9f0ee9836b32e61d55e`, SHA-256 `5e3f6a6115beb501370cf82e2f6d2fc7d5c0d21cb478106ef43df1748a3fc9cc`. Compared byte-for-byte with Drive; original executed successfully using Node.js 22.16.0, verifying 29 prime nodes, 7 and 11 factor pairs, and both bounds. R definition checked by exact arithmetic.
- Both source copies eligible for recoverable Drive Trash removal; no change to the exponent-140 endpoint. The broader R−13 screen in this historical packet is not established by this replay.
