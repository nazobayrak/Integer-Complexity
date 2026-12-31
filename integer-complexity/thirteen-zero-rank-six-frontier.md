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
