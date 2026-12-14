# Frontier k=135: conditional even-descent and certified divisor screens
12 December 2026 | Independent local attack on the smallest remaining pure-power exponent.

## Scope
Drive's START HERE, first-counterexample.pdf, certificate paper, pure-rows.csv and divisor-DAG summary were read. The current project reports equality through k=134; that anchor was not independently replayed here. DAG v10 and the newly uploaded v11 targeted package were examined. V11 improves two individual unit-branch paths (lower bounds 268 and 269), not the global product bound. This attack deliberately focuses on other exterior corrections, especially even corrections. No literature priority or whole-exponent equality is claimed.

Let N=2^135 and suppose it is the smallest pure-power failure, with C(N)=270-e, e>=1. Any optimal product root contradicts smaller-power equality. Flatten the top additions. Every binary grouping has smaller value <=108 by exact maximum-value growth at budget 269 (<=81 at budget 268). Consequently a unique dominant summand B>N*2/3 exists: otherwise some subset has value in [N/3,2N/3], contradicting the width bound. Group all other summands into A=N-B; the dominant summand B is a product (it is not a unit or a top addition). Its factors can be flattened into additive-root atoms. All subexpressions and all proper subproducts of such atoms are optimally priced, since replacing one with a cheaper formula would contradict optimality of N. The grouped correction A is optimal too.

## Mathematical screen
1. For leaf cap t and residue r mod m, compute exact maxima for unrestricted, additive-root and nontrivial product-root expressions. The recurrence uses monotonicity and residue arithmetic; maximum representatives suffice for both + and *. Multiplication by 1 can be removed in an optimum. All residue tables used in the main result were compared byte-for-byte against an independent exact-length recurrence with full ordered splits and arbitrary-precision integers.
2. For any value f with putative additive budget t, larger child >=ceil(f/2), so its cost >=j=min{l:M(l)>=ceil(f/2)}. The smaller child is <=M(t-j), and every such child a whose complexity is known requires C(a)+L(f-a)<=t. If no a passes, reject t. If the required width exceeds the exact small table, stop weakening the bound rather than rejecting. Exact small complexities through 2000 are recomputed using every additive pair and every factor pair. L is the maximum of growth and residue lower bounds. This strengthens root-conditioned labels without an unverified defect catalogue.
3. Construct upper bounds U(d) by base-2 through base-32 Horner formulas and the minimum of all known divisor-pair products. Use U(1)=0 only to omit a product factor; a literal summand 1 costs 1. For any proper group of atoms with product d, their total cost is C(d)<=U(d) by optimality.
4. If 2^j divides both A and displayed group product d, divide A and d by 2^j, keeping all other factors. Rewriting to the smaller dyadic power yields the necessary cap on the group's cost c:

   c <= U(d/2^j)+2j-e-C(A)+C(A/2^j).

   This is the previously developed dyadic group descent (DAG v3), applied here with newly computed upper bounds and fully certified factorizations. It is valid for the whole product B too. For an actual failure saving at least e, the same cap with e is necessary. Use only the smaller-exponent anchor; do not insert this conditional cap into an unrestricted lower-bound cache.
5. On the complete divisor lattice of B, omit the direct 1->B edge. A path represents the multiset of flattened additive atoms. Use additive lower labels L_+(f), reject edge if L_+(f) exceeds its cap, and reject prefix d if the accumulated lower cost exceeds its cap. Include the unrestricted constructive upper bound U(d) in the cap for proper groups. Every actual cheapest failing path survives this necessary test: by induction its lower-price prefix dominates the graph's minimum retained prefix, and the actual group price is no less than its lower-price prefix. Therefore if no retained path has cost <=270-e-C(A), the branch is impossible. The graph lower price is conditional on this hypothetical failing optimal tree, not a general claim about C_times(B).

## Main certified results
Twelve fully cross-checked moduli: 11,13,17,19,23,25,31,37,49,64,81,121. All use cap 269. The exact width 108 gives 80 growth candidates; 42 survive the modular product screen for e=1. At e>=2, width 81 gives 60 candidates and 27 survivors. Moduli 81 etc already appear in the older 24-modulus scan, so this is a standalone replay, not a claim of new modular exclusions over that scan.

