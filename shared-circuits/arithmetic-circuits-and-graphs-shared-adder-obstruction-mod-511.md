# A modular certificate that 21x and 73x cannot share an adder

Result. In the unbounded integer shift/add/subtract model, each of 21x and 73x separately needs two add/subtract gates, but producing both from x needs four. Three gates fail for a joint reason, not just because each output individually needs two. This does not assert novelty within multiple constant multiplication, or a bound for bit-truncated or nonlinear hardware.

Model and context. Inputs are x and its shifted copies. A gate adds or subtracts shifted copies of two available signals (possibly the same signal twice). Intermediate signals may be reused, signs and power-of-two shifts are free, and cost counts only the add/subtract gates. This is an adder-graph model; see Y. Voronenko and M. Püschel, Multiplierless Multiple Constant Multiplication, model and A-operations (https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf). It is not integer complexity counted by leaves and not the cotree realization in the project's graph-theory note (https://docs.google.com/document/d/1jkh0NvPJNCTf_Jzxg-gzF9N0wz7cA7Pt/edit).

Four-gate witness. Compute 3x=(x<<1)+x, then 21x=(3x<<3)−3x. Separately compute 9x=(x<<3)+x, then 73x=(9x<<3)+x. The two outputs are therefore individually at most two and jointly at most four.

Modular quotient and soundness. Work modulo 511=2⁹−1. Reduce a residue to the smallest representative c(a) of its orbit {±2^i a mod 511 : 0≤i<9}. A state is a set of the nonzero orbits already available. Up to free signs and shifts, a gate using representatives a,b yields c(2^i a+b) or c(2^i a−b), for i=0,…,8. To see this, factor the second operand's signed power of two out modulo 511; inverses are powers in the same orbit. Zero need not be kept: a gate using zero only returns an old orbit. Repeated orbits can also be omitted without reducing the reachable states, because shifted and signed operands are free in the quotient. Thus any circuit with at most g gates maps to a modular state path of at most g effective steps. A modular miss is a rigorous lower bound even for unrestricted shift sizes; a modular hit is not an integer witness.

Certificate table. The input orbit is 1, and the six distinct new first-gate orbits are 3,5,7,9,15,17. The targets are distinct canonical orbits 21 and 73 and neither is among those first-gate orbits. A three-gate solution would have to use its second and third gates for the two targets in some order.

First gate h | Targets possible as second gate from {1,h} | Can the other target be produced as third?

3 | 21 | no

5 | 21 | no

7 | 21 | no

9 | 73 | no

15 | neither | not applicable

17 | 21 | no

To reproduce every entry, form A(S)={c(2^i a±b): a,b∈S, 0≤i<9}. Obtain the middle column from the intersection of A({1,h}) with {21,73}. For an allowed second target b, obtain the last column by testing the other target in A({1,h,b}). This is an exhaustive integer-residue calculation with no float or shift cutoff. With the witness, it establishes four exactly. By contrast, the earlier (45,75) example needs three and can share 5x; its lower bound can be read off from the first-gate exclusion alone.

Search limits. A bounded exact-construction search enumerated shifts 0…14 to propose two-gate witnesses; that cutoff was used only to discover upper bounds. The rigorous lower search used all modular shifts via the quotient. In the same bounded candidate scan neither mod 127 nor mod 255 produced this kind of joint obstruction; mod 511 did. This does not establish smallest modulus or smallest target pair globally. Next: compare paired orbits taken modulo a product against separate modular tests, retaining exact relative-shift compatibility; try to find a target pair that escapes both individual moduli but is excluded by their product.
