# AC-ADDER-004: every triple costs four adders, but all four cost six

**Status:** exact unbounded-shift gate-count result. **Date:** 2026-12-13, 16:50 Central.

## Model and claim

Starting from one signal x, an adder gate produces a sum or difference of power-of-two shifts of two available signals. Shifts and signs are free, a signal can be reused, and only addition/subtraction gates count. The four targets are **21x, 49x, 61x, 71x**. Every triple requires exactly four gates; all four require exactly six. This is not a bound on formula leaf counts or on bit-level hardware area.

## Upper bounds you can check by hand

Work with coefficients and multiply each by x. Every term 2^j a denotes a shift, not a multiplication gate.

| Omitted target | Four gates in order |
|---|---|
| 71 | 3 = 4−1; 61 = 64−3; 49 = 16·3+1; 21 = 8·3−3 |
| 61 | 7 = 8−1; 71 = 64+7; 21 = 2·7+7; 49 = 8·7−7 |
| 49 | 5 = 4+1; 21 = 16+5; 61 = 8·5+21; 71 = 2·5+61 |
| 21 | 15 = 16−1; 49 = 64−15; 61 = 4·15+1; 71 = 8·15−49 |

Append the gates 7 = 8−1 and 71 = 64+7 to the first row to get all four in six gates.

## Lower bound and replay

Reduce modulo 16383 = 2^14−1. Two residues are equivalent if one is a signed power-of-two shift of the other. Use the smallest representative in an orbit. Shifts are units, their period is 14, and equivalence does not lose information needed for this *relaxation*: any integer gate becomes a valid modular gate between the corresponding orbits. Dropping a repeated orbit or zero cannot increase the number of effective gates.

The four target orbits are distinct and none can be the first new orbit. Thus a triple must use at least one helper plus three targets. A five-gate solution for all four must start with one helper and use every other effective gate for a target. For each possible first helper, repeatedly add every target obtainable from the available set; if no target can be added the closure is finished. This procedure permits target outputs to be reused. Adding every available target is safe: there are exactly four target slots and each target is inserted at most once.

| First helper | Reachable targets with no further helpers |
|---|---|
| 3 | 21, 49, 61 |
| 5 | 21, 61, 71 |
| 7 | 21, 49, 71 |
| 9 | 71 |
| 15 | 49, 61, 71 |
| 17 | 21, 49, 61 |
| 31 | 61 |
| 33 | 49 |
| 63 | 61, 71 |
| 65 | 49, 61 |
| 127 | none |
| 129 | none |

No row reaches all four. A second replay enumerates both operand shifts and all 12 × 24 helper/permutation schedules rather than using the closure argument. It checked the four displayed integer witnesses, the six-gate construction, and found zero five-gate modular solutions.

Download [AC-ADDER-004-replay.py](https://drive.google.com/file/d/1_651cgFncGTtSDLyxbf3drE29-rLzyjL/view?usp=drivesdk), then run:

```sh
python AC-ADDER-004-replay.py
```

No packages are required. Expected output: `Verified: 288 modular schedules excluded; every triple costs four gates, all four cost six.` SHA-256: `e84fff58635d9425b65c53569f8ffbc24c44e4b77b962d56f84b9c1487e72260`.

## Reusable next test

For a budget of k+2 where k distinct target orbits cannot occur at the first gate, allow a second helper: saturate the targets after h₁, then try every nontarget orbit obtainable in one gate from that closure, and saturate again. This decides the two-helper case in the quotient. In any actual feasible schedule all targets reached before h₂ are already in the first closure. Moving more targets earlier uses the same target slots and cannot prevent h₂. Conversely, any successful closure gives an ordered modular schedule. A modular hit is still not an integer construction.

The earlier [three-target obstruction](https://docs.google.com/document/d/1jPWenpOkLy45sPjkfot9LUTx4e9QZu9czTIy-g-TSgo/edit) concerned pairwise reductions. The [primary constraint-programming model, §3](https://drops.dagstuhl.de/storage/00lipics/lipics-vol379-cp2026/html/LIPIcs.CP.2026.11/LIPIcs.CP.2026.11.html) uses explicit parent wires and a maximum-width assumption; this modular miss does not require a width or integer shift cap. No publication-priority or smallest-example claim.

