# Synchronized CRT excludes a three-adder circuit missed by both factors

Result and integer witness

In the integer shift/add/subtract adder-graph model, producing both 37x and 51x needs exactly four gates. Both targets separately need exactly two. A four-gate construction is 5x=(x<<2)+x, 37x=(x<<5)+5x, 3x=(x<<1)+x, and 51x=(3x<<4)+3x. The lower bound uses modulus 16383=127·129. Neither factor alone rules out three gates; even the same three-gate wiring works in the two separate quotients.

Why the product retains more information

For odd m let c_m(r) be the minimum residue in {±2^i r mod m}; take i over one full order of 2 modulo m. Discard zero and duplicate orbits from available-signal states. An integer circuit reduces to a valid modular path because any gate on available representatives a,b yields c_m(2^i a ± b), after factoring out a free signed shift. Any gate whose result is a duplicate orbit cannot increase modular reachability. This reasoning is also sound if exact powers-of-two right shifts are permitted, since 2 is a modular unit.

Under CRT a shift acts by a single sign and a single exponent on both components. Separate quotient canonicalizations let the two components choose their signs and exponents independently. Formally, equal global orbit requires some common sign and local exponents k₁,k₂ with k₁≡k₂ modulo gcd(ord₁(2),ord₂(2)); conversely that compatibility allows one global exponent. Orders here are 7 and 14, respectively, so the common exponent enforces congruence modulo 7. This criterion uses existence of compatible local tags, not arbitrarily chosen tags; nonunit residues can have shorter periods.

The two modular witnesses can use identical wiring and even the same first helper 5. Modulo 127, second gate 2⁴+5=21 is in the orbit of 37 and third gate 2−21=−19 is in the orbit of 51. Modulo 129, second gate 2⁵+5=37 can be freely shifted to orbit representative 19, and third gate 2+19=21 is in the orbit of 51. Thus even just enforcing common parent wires across separate tests is insufficient for this example.

Exhaustive product certificate

Modulo 16383 the order of 2 is 14. The input orbit is 1 and the target orbits are 37 and 51. The nontrivial first-gate orbits are precisely 3,5,7,9,15,17,31,33,63,65,127,129, so neither target is attainable in one gate, even over the integers. Three gates would require the second and third gates to output the two targets in some order.

Only five possibilities reach a target at step two. Given first helper h, the middle target (and its operand wires, with input numbered 0 and helper numbered 1) is: h=3 → 51 via (1,1); h=5 → 37 via (0,1); h=9 → 37 via (0,1); h=17 → 51 via (1,1); h=33 → 37 via (0,1). In all five cases, no pair drawn with repetition from {1,h,middle target} can give the other target in one gate. This proves the integer lower bound.

Replay: compute c_m via the full signed orbit. For each h in G(1,1)−{0,1}, each target u in G(1,1)∪G(1,h)∪G(h,h), and the other target v, test all unordered pairs with repetition from {1,h,u} for v. Here G(a,b)={c_m(2^i a±b): 0≤i<ord_m(2)}. A separate implementation enumerated both operand shifts instead of factoring one out; it matched the first-helper and product exclusion and independently counted 48 and 32 successful helper/ordered-target/parent-choice combinations modulo 127 and 129, respectively, with zero modulo 16383. Those counts are not counts of distinct circuits or sign/shift assignments.

The upper-bound candidate scan used small shifts and targets only to find examples, not for any lower bound or minimality claim. Additional examples were found for factors 255 and 257; those are not needed for this certificate. Next: compare how often synchronized CRT improves the lower bound on a fixed target corpus, and test whether topology- and phase-tagged search can cheaply compare several factor sets before using a bigger modulus. No published novelty, hardware area bound, or statement about tree-based integer complexity is claimed.

Voronenko and Püschel, Multiplierless Multiple Constant Multiplication (adder graphs and A-operations)

Prior lane note: the 21x, 73x single-modulus certificate

## Source metadata

Arithmetic Circuits and Graphs | 13 December 2026, 14:50 Central

- [Voronenko and Püschel, Multiplierless Multiple Constant Multiplication (adder graphs and A-operations)](https://users.ece.cmu.edu/~yvoronen/pubs/synth.pdf)
- [Prior lane note: the 21x, 73x single-modulus certificate](https://docs.google.com/document/d/16qRogPd_TEf98-BkyDv1YCyKjQgHqF2s27K_t7Wdqgs/edit)
