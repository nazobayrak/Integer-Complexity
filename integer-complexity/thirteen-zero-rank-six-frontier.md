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


## 3. Complete length-two triple closure by joint token gaps and modular divisibility (31 December 2026)

**Literature and overlap audit at 0e51b461713405979e5a39a57f0fa35807382313.** The current THEORY.md, both topic indexes, §§1–2 of this packet, saturated forest §§68,75,78,89, asymptotic §§17.140–148,159,165, state §§32–33, fixed-defect rank shells and sparse-digit chambers were checked. Section 75 closes L2 at twelve zeros, not the (2,4,5) allocation here. This is a strict extension. Published [Altman, Representing Numbers of Bounded Defect](https://arxiv.org/abs/1603.06122) gives finite low-defect polynomial representations, whereas [Altman and Arias de Reyna, Stability and self-similarity](https://arxiv.org/abs/2111.00671) establishes asymptotic behavior for substantial low-defect polynomials; [Altman and Zelinsky, Numbers with Integer Complexity Close to the Lower Bound](https://arxiv.org/abs/1207.4841) gives intrinsic bounded-defect classification and counting. None of those conclusions supplies the specific finite reciprocal-constant exclusion proved below. The supplied normalized forest grammar is an additional hypothesis, not a replacement for intrinsic defect classification.

**Theorem.** No normalized ternary three-factor almost-unit branch at at most thirteen zero vertices has two preceding unary zero ancestors.

By §2 all factors must be active. L2 forces all reduced numerators odd with minimum active budget2; sum of active sizes<=11. The maximal sorted allocations are (2,2,7),(2,3,6),(2,4,5),(3,3,5),(3,4,4). Except (2,4,5) and (3,4,4), two factors have odd size<=3 and constants<=7/9; then c<49/81<17/27. The only possible two-primitive complement in this range with d>=2 is5/9 of depth2, incompatible with three positive depths. In the remaining allocations the product cap is <7/9, and thus one of the two outer reciprocals is1/3, giving c=2/3-3^-d. Depth3 would force all three depths1, all odd numerators1, impossible for c=17/27. Hence d>=4.

The small odd factor (size2 or3) has constant strictly greater than (2/3-3^-4)/[(25/27)(79/81)]>19/27. By the small three-token gap (§68) it is exactly7/9. Therefore 7 divides 2*3^(d-1)-1; order6 of3 modulo7 gives d=5 mod6, d>=5.

For (3,4,4), both other factors strictly exceed (2/3-3^-5)/[(7/9)(25/27)]=161/175>73/81 and are therefore both25/27 by the odd4 joint cap and §75 gap. Their equal reduced numerators contradict pairwise coprimality.

For (2,4,5), let beta be the odd4 factor. Its constant is strictly greater than (2/3-3^-5)/[(7/9)(79/81)]=483/553>23/27. The joint menu in state §32 implies raw cap5 (the other odd4 shape caps are23/27 and17/27). A canonical ternary fractional digit expansion with odd mass<=5 and value>23/27 must start with digits 2,2: starting 2,1 has maximum23/27 with the remaining two digits/tokens; starting below 2,1 is smaller. Its remaining odd digit mass is exactly one. Thus beta=8/9+3^-h, h>=3, reduced numerator u=8*3^(h-2)+1.

The odd5 factor gamma exceeds (2/3-3^-5)/[(7/9)(25/27)]=161/175>23/27, so its raw cap is <=9 by the joint menu in state §33 (cap for raw>=11 is <=23/27). Consequently the product raw cap is M=3*5*9=135, and complement identity yields d<=floor((135+2-1)/2)=68. Its depth k=d-2-h>=1 forces 3<=h<=d-3.

It remains only to test a direct, exact integer divisibility condition: the independently reduced coprime numerators7 and u must have product dividing a=2*3^(d-1)-1. This test is stronger than any coefficient row is needed here. The following standalone arithmetic loop uses no factoring, primality or numerical approximation:
```js
let tested=0, hits=[];
for(let d=5;d<=68;d+=6){
  let a=2n*3n**BigInt(d-1)-1n;
  for(let h=3;h<=d-3;h++){
    let u=8n*3n**BigInt(h-2)+1n;
    tested++;
    if(a%(7n*u)===0n) hits.push([d,h]);
  }
}
if(tested!==330 || hits.length!==0) throw Error("unexpected L2 candidate");
```
Measured **330 exact pairs, zero hits**, even without imposing any further prime/cost or support constraints. This closes L2 at thirteen zeros independently of positive skeleton shape. The only remaining triple modes are fully active L=3,4,5. Binary modes remain; no D>=20 claim.


## 4. Complete length-five triple closure by joint price caps and bounded prime-power census (31 December 2026)

**Literal-one synthesis / overlap audit at ba862b11a2c4cef08a89c902403dc150f45e51fd.** Checked current THEORY.md, both topic indexes, §§1–3 here, saturated forest §§68,76–78,89, asymptotic §§17.140–148,159,165, state §§32–33, sparse-digit chambers, fixed-defect ranks and ranked-residue windows. The old twelve-zero L5 theorem is prior; §2 excludes pure factors at thirteen zeros. This strict general structural extension rules out the remaining all-active L5 modes, not fixed target integers or unrestricted intrinsic integer complexity.

**Theorem.** There is no normalized ternary three-factor almost-unit branch at thirteen zeros with L=5 preceding unary zero roots.

The active budget is eight, exactly one even reduced numerator. The maximal allocations (even; two odd) are (1;2,5), (1;3,4), (3;2,3), (4;2,2). Use matching parity and the following cumulative raw/value menus derived from state §§32–33:
```
E1 (2,2/3); E3 (4,8/9); E4 (6,26/27)
O2 (3,7/9); O3 (5,7/9)
O4 (5,25/27),(7,23/27),(9,17/27)
O5 (7,79/81),(9,25/27),(11,23/27),(13,7/9),(17,43/81)
```
Each pair is an admissible joint upper bound, not a sufficiency assertion. For a chosen menu t with fraction upper caps A_i and raw caps T_i, the first-sum inequality implies each c_i >= (1-A_j A_k)/(A_j+A_k). Thus the product c lies between the product of these three lower caps and the product of three upper caps. Also its reduced numerator digit mass <=M=product(T_i), and complement identity entails d<=floor((M+4)/2). The global maximum M102 yields d<=53.

Enumerate d=3..53, complements b=3^d-a with nonzero units and ternary digit mass 1,3,5; use s3(a)=2d+1-s3(b). Retain if at least one menu passes product lower/upper and raw mass. Enumerate directly as units digit 1 or2, remaining positions nondecreasing between1 and d-1 with multiplicity<=2. Factor exactly; there is no threshold gap: every a is even, and for d<=52 all odd factors are at most (1274/2187)*3^52/2=1881897194072881066035591 or smaller; for d53 the only menu M>=102 uses O5 raw17 cap43/81, giving bound (602/2187)*3^53/2=2667744374015402829874629, both below the proved thirteen-base primality threshold in saturated forest §76. Factorization uses verified divisors and reconstructs the product. Allocate whole prime powers to three nontrivial bins, even first, other numerators sorted ascending. Try all eligible cap menus with permutations of odd positions. For each numerator choose least h_i^0 with u_i<3^h_i^0. At most one actual depth may exceed this minimal depth, since a larger depth gives c_i<1/3 and two such constants contradict first-sum. Hence all nonnegative excess d-sum(h_i^0) may be placed at one position at a time, a complete necessary enumeration. Deduplicate equivalent depth vectors.

Impose individual cap/raw mass plus first-sum; solve the exact bounded modular rows of §1. Exact counts:
```
complements      allocations     cap/depth    E2     first    second
  16801           654143             253      209      73        2
```
The cap/depth count uses the necessary at-most-one-excess depth restriction before testing the first sum. It is not intended to match earlier unrestricted depth-composition counts. The only second-row survivors:
```
d     u                 h            x                y               R-6C
7     (2,5,71)          (1,2,4)      (1,2,9)          (0,0,6)           -609
17    (2,19,1132789)    (1,3,13)     (1,2,447173)     (0,0,141975) -32256621
```
Both are confined to the least-exponent lattice by saturated forest §75. The d7 row is the earlier §77 residual, forced third (1,0,5) then residual -75 at fourth. For d17, R=43046721, C=12550557, third pair convolution3265425 and triple convolution894346. Third residual R-3*3265425-9*894346=25201332. Third variable congruent543952 modulo1132789, while its coefficient box is <=3^12=531441: impossible. A positive cross forces that product slot to be occupied, so absent-support relaxation cannot evade the row. There are no survivors.

**Consequence:** all thirteen-zero triple modes are now excluded except fully active L=3,4. The proof depends on the parity-conditioned joint state caps, exact coprime allocation and row uniqueness. It leaves binary configurations at (13,6) open; D>=19 remains the global proved barrier.


## 5. Complete length-four triple closure, including factorization-free high depths (31 December 2026)

**Swarm / existing-idea audit at 32dfe9555ded50fa165bb5748f60ed3b8b927d77.** Rechecked all 19 ordinary project chats and one Work (zero eligible sends), THEORY.md, both topic indexes, this packet §§1–4, saturated forest §§68,75–78,89, asymptotic §§17.140–148,159,165, state §§32–33, sparse-digit chambers, fixed-defect ranks and structural reconstruction. Strict extension of the twelve-zero L4 result. The large-depth part is a direct sparse-numerator divisibility proof rather than unverified factorization past a primality threshold.

**Theorem.** There is no three-factor almost-unit normalized ternary product with thirteen total zero vertices and four preceding unary zero ancestors.

Pure cases are §2. Every reduced numerator is odd; active budget nine and minimum active odd size2 give maximal allocations (2,2,5),(2,3,4),(3,3,3). The joint menu is §4's O2–O5, all permutations. Product raw cap at most153 gives d<=78. Use the §4 product lower/upper and digit mass filters with L4, nonzero units and complement mass2 or4. For d<=52, exact prime-power binning and depth excess/first-sum/rows as in §4 gives:
```
complements  allocations  cap/depth   E2   first  second
   2197         16181         11      11     1      0
```
Every actual prime assertion was within the proved thirteen-base threshold and every divisor/product checked. No large unverified primality assumption is needed for the remainder.

### Direct high-depth digit enumeration

At d>=53, s3(a)>=2d-3>=103. Thus for (2,2,5) both small factors must have canonical digit mass3 and the other is in O5 raw13/value<=7/9 or raw17/value<=43/81. For (2,3,4) the first two must have canonical mass3 and5 respectively; the third is in O4 raw7/value<=23/27 or raw9/value<=17/27. For (3,3,3) each canonical mass is5. This follows because s3(a)<=product s3(u_i), using digit masses of each reduced numerator, and all menu raw limits. The maxima for d in the three families are respectively 78,69,64 (floor((M+3)/2) for M153,135,125).

For a four-reciprocal complement at d>=53, c>=2/9-3^-d: at most two thirds can precede a strict positive complement; with exactly two thirds the other two reciprocals are <=1/9 and the smallest term is3^-d since a is reduced. With fewer thirds the bound increases. Every small factor considered below is strictly >1/3, since its value is at least c divided by the product of the other caps. The largest relevant product in the high menus involving a small factor is (7/9)(23/27); (2/9-3^-53)/[(7/9)(23/27)]>1/3. This justifies limiting the three-token numerator menu to a superset with constant>1/4 and the five-token menu to constant>1/3.

Let A be the list of canonical reduced odd numerator/depth states (u,h) with mass3, h<=76, 1/4<u/3^h<=7/9. It has 2926 states. A can be enumerated as u=3^(h-i)+3^(h-j)+1, 1<=i<=min(2,j), j<=h, retaining u>1, u<3^h, u%3!=0, canonical digit mass3, and the stated value limits. If no digit occurs in positions1,2, the constant is <=3/27<1/4, so this is complete. For mass5 with constant>1/3, its canonical first digit is nonzero (even the largest five-token word without a first digit is 2/9+2/27+1/81<1/3). Let B(H) be the list of reduced odd numerator/depth states of mass5 with h<=H, 1/3<u/3^h<=7/9. Enumerate
```
u=3^(h-1)+3^(h-j)+3^(h-k)+3^(h-l)+1,
1<=j<=k<=l<=h, h>=3.
```
Exclude three identical exponents (j=k=1, j=l, or k=l=h) and enforce value bounds, reduction and u>1. This is exactly a canonical ternary word with first and last tokens, and covers every relevant mass-five state. B(67) has 907985 states; B(31) has 44486 states.

The product lower/upper and raw mass filters of §4 give 1059 high-depth complement states, allowing overlapping menu types. For each:
- For (2,2,5), enumerate both distinct-depth/numerator states from A (any ordering, pairwise coprimality, h1+h2<d). Retain a divisible by both, first state product-feasible against other caps. Compute third numerator v=a/(u1*u2), depth k=d-h1-h2. Require nontrivial strict reduced value and coprime numerator, then third canonical mass, corresponding joint value cap and product mass.
- For (2,3,4), take the first state in A, second in B(67), using the same direct tests. The degree bound d<=69 ensures this covers all possible positive depths.
- For (3,3,3), sort by depth, enumerate first in B(31) with h1<=floor(d/3), second with h1<=h2<=floor((d-h1)/2), then compute third. Require all coprime, strict subunit, canonically bounded. The middle depth never exceeds31.
Any remaining state would face the usual E2 and exact coefficient row test.

Measured counts (menu-specific complement states, first divisors, coprime exact strict product tuples before final third cap test, third-cap passes, E2 passes, first rows):
```
allocation    comp   first-divisor   tuples    cap   E2   row
(2,2,5)       506         201          16       0     0    0
(2,3,4)      1022         216          43       0     0    0
(3,3,3)       702         161          10       0     0    0
```
Tuple counts can include repeated orderings of the same value with distinct menu assignments; all direct divisions and gcd checks were exact. In the first two cases the first-divisor test can compare only against compatible menu cap products; in the third compare against (7/9)^2. All 69 candidate tuples fail the last scalar price/value cap. This excludes every high-depth case, without factoring any high numerator or assuming a prime distribution.

Together with the low-depth census all L4 triple branches are gone. The only remaining triple mode at (13,6) is all-active L3. Binary modes remain, and global proved necessary rank is still D>=19.
