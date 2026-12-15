# Replay map and archive provenance

Audit: 2026-12-13, Git main. This is an operational supplement to [verification](../../verification.md), not a theorem index. Existing replay reports are distinguished from fresh execution: this audit fetched files and checked paths, but did not execute checkers or download external archives.

## Local replay commands

From a clean checkout, record `git rev-parse HEAD`, tool versions, exit status, stdout/stderr and input hashes. Use Python 3.9+ (functools.cache), Node.js with BigInt and node:assert/strict (22.16.0 previously reported), and for v30 g++ with C++17 and GMP development headers/libraries. On Debian-like systems the latter are provided by g++ and libgmp-dev.

| Command from root | Inputs | Prior evidence / fresh status |
|---|---|---|
| `python3 intersections/check.py` | embedded finite cases | 729 depth profiles; graph enumeration through six leaves; not rerun |
| `python3 intersections/check_boolean_cycle.py` | embedded cases | cycle walk/GF(2)/Wilson checks reported; not rerun |
| `python3 intersections/check_dyadic_betti.py` | embedded cases | 1,254 profiles through 256 reported; not rerun |
| `python3 intersections/check_ternary_loss.py` | embedded rational thresholds | listed in verification; no fresh output |
| `python3 intersections/check_atom_degree.py` | embedded cases | 711 normalized states reported; not rerun |
| `python3 code/prime_fractional_gap_check.py` | embedded DP | prior minimum-multiple check reported; not rerun |
| `python3 code/prime_hypergraph_certificate.py` | embedded witnesses | 6,561 allocation profiles and demands 1–12 reported; not rerun |
| `node dyadic-certificates/IC-141-R14-replay-2026-12-13.js` | embedded arithmetic and prime witnesses | prior successful replay; not rerun |

All eight script paths were fetched successfully. The [R−14 proof](../../dyadic-certificates/ic-141-r14-proof.md) formerly had a second copy under code/; at the pre-cleanup snapshot both paths resolved to the same Git blob `0e209a6c0866bd8eaec5b9f0ee9836b32e61d55e`. The [migration record](../drive-migration/README.md) reports byte comparison and SHA-256 `5e3f6a6115beb501370cf82e2f6d2fc7d5c0d21cb478106ef43df1748a3fc9cc`; this audit checked blob identity, not an independent SHA-256 calculation. The canonical current path is `dyadic-certificates/IC-141-R14-replay-2026-12-13.js`; the duplicate path is retired. Expected final line: `Verified C((R-14)/3) >= 250 and C(R-14) >= 253.`

## Descendant certificate update (IC-10R)

Current main rechecked 2026-12-13. The original Node checker remains valid for its stated weaker bounds; both copies were fetched again and retain the identical blob above. From the repository root:

```sh
node dyadic-certificates/IC-141-R14-replay-2026-12-13.js
node dyadic-certificates/IC-141-R13-R12/IC-141-R13-R12-replay.js
cd dyadic-certificates/IC-141-R14-plus
g++ -O3 -std=c++17 replay.cpp -lgmpxx -lgmp -o replay
./replay
```

- [R13/R12 report](../../dyadic-certificates/IC-141-R13-R12/README.md) and [Node checker](../../dyadic-certificates/IC-141-R13-R12/IC-141-R13-R12-replay.js): standalone, no packages; blob `e7bd2a4f429e1b9b7d5b97175596bdf0cdcf400a`; reported SHA-256 `b66a696b962826900f81d91db83e81e8f7458230a19b22ea5b917e83af7a1da8`. Expected final line: `Verified C(R-13) >= 254 and C(R-12) >= 255.` This supersedes the earlier unresolved R13 screen.
- [R14+ report](../../dyadic-certificates/IC-141-R14-plus/README.md) and [GMP checker](../../dyadic-certificates/IC-141-R14-plus/replay.cpp): blob `9275b6d5f9ff9b75584b9ed5f210f0a3bab2d5c2`; reported SHA-256 `8582fe1bb19a6faa1d87c8d96462eb02b06a54fc96fe26b7f0b0b1ce4b9f8600`. Standalone C++17/GMP, embedded witnesses, modulus 243; no earlier checker or catalogue required. Compile without disabling assertions. Expected final line: `Verified C(R-14) >= 254; the outer split with smaller summand 14 costs >= 262.`
- For N=R−14 the R14+ report certifies lower bounds 248, 246, 251, 254 on N/9, N/13, N/3, N respectively. Since C(14)=8, split 14 is excluded at budget 261, alongside splits 12 and 13 from the preceding packet. This does not establish C_+(R)≥262 or close exponent 141.
- All named local report and checker paths fetched; commands compared with report instructions and checker source. No compilation, execution, independent SHA-256 calculation or fresh proof replay performed in IC-10R. Reported verification is not a fresh execution result.

## Independent R14+ execution (sequential follow-up)

