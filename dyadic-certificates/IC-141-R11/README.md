# Exponent 141: exact exclusion of the outer R−11 split

2026-12-14 UTC | Integer Complexity Verification.

Put Q=(2^141−1)/7, R=(Q−1)/72, and X=R−11. The standalone replay proves C(X)>=254. The small exact recurrence gives C(11)=8, so the additive split 11+X requires at least 262 leaves and is excluded at budget 261. Combined with [the R−15/R−16 certificate](../IC-141-R15-R16/README.md) and its prerequisites, the remaining smaller summands in this particular R additive chain are **1 through 10**. This does not close R, the other exponent-141 branches, or exponent 141.

The complete factorization is X=2*3*5^3*8963673547847*822719057433262057487387. The replay certifies 26 primes including 2 by verifying complete p−1 factorizations and modular witnesses recursively. GNU factor was used only for discovery. The verifier enumerates proper divisors from those certified primes, enumerates potentially competitive smaller additive operands via the exact growth cap and exact small recurrence, and computes the full unpruned at-most-budget residue maxima independently for 28 moduli. The recurrence is exact because replacing positive operands by same-residue maxima preserves the parent residue and cannot decrease the parent value. Each target had exactly two additive candidates before residue screening, all excluded by that screening.

| Target | Budget excluded | Proper unordered product pairs |
|---|---:|---:|
| X/6 | 248 | 7 |
| X/10 | 246 | 11 |
| X/2 | 251 | 15 |
| X/3 | 250 | 15 |
| X/5 | 248 | 23 |
| X | 253 | 31 |

X/6 and X/10 close without descendant assumptions. Three other rows then close using those bounds: X/2 uses 3*(X/6) and 5*(X/10), X/3 uses 2*(X/6), X/5 uses 2*(X/10). No other products survive in those rows. Propagating all five certified descendant bounds rules out the last five product candidates of X. Processing rows in this order matters; a separate diagnostic with parents first left the three products involving divisors 2,3,5 at budget 253, which was not an obstruction to the proof.

[Standalone replay, pinned source](https://github.com/nazobayrak/Integer-Complexity/blob/c6170d07a5b728b02e3b3ac37b2b0c3585ad3b24/dyadic-certificates/IC-141-R11/replay.cpp). Run with assertions enabled, e.g.:
~~~sh
g++ -O3 -std=c++17 replay.cpp -lgmpxx -lgmp -o replay
./replay
~~~
SHA-256: `051623e4a356db40df4c6115b1bacf6f2051f601bfacf80ab919ef8d3f2bbb93`. Executed with g++ 14.2 and GMP, exit 0, stdout ending `Verified the outer split 11 of R cannot use at most 261 leaves.` No dependency on an earlier certificate, a low-defect table or runtime factorization. No Drive edits or removals. Next: try X'=R−10 at budget 254; the discovery factorization is 29*8707*462410063*3713272393*12756990273405463, not yet a certificate.
