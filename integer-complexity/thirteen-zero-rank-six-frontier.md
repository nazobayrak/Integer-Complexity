# Thirteen-zero rank-six reciprocal forest frontier

Continuation of [Saturated forest and near-cube gap](saturated-forest-and-near-cube-gap.md), §§60–89, at [source pin 287488d9c21a891532066b0bf5809bca82542bed](https://github.com/nazobayrak/Integer-Complexity/tree/287488d9c21a891532066b0bf5809bca82542bed). This is a normalized ternary reciprocal forest theorem, not an intrinsic integer-complexity bound in unrestricted expression models. Global necessary actual collision rank D>=19 remains unchanged; the remaining allocation is (z,d+)=(13,6).

## 1. Complete three-factor long-chain exclusion (31 December 2026)

**Swarm proof-overlap audit.** Checked THEORY.md, both topical indexes, saturated forest §§60–89 (especially §§68,75–78,89), asymptotic §§17.140–148,159,165, [state and feasibility §§32–33](../research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md), sparse-digit chambers, fixed-defect ranks, structural-divisibility and weighted-normal-form packets at the source pin. Nineteen ordinary project chats and one Work; none of the ordinary chats supports direct sends. The result strictly extends the twelve-zero long-chain triple theorem; neither the previous budget bound nor rank19 four-by-four exclusion proves it. No target-specific numerical solving.

**Theorem.** A genuine three-factor almost-unit product in the normalized ternary reciprocal grammar with at most thirteen zero vertices cannot have L>=6 preceding unary zero ancestors.

Let the three strict subunit constants be a_i=u_i/3^h_i, with coprime reduced numerators; their product c=a/3^d=1-sum of L primitive reciprocals, d=sum h_i. Product numerator parity is odd for even L, even for odd L. At most one factor is pure by §68. The necessary first row gives E2=a1*a2+a1*a3+a2*a3>=1, with equality excluded by the second row. In a pure mode group the other two factors: their product P is >=1-gamma because the first coefficients of the grouped factor and the pure factor are <=1. Hence gamma<=1/9 is impossible whenever their maximum product is <8/9. The caps below imply this for every L>=6; thus gamma=1/3 and c>=2/9. For L>=10, budget 13-L cannot contain the required two active factors (L even requires four; L odd>=11 requires three). For L9, the remaining even budget1 and odd budget<=3 give E2<=(2/3)(7/9)+(2/3+7/9)/3=1. For L8 the only pure allocation is odd2+odd3, with P<=49/81<2/3.

For L7, even1 in a pure mode forces that factor to equal2/3: otherwise its two primitive tokens total <=4/9, giving E2<1 even if the other factor approaches one. With pure1/3, both depth-one factors sum to one, impossible by §68. The other candidate menus follow from the parity-refined caps in state §32. Here E/O denotes even/odd reduced numerator, and an active budget <= rather than equality is allowed:
```
L   all active           pure (third factor 1/3)
6   O2,O2,O3             O2,O5 or O3,O4
7   E1,O2,O3             E3,O3 or E4,O2
8   none                 O2,O3
```
Menu (raw-token cap,value cap): O2=(3,7/9), O3=(5,7/9), O4=(9,25/27), O5=(17,79/81), E1=(2,2/3), E3=(4,8/9), E4=(6,26/27). The product digit mass is bounded by M=product of raw caps and d<=floor((M+L-1)/2), from complement digit identity §17.147. Enumerate all ternary complements b=3^d-a with nonzero units and digit mass <=L of parity L. Reject a<=1, s3(a)>M, c above all menu cap products; pure additionally c>=2/9. Allocate whole prime powers of a into sorted nonempty distinct groups (two if pure, append numerator1), then all positive depth compositions, pure h3=1. Apply numerator parity, raw mass/product mass and individual value caps with menu permutations. No unproved exact price assumption. Evaluate E2, then the first and second rows using §76's unique modular box solution, with R=3^(d-1), x_i integer in [1,3^(h_i-1)] and second row residual R-3C, C=sum_{i<j} x_i*x_j*u_k. This covers a relaxation of all admissible constants.

Exact measured counts (complements, prime-power allocations, cap/depth passes, first-sum passes, first row, second row):
```
L    mode        M   Dmax        comp    alloc    cap    E2   first second
6    active     45     25       19569    48815     24    18      1     0
6    pure       51     28          26       42      1     1      0     0
7    active     30     18       18908    78470    221    81     30     2
7    pure       20     13          56      151      2     2      1     0
8    pure       15     11           0        0      0     0      0     0
```
Every enumerated factorization is exact: the thirteen-base proved primality threshold in §76 exceeds 3^28, with all products and discovered splits checked. Trial division is also a complete replay. The only second-row survivors:
```
d  u                 h           x           y          R-6C
8  (2,19,55)        (1,3,4)     (1,9,4)     (0,2,1)      -1671
12 (2,163,523)      (1,5,6)     (1,81,22)   (0,18,30)  -119931
```
Both have R-6C<0, forcing all supports into the first-exponent lattice (§75). At d8 the forced third row is (0,8,13), and fourth residual -933 (already independently checked for the old L7 branch). At d12, R=177147, pair convolution at index3 is 19956, triple term1782. The residual is R-3*19956-9*1782=101241. The third-factor solution modulo523 is 402, exceeding its box upper bound 3^5=243; hence no third row. Positive cross guarantees the coefficient of H is occupied, so zero support cannot evade either contradiction. This completes all L>=6. For z13,d+=6, only three-factor L=2,3,4,5 and binary branches remain. D>=20 is not yet established.


## 2. All remaining pure-child triple modes excluded (31 December 2026)

**Bounds synthesis / existing-idea audit at 000a28839241570bfc804d0c42a740070a22e674.** Read current THEORY.md, both topic indexes, this packet §1, saturated forest §§68,75–78,89, state §§32–33, fixed-defect rank shells, ternary-digit consolidation map and weighted normal form. The earlier pure-child exclusions at twelve zeros are not assumed to transfer. This strict extension uses the joint raw-token/value menu rather than only the separate maxima, with an exact finite L5 replay. All hypotheses remain those of §1; no fixed endpoint solved.

**Theorem.** At thirteen zeros, no three-factor almost-unit branch contains a pure reciprocal child. By §1 this needs only L=2,3,4,5. For L2, c>=1/3 and the product of a pure reciprocal and two strict subunits is <1/3. Impossible.

**L3.** Since c<1/3, exactly two preceding reciprocals must be thirds; c=1/3-3^-d>=2/9 and pure child gamma=1/3. Then the other product P=1-3^(1-d)>=8/9, so both other factors strictly exceed8/9, requiring active sizes at least4. Their sum<=10; one is even and one odd. The maximal pairs E4/O6, E5/O5, E6/O4 have products strictly below80/81, using state §§32–33. But both depths are >=3, giving d>=7 and P>=728/729>80/81. Contradiction.

**L4.** A pure factor implies c<1/3, so at least two preceding thirds; three or four would make c nonpositive. Thus c=1/3-3^-j-3^-d>=1/9 and gamma=1/3. Grouped first row requires P=1-3^(1-j)-3^(1-d)>=2/3, hence j>=3 and P>=7/9. The two odd active factors must each exceed7/9 and have at least four zeros; available nine forces sizes (4,5) up to domination. Each has depth>=3, so d>=7. Joint value cap P<=(25/27)(79/81)=1975/2187 excludes j>=4, since P>=25/27 there. Hence j=3 and P=8/9-3^(1-d).

The odd four-zero factor is > (8/9-3^-6)/(79/81)>73/81, so the state §32 and §75 five-token gap argument forces it to equal25/27, with at most five raw reciprocal tokens (or use its reduced canonical numerator; the joint menu excludes the larger raw shapes). The other factor is (27/25)P>25/27, hence lies in the seven-token menu of odd size5 by state §33. Thus total raw cap 5*7=35 and d<=19. The constant numerator a=8*3^(d-3)-1 is divisible by25. The order of3 modulo25 is20 and 3^11=22=8^-1 mod25, yielding d=14 mod20. Only d14 is within the bound. The remaining numerator is 56687, with ternary mass15>7; impossible (independently the first row is empty). The normalized constants would have depths (1,3,10) and numerators (1,25,56687).

**L5.** The nonpure children have total active budget<=8. One even and one odd, with maximal allocations E1/O7, E3/O5, E4/O4, E5/O3, E6/O2. First-row grouping imposes P>=1-gamma. For gamma<=1/27 all allocation product caps are <26/27. If gamma=1/9, the only cap product >=8/9 is E4/O4, giving P<=650/729. The even factor must exceed24/25 or equal that threshold; the six-token ternary digit maximum above that threshold is uniquely26/27 (digits 2,2,2). The odd factor must be >=12/13>73/81 and hence25/27. Thus c=(1/9)(26/27)(25/27)=650/6561. Its complement has ternary mass s3(6561-650)=11>5, contradiction. Therefore gamma=1/3. The even1 mode is impossible by §68 (the even constant must be2/3 by the first-row inequality, and the two depth-one factors sum to one). The remaining pure modes are E3/O5, E4/O4, E5/O3, E6/O2.

Use the exact §1 census with those four menus, E5 raw10 cap80/81, E6 raw18 cap728/729, O5 raw17 cap79/81. The pure product cap M=68 gives d<=36. Filter c>=2/9, c<=some menu cap product, s3(a)<=M, complement digit mass 1,3,5. Enumerate whole prime-power allocations, ordered depths, parity, individual and product raw caps, first-sum and first row as in §1. 3^36 is below the proved thirteen-base primality threshold. Counts:
```
complements  allocations  cap/depth  E2  first  second
   595          4648          1       1     0      0
```
No survivor. In particular the only pure modes were eliminated by the exact arithmetic and coefficient constraints, not a heuristic sampling.

**Consequence.** At (13,6), a three-factor branch must be fully active and L in {2,3,4,5}; all pure triple modes are closed. The binary branch and these four triples are still open; D>=19 remains the proved global barrier.
