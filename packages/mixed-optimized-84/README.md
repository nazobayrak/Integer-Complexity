# Integer complexity of mixed powers through a = 84

The local computations support C(2^a 3^b) = 2a + 3b for 0 ≤ a ≤ 84 and b ≥ 0, excluding a = b = 0. The contribution of this package is the step from 80 to 84 and a repeat check at 80. It is a computer-assisted research result pending independent review.

## Prerequisites

The project already reports the all-height result through a = 80, plus the pure case through k = 140. This replay needs the earlier all-height result through 79 and the pure result through 84. It does not rerun those prerequisites. The accompanying background files explain them. To verify those inputs use the project's earlier mixed-certificates.zip and mixed-extension-80.zip and pure-proof-132.zip with certificates-code.zip. No later pure extension is needed.

## Running the checker

Use Python 3.12 with gmpy2 2.3.2 and several GB of available memory. In the extracted directory run

    python replay.py

The driver validates hashes, runs small tests and regenerates rows 80–84 in temporary directories. Each run must finish and match five recorded files per row. Timings vary. For file integrity only use python replay.py --digests-only. To inspect the effect of pairing alone run python compare.py. To test just one row run check.py with its row number in a scratch directory, accepting the results of the preceding rows. Direct use of check.py overwrites the five output files in the current directory.

## Interpreting the runs

See PROOF.md for coverage. The two factor lists store survivors of a necessary divisibility filter. They alone cannot certify exhaustive coverage. The scripts regenerate those lists from scratch. The final pass is the pass that establishes rejection. If a new residue or layer falls outside the proof, the code stops. The supported range is deliberately limited to the rows covered by the proof.

The original row 80 run took 242.6 seconds and the final optimized run took 14.926 seconds. This ratio of about 16.3 is a comparison of observed elapsed times. Hardware load and overlapping jobs were not controlled. The deterministic comparison is 8,775 versus 164 root requests, 261,214 versus 10,473 distinct final-pass requests and 6,527,688 versus 1,245,725 explicit layer entries. The bound based on digit sums alone gives 363 root requests. Pairing removes another 199.

The archived logs were produced by individual row commands. The proof scripts use integer arithmetic for all branch decisions. The combined replay driver was separately checked for archive integrity.
