# Exact singleton divisor wheel: matched negative benchmark

Keep the direct divisor lookup for this workload. The wheel reduces exact BigInt remainder operations from 1,401 to 794, but its own cold lookup phase is slower on the seven distinct cofactor queries actually reached. Neither it nor the simple cap demonstrated an end-to-end speedup.

## Sound skips

The replay needs the complete ordered set of x = 1 + c·3^j dividing Q, with c,Q positive integers, x > 45, and 0 ≤ j ≤ floor(608/3). The capped variant stops once x > Q (strict monotonicity); if Q and c are both odd, all x are even so the answer is empty. The latter shortcut never fired in the live trace. The wheel additionally vetoes j if some p in {5,7,11,13,17,19,23,31} divides x but not Q. For each c, compute this bit mask by the exact small-integer recurrence u_0 = c mod p, u_(j+1) = 3u_j mod p; x is divisible by p iff u_j = p−1. Confirm every remaining candidate by exact division. Q and c are keyed exactly, and the caches are scoped to this fixed scan. No unknown factors, modular passages, or guessed factorizations are treated as certificates.

For general positive arithmetic trees this applies when the forced factor takes the form 1+c·b^j with b ≥ 2. The parity shortcut requires odd b; the magnitude cap and wheel do not. It does not directly replace dyadic root enumeration, where the required divisors need not have this parameterization. It does not change any lower bound.

## Replay

Use the [pinned source](https://github.com/nazobayrak/Integer-Complexity/blob/cd78cd7395ebb5248902c6154e7039ca932b7619/arithmetic-trees/608-mixed-parity-cofactor/replay.js) or verify the same source at main. Run `bash benchmark.sh [path/to/replay.js] > local-metrics.jsonl` with Node 24. The driver verifies the input SHA-256 and replaces only the singleton lookup. Three sequential fresh processes per mode, one reversed round, Node v24.24.0 on AMD EPYC 9V74. Setup covers parsing and compiling the modified source, not process startup; the wall column covers VM replay, including cold lookup, excluding the final diagnostic hash. Inner lookup counts only uncached calls and includes their mask setup. RSS is per-process peak over the whole replay, not attributable to the inner function. Host variability makes these small end-to-end differences uninformative.

| Mode | Setup ms | Replay ms | Cold lookup ms | Peak RSS MiB | Exact remainder checks |
|---|---:|---:|---:|---:|---:|
| Direct | 0.997 | 11249.697 | 0.612 | 137.934 | 1,401 |
| Cap/parity | 0.867 | 11069.009 | 0.533 | 139.129 | 1,374 |
| Cap/parity/wheel | 0.788 | 11688.877 | 2.484 | 137.926 | 794 |

All runs had 511 hits and seven cold queries, with equal hashes over the entire map of exact cofactor/coefficient IDs and ordered divisor lists. The complete downstream result JSON also matches the pinned results (ignoring the final newline): 16 labels, 16,969 placements, nine excluded labels. There is no new exclusion. The larger unsolved cofactor route is the better target: all 17 surviving placements have multiple nested factors, so spending more on this singleton lookup is unlikely to help.