All 20 reported factored branches have complete prime factorizations verified recursively by exact Pocklington witnesses (or trial division below 100000). The table and graph were replayed with the independently generated residue tables. Sixteen of the 42 e=1 survivors are excluded for any positive saving:

A = 16,22,23,24,25,27,28,29,30,33,35,38,40,45,48,54.

Four additional tested exteriors exclude saving >=2 but not saving 1: A=12,19,21,26. A=21 was already eliminated more strongly by v5. Several other exclusions may overlap earlier archived work; no claim they are all new to the project.

Notable cases (all costs below refer to the displayed dominant product and are conditional where descent is used):

| A | C(A) | Plain path bound | Conditional path bound e=1 | Required to exclude |
|---:|---:|---:|---:|---:|
|16|8|259|263|262|
|22|10|259|260|260|
|24|9|259|262|261|
|28|10|259|260|260|
|30|10|259|261|260|
|40|11|259|261|259|
|54|11|259|260|259|

A=45 has B=43556142965880123323311949751266331066323 prime, verified by Pocklington. No nontrivial product root exists. A=37 has a promising factor-based numerical bound 260 vs threshold 259, but the large prime factor's Pocklington proof failed to complete; this branch is not certified here. Other incomplete factorizations and lattice caps are not rejected.

Combining only the new cross-checked screen and the v5/v6 recorded A=9,15,21 exclusions leaves the following 23 exterior values to investigate for a saving >=1:
1,2,3,4,5,6,7,8,10,11,12,13,14,17,18,19,20,26,32,34,36,37,42.
For a saving >=2, 16 remain under the same combination:
1,2,3,4,5,6,7,8,10,11,13,14,17,18,20,32.
These are conservative lists from the stated sources, not a merged audit of all historical branches. In particular the older A=9,15,21 certificates were read, not replayed here.

## Next mathematical refinement: overlapping upper cuts
For a candidate partition with atom prices x_i, every nonempty proper subset S satisfies sum_{i in S} x_i<=U(product_S), and every subset divisible by an allowed power of two satisfies the dyadic descent cap above. These are upper constraints, complementary to v11's overlapping unrestricted lower constraints. For each path, test integer feasibility under total budget with both families simultaneously. If x_i>=L_i, subtract L_i to obtain nonnegative integer excess variables; each subset has a lower deficit and an upper slack. A negative upper slack rejects immediately, and a lower deficit exceeding its upper slack also rejects. Enumerating weak compositions of the remaining small slack provides an exact feasibility check for this relaxation. It is stronger than checking just prefix caps or only disjoint lower cuts, but it is not a decision procedure for actual formula existence. No new result from this unimplemented full-subset optimization is claimed. For e=1 prioritize A=37's prime proof, A=12's remaining leaf, then A=19,26,32 and the difficult unit branch. Mixed a=78 remains untouched in this pass.

## Reproducibility
ZIP contains the fixed-width recurrence, separate arbitrary-precision reference, factor proposals, recursive prime certificates, replay.py and logs/results. Both recurrences use the same proven maximum-value recurrence but different length and integer representations. Run:

    g++ -O3 -std=c++17 residues.cpp -o residues
    ./residues 269 11 13 17 19 23 25 31 37 49 64 81 121 > fast.txt
    g++ -O3 -std=c++17 reference.cpp -o reference
    ./reference 269 11 13 17 19 23 25 31 37 49 64 81 121 > ref.txt
    cmp fast.txt ref.txt
    python replay.py ref.txt

Exact identical SHA256 of the completed 12-modulus tables: cd950583a24e0b2f077ffc8412dfe0d81b613e773aff1db0fbbdfdee864525cc. The longer 14-modulus reference run timed out during modulus 125; we deliberately restrict the main proof to the 12 completed moduli. A 14-modulus optimized run produced identical final classifications. The prime search script uses SymPy/GNU factor as proposal generators only; replay needs neither and validates exact certificates. No prior files have been overwritten.