Pinned source commit `d86f5bd151f435b2d6cc889d3c973551b678f987`; checker fetched at that ref and reconstructed in local scratch. Initial transcription mismatches were corrected before compilation; final independently computed Git blob `9275b6d5f9ff9b75584b9ed5f210f0a3bab2d5c2` and SHA-256 `8582fe1bb19a6faa1d87c8d96462eb02b06a54fc96fe26b7f0b0b1ce4b9f8600` both matched. GCC (Debian 14.2.0-19) 14.2.0, GMP headers and libraries available. No NDEBUG.

```sh
g++ -O3 -std=c++17 replay.cpp -lgmpxx -lgmp -o replay
/usr/bin/time -f 'elapsed=%e maxrss_kb=%M exit=%x' ./replay
```

Exact stdout:

```text
614548754368678988688704758395292149083 cost >= 248: 2 additive candidates, 3 product pairs
425456829947546992169103294273663795519 cost >= 246: 2 additive candidates, 5 product pairs
1843646263106036966066114275185876447249 cost >= 251: 2 additive candidates, 7 product pairs
5530938789318110898198342825557629341747 cost >= 254: 2 additive candidates, 11 product pairs
Verified C(R-14) >= 254; the outer split with smaller summand 14 costs >= 262.
```

Timing stderr: `elapsed=13.63 maxrss_kb=5376 exit=0`. Compilation succeeded; all assertions passed. This is a fresh execution of the pinned R14+ checker, not an independently implemented proof. It verifies the four descendant bounds and split-14 exclusion at budget 261 only; exponent 141 remains open. Original Node checkers, v30, and external archives were not executed in this follow-up. No Drive access.

## v30 joint certificate

```sh
cd packages/dag-v30-residual-closure
python3 ref/Algorithms/dag14/v18/replay.py verified/joint verified/joint.cert
```

All five direct inputs were fetched on main:

| Path relative to package | Git blob SHA |
|---|---|
| ref/Algorithms/dag14/v18/replay.py | c7d46b9366b5796d9b217472ae555ea5ba9b7806 |
| ref/Algorithms/dag14/heavy/attack135-lift/hybrid_fast.py | 0571fffcfb4f734c0376f398ef9a664459507c4a |
| ref/Algorithms/dag14/v16/tree16.cpp | 874e80a6d74f679371f9e3fdf4e04229a82145a8 |
| verified/joint | 614e49d4cafd993b7083eb9d59724d27b1685e73 |
| verified/joint.cert | 31f0064bb7ab4a914b8900b8b1cec471907b87d0 |

The verifier imports hybrid_fast and builds tree16 with -lgmpxx -lgmp. The [v30 report](../../dyadic-certificates/dag-v30-residual-closure.md) records 2 queries, 0 UNKNOWN, 9,929 negative rows, 115 positive rows, 447 factorizations, 920 cones, and about 1.2 GB peak RSS. The target file was inspected: additive Q−1 at budget 273 and unrestricted Q−2 at budget 272. Catalogue completeness at defect 13/4 is a mathematical dependency, not proved by successful execution. No fresh replay or archive hash comparison in this audit.

## External archive provenance and missing verification

Use the existing [source register](../README.md) for archive URLs and original filenames. The following entries were located in that register, but external availability, completeness and bytes were not checked:

- pure-extension-140.zip: historical pure-140 extension; see [extension note](../../dyadic-certificates/extension-through-k-140.md). Full historical induction replay still outstanding.
- mixed-optimized-84.zip: historical all-height mixed-84 claim; independent full replay outstanding.
- pure-proof-132.zip.part01 and .part02: both listed; actual multipart reconstruction and manifest verification outstanding.
- DAG-v30-residual-closure-2026-12-13.zip: original package; local selected inputs exist, but archive-to-tree byte comparison outstanding.
- SHA256SUMS: external manifest listed; contents, scope and coverage not verified.

Do not infer archive integrity from Git blob SHAs or a filename. After authorized retrieval into a separate scratch directory, inspect manifest scope and run `sha256sum -c SHA256SUMS` from its intended root. For split archives, confirm the original assembly convention before concatenating parts; do not guess. Use `unzip -t archive.zip` for ZIP integrity, then extract into a clean directory and follow the package's own replay instructions. Exact historical pure/mixed commands are not established here; retrieve the original instructions rather than inventing them.

## Unresolved proof and data dependencies

- Q−1 product-root bound and remaining exponent-141 exterior branches are not closed by v30.
- Original R−14 replay proves only its two named bounds. Later standalone packets certify the R−13/R−12 descendant closures and stronger R−14 bound, excluding outer splits 12, 13 and 14 at budget 261. Remaining outer splits and overall exponent 141 remain unresolved; R14+ independent execution completed above, while the original Node and R13/R12 fresh replays remain outstanding.
- Full pure-140 and mixed-84 archive replays, external manifest coverage, and transitive archive dependencies remain unverified.
- No missing local path among the explicitly fetched replay inputs; external links were checked for presence in the register only, not reachability. Keep them intact.

No Drive edits, archive moves, proof edits, or thematic navigation changes were made by this organization pass.
