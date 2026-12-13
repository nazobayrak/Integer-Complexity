# Every pair can share an adder, but all three need five gates

An exact three-output counterexample

In the unbounded integer shift/add/subtract model, 37x, 55x and 67x each need two add/subtract gates; any pair needs three, but the three together need exactly five. Thus pairwise sharing does not imply a single shared helper can support the full set, even if subsequent outputs can feed one another.

For 37 and 55, compute 9=8+1, then 37=4·9+1 and 55=64−9. For 37 and 67, compute 33=32+1, then 37=33+4 and 67=2·33+1. For 55 and 67, compute 63=64−1, then 55=63−8 and 67=63+4. These are coefficient equations; multiply each by x, and all displayed powers of two are free shifts. Computing 9,37,55 and then 33,67 gives an upper bound of five.

Closure criterion for one helper

For an odd modulus m, identify residues modulo free signed shifts. Let c(r) be the least residue in its orbit under ±2^i. For representatives a,b, the possible gate outputs are G(a,b)={c(2^i a±b)} over all i in one period. A gate returning zero or an already available orbit adds no possibilities for later gates and can be omitted. Every integer circuit therefore maps to a quotient path with no increase in the gate count.

Suppose k targets give distinct orbits, none zero, none the input orbit, and none attainable from the input alone in one gate. Any quotient solution in at most k+1 gates must use the first as its only helper, then add the k target orbits in some order. For each possible first helper h, begin with {1,h} and repeatedly add every target in G(a,b) for any available pair, with repetition allowed. This monotone closure reaches every target if and only if a quotient circuit of k+1 gates with that helper exists: one direction follows by induction through the gate order; the other schedules targets by their first closure round. Equivalently, construct implications {a,b}→t for available parents and propagate them once rather than branching on target permutations. This decides the one-helper case in the quotient, not the unrestricted integer problem.

Exact residue certificate

Modulo 16383=2^14−1 the order is 14. The three target orbits are distinct and their least representatives equal the targets. The input orbit is 1 and the full first-helper list is 3,5,7,9,15,17,31,33,63,65,127,129. This establishes the two-gate single-target lower bounds and the three-gate lower bounds for pairs. For each helper the table lists newly reached targets by parallel closure round. No helper reaches all three, so four gates are impossible over the integers.

3: 67 then 55

5: 37

7: 55

9: 37, 55

15: none

17: 67

31: none

33: 37, 67

63: 55, 67

65: 67

127: none

129: none

Independent replay: enumerated both operand shifts rather than factoring out a common shift. Checked all 12×6 helper/target-order pairs directly, with zero complete schedules; it matched the closure table. No integer shift cutoff appears in the lower bound.

Bounded corpus and primary literature

For a separate CRT comparison, generated 150 odd targets ≤1023 using first helpers h=2^i±1 with 2≤h≤4095, and second candidates |2^j a±b| from (a,b)=(1,h),(h,1),(h,h), 1≤i,j≤14. Among the target pairs, 267 had distinct nonzero, noninput orbits in both moduli 127 and 129 and no target attainable in one gate in either quotient. All 267 admitted three gates in each separate quotient; the product modulus excluded three gates for 28. This is a bounded, witness-generated corpus and not an estimate for arbitrary target sets.

The primary CP model cited below, sections 3.1–3.2, also fixes an adder count and uses explicit parent wires and normalized signs/shifts, but bounds intermediate width and shifts. The modular miss here gives an unbounded-shift lower bound and proves only this structural observation, not a replacement for the general solver, a bit-level area bound, a formula-leaf identity, or publication novelty. Next: use closure over a chosen set of two helpers to find the smallest counterexample to coverage by pairwise or triple checks.

Solving the Multiple Constant Multiplication Problem with Constraint Programming, §§3.1–3.2

Prior synchronized CRT certificate
