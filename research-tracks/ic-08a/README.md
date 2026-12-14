# IC 08A — Exact residue-envelope replay by reassociation pruning

2026-12-13. Bounded computation track; no change to the source certificate.

## Source and reproduction

Pinned upstream: [IC-141-R13-R12](../../dyadic-certificates/IC-141-R13-R12/README.md), [original checker](../../dyadic-certificates/IC-141-R13-R12/IC-141-R13-R12-replay.js).
The checker was read from main; Git blob e7bd2a4f429e1b9b7d5b97175596bdf0cdcf400a and SHA-256 b66a696b962826900f81d91db83e81e8f7458230a19b22ea5b917e83af7a1da8. A local copy was independently checked against both hashes before execution.

From the repository root, with Node.js (tested v22.16.0), no packages:

~~~sh
node research-tracks/ic-08a/replay.js --compare
node research-tracks/ic-08a/replay.js --optimized
~~~

An optional third command-line argument is the path to the original checker. The wrapper checks its SHA-256, changes only the residue recurrence in memory, and leaves all original assertions, factorization and prime certificates, split enumeration, small costs, lower-bound propagation, and result messages intact. Both modes have identical observation hooks. Replay blob SHA 0306b2792eba96e31cf977c68852af7739ee9c0b; SHA-256 000e765868fb338b36bc05fec350fe6ef3ba4b9f47b9b55222400c43ab4b3995.

## Proved: safe removal of redundant residue products and sums

For modulus m >= 2, define D_t(r) as the maximum positive integer of residue r mod m attainable by a +,× formula of cost at most t, or 0 if no such formula exists. Let E(t) be the unrestricted maximum at cost at most t. The original recurrence starts with D_0 = 0 and D_1(1) = 1, copies D_(t-1), then maximizes all sums and products of the residue maxima of rows i and j=t-i for 1 <= i <= j. Child values 0 are skipped. Positivity, monotonicity of the operations and residue compatibility establish the exact recurrence: every candidate is attainable, and replacing a child's value by the larger attainable maximum in its residue can only increase the parent value without changing its residue. E is exact by the same root argument without residues; an expression of smaller cost can be padded with multiplication by one, so the maximum with exactly t leaves equals the at-most maximum.

We maintain a witness-type bit u_i(a) for each positive D_i(a). If it is 0, we know one of the following:
- the value was copied from row i-1, hence has cost at most i-1;
- it has a product witness x*y with child budgets h and i-h, where 1 <= h < i.

If it is 1, the recorded witness is a literal or a newly improving sum. It need not be the only witness, nor certify that the number is multiplicatively indecomposable. Bits for zero entries are immaterial. On copying a row, all its new bits are initially zero; a strictly improving sum sets its bit, and a strictly improving product clears it. Ties preserve the existing witness.

**Product pruning lemma.** At fixed t, process i in increasing order. It is sufficient to evaluate product candidates A*B only if u_i(a)=1, where A=D_i(a)>0 and B=D_(t-i)(b)>0. Proof: induct on t (all earlier rows are exact), and within t induct on increasing i, maintaining that all product candidates from previously processed splits are dominated by the current row in their output residues.

If A was carried, A*B has a construction of cost at most t-1, so its residue maximum in the copied row already dominates it. Otherwise u_i(a)=0 gives A=x*y with child budget h<i. The number A*B=x*(y*B). The right factor y*B has cost at most (i-h)+(t-i)=t-h and the left factor x has cost at most h. Thus the original product candidate at split h, using the maxima in the residues of x and y*B, is at least A*B and has the same residue. Since h<i<=t/2, that split has already been processed. The inner induction hypothesis guarantees domination even if that earlier product candidate was itself skipped. This proves the induction step; it does not assume an unproved factorization of a residue maximum.

**Sum pruning lemma.** Let F_t=min_r D_(t-1)(r), including zeros for unreachable residues. For a split i+j=t, every sum candidate is <=E(i)+E(j). If E(i)+E(j)<=F_t, every such sum is dominated by the copied row and can be skipped. This uses a conservative floor computed once, not an estimate or rounded logarithm. If an unreachable residue exists, F_t=0 and no positive sum is incorrectly skipped.

The two lemmas together prove that the optimized row equals the original row for every t and every modulus m>=2 by induction. Strictly improving updates maintain the witness invariant by construction. The stored maxima and comparisons are BigInt throughout. Number is used only for bounded indexes and residue tables in the pinned implementation. No certificate hypothesis or inequality is weakened. The extra witness storage is one byte per table entry; asymptotic space remains O(Tm), and worst-case time remains O(T^2 m^2) per modulus. The benefit is fewer BigInt operations, not a new asymptotic bound.

## Limited computational check and measurements

Node v22.16.0, local container, three sequential trials; each mode ran in a separate Node child process with identical VM instrumentation. Timing is elapsed checker execution (including assertions and observation hooks, excluding subprocess startup and snapshot serialization). No hardware-independent speed claim.

| Trial | Original (ms) | Optimized (ms) | Ratio |
|---|---:|---:|---:|
| 1 | 7507.7 | 751.2 | 9.99 |
| 2 | 7244.5 | 814.5 | 8.89 |
| 3 | 7252.6 | 739.7 | 9.80 |

Median paired speedup 9.80x. Uninstrumented original checker also ran successfully in 6.88 s (peak RSS 43588 KiB); this is not an apples-to-apples timing against the instrumented optimized checker. No optimized peak-RSS measurement is claimed.

Every trial compared the entire serialized snapshots for exact equality, not merely their final hashes or final messages:
- all 40,035 residue-envelope cells, including the zero row, for moduli 11,17,48,81 and budgets 0..254;
- the complete lower-bound map after each modulus and after all six closures;
- all additive and multiplicative candidate lists and all result messages.

Snapshot SHA-256 in every run: 2efea4fcdebc50c56c79d75cf15845d0986d789a30bd6a9a32fc8a7a60d6085f.

| Value | Lower bound reproduced | Additive candidates | Product pairs |
|---|---:|---:|---:|
| B | 250 | 1 | 7 |
| R-14 | 253 | 1 | 11 |
| U | 250 | 2 | 31 |
| V | 252 | 2 | 63 |
| R-13 | 254 | 2 | 95 |
| R-12 | 255 | 3 | 3 |

The original checker also reports the outer R additive splits 12 and 13 cost at least 262. This pass replays the existing certificate; it is not an independent proof of the prime-checker or small-table implementation, and the six numerical bounds are not new.

## Open step

No new complexity lower bound, closure at budget 250 for B, proof of C_+(R)>=262, or extension of the pure-power endpoint is claimed. The measured speedup applies only to the pinned workload, not arbitrary moduli or budgets. No new conjecture is asserted.

**Single next question:** Can the faster exact recurrence, with a deliberately selected additional modulus or set of moduli, eliminate every additive and proper product split of B=(R-14)/3 at budget 250, thereby establishing C(B)>=251?
