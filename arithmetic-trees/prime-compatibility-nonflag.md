# Prime compatibility is not a flag complex — exact ternary interaction
Recursive Arithmetic Geometry research supplement

## Archive integration and scope
The Drive checkpoint `recursive-arithmetic-geometry-XVII-2026-12-12.md` already proves weighted joint resource additivity for the first four primes and records the open flag-complex and coalition questions. `robustness-facets-and-fully-robust-complexity-2026-12-12.md` and `inverse-precision-duality-2026-12-12.md` distinguish unit-weight robustness, weighted precision, and numerical complexity. The present result resolves the flag question negatively, with an exact weighted body for P={2,7,29}. It does not resolve the general coalition conjecture, ordinary power complexity, or publication priority. Chapter XXIX's common-link invariant and the hierarchical precision interface obstruction are separate ordinary-complexity directions; no inference from weighted precision to ordinary valuation is made here.

## Definitions
A positive read-once formula T has one variable per leaf, support S_T, and incidence c_T(I)=#{alpha in S_T: I subset alpha}. With nonnegative real weights w_i, let E=sum w_i, B_p=min_{nonempty I, p not dividing c_T(I)} w(I), D_p=min_{I, p not dividing c_T(I)} w(I), U_p=min_I (w(I)+v_p(c_T(I))), with v_p(0)=infinity. D_p=B_p for p|V(T), zero otherwise, and U_p<=D_p. Define the compatibility body B_P={c>=0: sum c_p D_p(T,w)<=E(T,w) for all T,w}. A prime set is fully compatible if (m(p)) belongs to B_P, where m(p)=min_{p|n} C(n).

## Exact theorem (computer-assisted finite certificate)
For P={2,7,29},

B_P = { (x,y,z)>=0 : x<=2, y<=6, z<=11, x+y+z<=18 }.

Every pair in P is fully compatible but P is not. Thus the compatibility simplicial complex is not flag. The universal weighted precision expenditure for nonnegative integer demands (a,b,c) is exactly

M(a,b,c)=2a+6b+11c-min(a,b,c).

The same formula holds for real targets with real weights, and the integral formula also equals the unit-weight robustness cost. This result is a strict three-prime interaction, not a pairwise discount. In particular at unit demands the cost is 18, vs. sum of singleton costs 19 and no pairwise savings.

Proof, upper restrictions: enumerate attainable values by exact supplied leaf count L<=11, starting S_1={1}, S_L=union_{i=1}^{L-1}{a+b,ab:a in S_i,b in S_{L-i}}. Minimum leaf budgets for multiples of 2,7,29 are respectively 2,6,11; the only multiples at these minimum budgets are 2,7,29. Largest attainable values at strictly smaller budgets are 1,6,36 respectively. A witness for 29 is 2+3^3, cost 11. The expression 406=1+5*3^4=2*7*29 costs 18 and has D_p=U_p=1 at uniform unit weights for all three primes: the literal leaf at the additive root has incidence 1, and all nonempty monomials have cost at least 1. Therefore x+y+z<=18. These are necessary restrictions.

Proof, lower restrictions: the only coordinatewise maximal vertices of the displayed box truncated by x+y+z<=18 are (1,6,11),(2,5,11),(2,6,10). Each admits a universal integral packing of prime witnesses (finite verification below). A witness is a nonempty set I with p not dividing c_T(I); its cost is at least B_p. A packing consists of witnesses labeled by primes, all disjoint on original leaves. If a packing has multiplicities (x,y,z) on the primes dividing the endpoint, then E>=x D_2+y D_7+z D_29. Convexity and downward closure complete the exact body. Pairwise maxima are projections of the three certified vertices (respectively 2,6; 2,11; 6,11), also independently tested.

## Finite certificate and reproducibility
Use the [shared-capacity prime-witness fixed-point theorem](prime-fractional-compatibility.md#1-main-theorem-finite-computer-assisted-proof) with per-leaf capacity q=1, cap vector u and modulus 406. Its sum/product transitions, downward intersections and structural induction specialize exactly to terminal-disjoint witnesses here. Store the downward sets as F_r[i,j], the maximum third coordinate or -1. Initialize residue 1 to total multiplicity <=1, all others to the full cap box, then intersect with every residue-pair transition to stationarity. Test u restricted to the primes dividing r for each residue. This is a sufficient universal packing certificate, not a completeness assertion about all feasible coefficient vectors. The original repeated induction remains [in the input snapshot](https://github.com/nazobayrak/Integer-Complexity/blob/c41e53d7827ea7552d7e40139620bc824f3b0fd0/arithmetic-trees/prime-compatibility-nonflag.md); the nonflag witnesses and independent verification below are unchanged.

Compile `g++ -O3 prime_triple_certificate.cpp -o cert`. Run `./cert 2 7 29 1 6 11`, `./cert 2 7 29 2 5 11`, and `./cert 2 7 29 2 6 10`. All pass in five sweeps, retaining respectively 59909, 67357, 71278 guarantees. Full caps (2,6,11) fail at residue zero, but the explicit witness 406 independently proves invalidity. Separate pair verifier returned passes for (2,7), (2,29), (7,29). This is a finite computer-assisted induction, not a hand verification of all transitions or formal proof assistant certification.

## Universal cost and higher interaction
Lower bound: each of the three maximal vertices supplies the corresponding linear expenditure bound for U. Max of these is 2a+6b+11c-min(a,b,c). Upper bound for integral targets: use min(a,b,c) copies of 406 and the remaining prime blocks. Products add U. All blocks have unit weights and supplied precision exactly one at relevant primes. For real targets, use the same allocation with real multiplicities implemented as finitely many block copies with uniform weights in (0,1], since for such a block U_p(t)=t at its designated primes and zero at other selected primes. Thus real cost also attains the formula. At integral targets the construction endpoint is 2^a 7^b 29^c, so the formula also gives the minimum fully robust exact-endpoint cost. It says nothing about the ordinary minimum complexity of these endpoints.

At unit targets the third Möbius interaction f(P)-sum_pairs f(pair)+sum_single f(single)=18-(8+13+17)+(2+6+11)=-1. This rules out any description of full compatibility by a graph of pairwise compatible primes. The example itself is consistent with the general coalition body conjecture (all nonempty subset inequalities sum_{p in S} c_p<=m(prod S)); that conjecture remains open. The next goal is to find or exclude a facet with genuinely non-binary primitive coefficients (at least one coefficient >1), beyond subset-sum inequalities.

## Discovery audit
Exact ordinary complexity DP through 10000 was used to screen triple candidates for a strict triple discount without a pair minimum-multiple discount. This screen alone cannot prove weighted pair compatibility; the independent fixed-point certificates above supply the missing proof. The first candidate was 406. Other candidates are not claimed verified here. No older Drive file should be overwritten. No new power-of-two certificate or publication-priority claim.
