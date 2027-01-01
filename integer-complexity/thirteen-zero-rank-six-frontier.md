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


## 6. Complete length-three triple closure by order, carry loss, and sparse canonical numerator states (31 December 2026)

**Exact structural algorithm / overlap audit at e676bf988ea2f5495f501e30f4177eb97e7c1c81.** Checked THEORY.md, both topic indexes, this packet §§1–5, saturated forest §§68,75–78,89, asymptotic §§17.140–148,159,165, state §§32–34, sparse-digit chambers and fixed-defect ranks. The twelve-zero L3 result is prior and only covers a smaller menu. This strict extension combines odd-prime order, canonical digit mass (not only expanded raw count), the new carry-free star machinery and exact factorization-free enumeration. All statements here use the normalized reciprocal grammar and are independent of fixed numerical target computations.

**Theorem.** No thirteen-zero normalized ternary three-factor almost-unit branch preceded by three unary zero ancestors exists. Consequently all three-factor branches at that zero budget are excluded.

By §2 all children are nonpure active; one even numerator, two odd. Maximal active allocations (even; odd,odd) with budget ten are
```
(1;2,7),(1;3,6),(1;4,5),(3;2,5),(3;3,4),
(4;2,4),(4;3,3),(5;2,3),(6;2,2).
```
The usual joint menu caps from state §§32–33 give total c<=4550/6561<20/27 (the maximum is dominated by E4,O2,O4). If all three preceding reciprocals are <=1/9, all equal gives c=2/3 of reduced depth1, impossible; otherwise c>=20/27. Thus at least one third. Two thirds give c=1/3-3^-d, a=3^(d-1)-1. One third gives c=2/3-3^-j-3^-d, 2<=j<=d. All these constants and the following digit mass identity are exact.

### Even-one modes

With two preceding thirds, an even-one child alpha has two reciprocal tokens and alpha>c>=2/9. Thus alpha=1/3+3^-h. If h>=2 then u=3^(h-1)+1 divides 3^(d-1)-1 and the order of3 mod u is 2(h-1), by saturated forest §78. This would leave an even quotient, violating pairwise coprimality. Hence alpha=2/3, and N=d-1 is odd (the product's even numerator has exact 2-adic valuation1). No odd reduced numerator with Jacobi symbol (3/v)=-1 can divide a. This includes v congruent5 or7 modulo12. Both other active odd children have depth>=2, so d>=5. If one of them has at most two zeros, its value exceeds (1-3^(1-d))/2>=40/81. By the three-token gap in §78 its numerator is5 or2*3^(h-1)+1 congruent7 mod12, impossible. This excludes (1;2,7) without needing an odd-seven scalar cap.

In the one-third case c>=4/9 and alpha>4/9 forces alpha=2/3. If either odd child has <=3 zeros, its cap7/9 gives c<14/27, impossible for d>=3. Thus only (1;4,5) may occur, and for d>=53 the total value cap rules out j>=3. With j2, c=5/9-3^-d. The odd-four factor exceeds23/27 (compare against (2/3)(79/81)) and odd-five exceeds23/27 (compare against (2/3)(25/27)). Their joint raw budgets are therefore <=5 and <=9 respectively. Then d<=floor((2*5*9+2)/2)=46, contradiction. All high-depth even-one modes must have two thirds and even d.

For (1;3,6) at d>=53, the odd-three child beta exceeds (1-3^(1-d))/2, arbitrarily close to1/2 from below. If it has only three raw terms it is already excluded by the odd-N argument. Otherwise it has the fork form b+p*c1*c2 from state §32. The scale p must be1, as otherwise beta<=13/27. If b<=1/9, both c_i must be2/3 to meet the bound, giving beta=5/9 (forbidden numerator5); every other choice gives <=11/27. Therefore b=1/3. Both two-token children need their first token1/3, since a child with neither token there implies beta<=13/27. Write c_i=1/3+3^-k_i. If both k_i>=2, either both equal2 giving43/81 (forbidden numerator43), or beta<=121/243 < (1-3^(1-d))/2. Thus one k_i=1. The other k must be odd>=3: k1 gives7/9 forbidden; even k gives numerator5*3^(k-1)+2 congruent5 modulo12. Hence beta=5/9+2*3^(-k-1), with denominator depth h=k+1. The remaining odd-six child exceeds (1-3^(1-d))/(2*(47/81))>59/81, so its raw cap<=19 from state §33; d<=96. Check even d54..96 and odd k3..d-3, enumerating u=5*3^(k-1)+2 and testing 2u divides a; if so v=a/(2u) has depth d-1-h and must pass the O6 joint menu (11,2173/2187),(13,235/243),(19,79/81), raw mass and coprimality. **781 exact pairs, one division hit, one strict coprime tuple, zero joint cap passes.**

For (1;4,5) at d>=53, beta (odd4) exceeds (1-3^(1-d))/(2*(79/81))>1/2, and gamma (odd5) exceeds (1-3^(1-d))/(2*(25/27))>43/81, so gamma raw cap<=13. If beta is a raw9 star, its root must be1/3, scale1, and at least two children2/3: otherwise beta is bounded by max(11/27,35/81,113/243), below its required value. The third two-token child must be2/3 or4/9 (the next gives beta<=121/243). The corresponding beta values17/27 and43/81 have forbidden numerators. Thus beta has raw<=7.

If beta has canonical mass7 then the raw7 shape b+p*(two-token)*(three-token) has no carries. Product digits begin at position>=2, so value<=26/81 (two copies of each of the first three available digits, a greedy six-token bound). Thus beta<=53/81. More precisely beta>1/2 forces b=1/3 and product earliest position2 (if b<=1/9 then beta<=4/9; if product earliest>=3 then beta<4/9). Thus p=1 and both children begin at depth1. This is the same carry-free argument as state §34, here for one factor of each token size. Consequently
```
beta=1/3+(1/3+3^-l)(1/3+3^-j+3^-k), 1<=j<=k, l>=1.
```
Its reduced depth is l+k because no carries occur. The other child gamma must exceed (1-3^(1-d))/(2*(53/81))>2/3. Among O5 raw11 or13, canonical mass>=11 would imply gamma<=2/3: the raw11 shape has two active child factors and zero carries, giving a product starting at depth>=2; the raw13 shape has three active child factors and at most one carry, again giving product digits only at depth>=2; in either case product<=1/3 and primitive<=1/3. Thus gamma mass<=9 when beta mass7; then s3(a)<=2*7*9, d<=64. If beta mass<=5, s3(a)<=2*5*13, d<=66. In all cases high d is even and <=66.

For even d54..66, enumerate all beta canonical words of mass3 or5 with h<=64, value in (1/2,25/27], and the displayed shape with l+k<=64 and canonical mass7, value in (1/2,53/81]. For the canonical words, include one token at depth1, one at h and order the remaining token depths in [1,h], with no triple multiplicity. These are complete necessary candidate lists. The shape numerator is 3^(l+k-1)+(3^(l-1)+1)*(3^(k-1)+3^(k-j)+1). Exactly 49571 generated candidate states; for each d test a%(2u)=0, v=a/(2u), k'=d-1-h, strict nontrivial subunit and coprimality, O5 joint menu with raw<=13 and canonical mass/root cap above. **Two distinct division hits, two strict coprime tuples, zero joint cap passes.** No high even-one mode remains.

### Complete finite low-depth census (all other allocations including relaxed E1)

For d<=52 use §4's exact complement enumeration with parity mass1 or3, and the eight allocations other than the already impossible (1;2,7). Use all joint menus in §§4–5 and state §33 (O6 raw/value pairs (11,2173/2187),(19,79/81),(13,235/243),(21,59/81),(25,17/27),(33,113/243); E5=(10,80/81), E6=(18,728/729)). Apply the same first-sum product lower and upper caps, digit mass bound, whole-prime-power allocation, sorted odd numerators, at-most-one-excess depth, exact first/second rows as §4. Every primality assertion passed the proved threshold check, and factor products were reconstructed. Counts:
```
complements  allocations  cap/depth   E2   first  second
   1096        144924         24      24     7      0
```

### High depths for remaining even budgets, entirely factorization-free

The global maximum d for even budgets>=3 is103, using raw4*3*17=204 and d<=floor((M+2)/2). Generate d53..103 complements with mass1 or3, nonzero units, retain only compatible joint menus other than E1 by the product bounds in §4 and digit mass. There are exactly 93 distinct complement states. For each, s3(a)>=2d-2>=104; the following necessary canonical masses of the two selected small factors suffice to avoid any factorization of high a:
```
allocation    selected factors (canonical masses)   remaining factor
E3,O2,O5       O2 (3), E3 (4)                       O5
E3,O3,O4       E3 (4), O3 (5), or O3 (3), E3 (4)     O4
E4,O2,O4       O2 (3), E4 (4 or 6)                  O4
E4,O3,O3       O3 (5), O3 (5)                       E4
E5,O2,O3       O2 (3), O3 (5)                       E5
E6,O2,O2       O2 (3), O2 (3)                       E6
```
The O3 mass3 alternative in E3,O3,O4 requires d<=55 (M<=108). Each restriction follows from s3(a)<=product of individual canonical masses. All listed small factors exceed1/3 from c>=1/3-3^-53 and the other caps. For the even4 selected factor in E4,O2,O4, the high-depth compatible O4 raw menu has cap<=23/27, so its value exceeds1/2 by c/[(7/9)(23/27)].

Generate a canonical numerator of prescribed mass t as a sum of t powers3^(h-j) with one token at depth1, one at h, remaining depths nondecreasing in [1,h], and at most two repetitions of each depth. Since t<=6 and value>1/3, a first token is necessary (without one the maximum t-token word is <=2/9+2/27+2/81<1/3). For even4 with value>1/2, a second token must occur within depths1 or2, as otherwise even a six-token word cannot exceed1/2. This yields these complete candidate lists (filter by the relevant individual value caps):
```
A = (mass3, h<=101, 1/3<value<=7/9)      5150
B = (mass5, h<=89,  1/3<value<=7/9)   2778403
C = (mass4, h<=101, 1/3<value<=8/9)    176650
D4= (mass4, h<=80,  1/2<value<=26/27)     3239
D6= (mass6, h<=80,  1/2<value<=26/27)  1827981
```
The depth bounds follow from maximum d103 (E3,O2,O5), d91 (E3,O3,O4), d82 (E4,O2,O4), subtracting at least two positive depths. The other allocations have no larger needed small depths. For each menu and selected state u,h in its first list, use lower c divided by the other caps, individual cap and direct a%u==0. For second selected v,k likewise impose lower/upper caps, gcd(u,v)=1 and (a/u)%v==0. The remaining factor w=a/(uv), l=d-h-k must be strict nontrivial, coprime with uv, and obey its individual digit mass/value cap and s3(a)<=s3(u)s3(v)s3(w). For two same-type small factors, sort by depth, then numerator. The measured exact tuple counts:
```
allocation or canonical subtype  menu/complement  first divisor  strict tuples  final cap
E3,O2,O5                              117              49             31          0
E3,O3,O4 mass5                         77             118             40          0
E3,O3,O4 mass3                          9               8              9          0
E4,O2,O4 even mass4                    66              37             13          0
E4,O2,O4 even mass6                    66              37              7          0
E4,O3,O3                               48              24              8          0
E5,O2,O3                               48              29             16          0
E6,O2,O2                               60              37             14          0
```
Counts may include overlapping cap menus; not claimed distinct underlying tuples. All 138 strict tuples fail the final canonical mass/value constraints; none reach a coefficient row. This is an exhaustive integer division/gcd/digit calculation, independent of primality claims for high numbers.

**Global frontier consequence.** §§1–6 of this packet eliminate every L at arity three for thirteen zeros. Combined with saturated forest §§61,63 and 89, the only remaining allocation at actual rank nineteen is one-dimensional positive rank six, thirteen zeros, **binary first branch**. Global D>=19 remains established; D>=20 requires binary closure. No intrinsic complexity conclusion outside the stated normalized reciprocal hypotheses is asserted.


## 7. Binary long-chain closure at positive rank six (31 December 2026)

**Swarm synthesis and overlap audit at ab651e549af2f59afb1fe1042680142b3ef76b21.** Checked all 19 ordinary project chats plus one Work; none supports direct sends. Read THEORY.md, both topical indexes, §§1–6 here, saturated forest §§64,66,71,79–89, canonical asymptotic §§17.13,16,18,26,29,140–148,159,165, state §§29,32–34, fixed-defect ranks and sparse-digit chambers. The twelve-zero long-chain result is prior; the theorem below strictly extends it and adds a pure-factor fractional-ideal width obstruction using the positive-rank-six size bound. No fixed target integers.

**Theorem.** For a normalized ternary two-factor almost-unit first branch at total zero budget thirteen and positive rank six, every outer unary zero chain length L>=7 is impossible or permits a no-greater weak-budget replacement.

Use the parity-conditioned state caps of saturated forest §79. Available active budget m=13-L. At L>=12 both strict subunit factors would be pure or require unavailable parity budgets, failing first-sum (L12 odd product, budget1; L13 budget0). For L7..11 maximal raw count products M and depth bounds floor((M+L-1)/2) are respectively (34,20),(17,12),(10,9),(5,7),(4,7); these are safe relaxed budgets. Enumerate canonical complement words with nonzero units and digit mass <=L of parity L, a>1, s3(a)<=M. Factor a by checked prime-power decomposition, allocate whole prime powers to two coprime bins (allow unity), and try all positive ordered depth compositions. Apply parity-specific caps, individual digit masses and product mass, first-sum, exact first/second rows as §79. Exact replay:
```
L    complements   bins     cap/depth   sum     first  second
7     515677       3471697     24757    19133    15470   4664
8      33887         79060      5970     2918     2727    540
9       4475         14498       987      251      215    104
10       316           440       221       20       20     20
11       181           383        35        1        1      1
```
All prime inputs <3^20. Independent product pre-pass (c<=AB and c>=min(A(1-A),B(1-B)) for the caps) reduced complement counts to 95518,8765,1938,34,51; reproduced exactly the same first-sum, first-row and second-row counts. No uncertified prime data.

For depth-one with opposing depth<=15, the prior complete canonical class §§17.3,10,15,17,26 is impossible or binomial. All other second states receive the projected exact min-price A/F recurrence in §71, with parity-specific raw caps in A and the loose 2^z forest bound in F. Reject if total min price exceeds m. All computed divisors verified within the proved prime-base threshold. Counts:
```
L    known depth-one   high depth-one included  price rejects  retained
7          2567                 763                 1988         109
8           451                   0                   73          16
9            88                   0                    8           8
10           20                   0                    0           0
11            1                   0                    0           0
```
Memo tables: 16381 rooted,179204 forest,137572 divisor lists. The high-depth-one count is a subset of price-test inputs, not additional rows. All price survivors are covered below, not merely heuristically pruned.

### Canonical and lattice screens

Apply canonical (2,2),(2,3),(2,5),(2,6) denominator classes, equal-depth constants summing to1 and symmetric (3,4) with numerator sum81. Then test L(R-6xy), with L denoting the UNIQUE bounded coefficient row, not the outer length. If empty, all supports on sZ by §17.18; iterate cross residual R-3 sum_{i=1}^{n-1} x_i y_(n-i) until positive cross contradiction or genuine renewal gap. Counts:
```
outer L   prior depth  equal-depth  symmetric   lattice fail   gap   nonlattice
7             41          12            6           43          1         6
8              8           0            0            7          1         0
9              6           2            0            0          0         0
```
Exact positive-cross failure rows (outer length, depths, numerators, failing lattice index, residual):
```
7  2,4  5,64  3  117
7  2,4  8,43  3  180
7  3,4  10,61  4  135
7  3,5  19,98  3  960
7  3,5  19,110  4  -192
7  3,5  23,82  3  1431
7  3,5  11,166  3  1431
7  3,5  20,121  4  159
7  3,5  26,37  4  -123
7  3,5  2,229  3  1431
7  3,5  10,193  3  1107
7  2,7  4,1631  3  243
7  2,7  4,1571  4  654
7  4,5  74,163  3  3306
7  2,7  5,1252  3  4410
7  2,7  7,1226  3  3246
7  3,6  20,283  3  3162
7  4,5  62,91  4  1251
7  2,7  2,1741  3  4131
7  2,7  1,2024  3  3870
7  4,5  40,163  5  3321
7  2,7  8,785  3  -702
7  3,6  26,83  3  3294
7  3,7  26,757  4  1863
7  4,6  55,344  3  12879
7  4,6  55,356  3  10917
7  4,6  23,568  3  12879
7  3,7  10,1949  3  7266
7  2,8  5,5194  4  6213
7  2,8  7,2684  3  13329
7  2,8  4,4889  4  -1011
7  4,6  29,526  3  12879
7  2,8  4,4637  3  4617
7  2,8  4,4717  3  3402
7  2,8  4,4729  4  8868
7  5,6  164,355  4  4554
7  3,8  22,2351  4  16461
7  2,9  8,4627  3  38052
7  5,7  121,1460  4  32850
7  2,10  4,37685  3  103032
7  2,11  8,65881  3  397620
7  2,11  4,103295  3  457326
7  1,19  2,408943849  4  -1025050047
8  3,4  13,55  4  135
8  3,4  19,55  4  345
8  3,4  1,79  4  135
8  2,7  7,829  4  -1728
8  2,7  7,785  4  297
8  3,6  17,325  4  -1731
8  5,6  121,487  7  34749
```
Two renewal gaps are (2,4;2,67) and (2,4;1,73) with first row (3,21) or (3,24), second (0,27), third (0,0), and cross zero at fourth. These are the exact binomial renewal pattern of saturated forest §79, or the already-resolved denominator-(2,4) class (§§17.13–16). Any one binomial leads to the weak-budget replacement by §64 since z=13>=r=7.

### Six remaining nonlattice rows

(2,4;5,74) is exactly the canonical complete obstruction in §17.16, no new proof needed. For the other nonpure rows apply the general first-nonmultiple overlap monoid of §17.29. For unique first x=(i,j), second (I,J) and candidate overlap row (a,b), test base C=i*b+j*a+i*J+j*I. Additional increments lie in the monoid with generators ij and i*d+j*c from all rows (c,d) in L(R-3mij), m>=0. For each of the following four cases every nonzero generator exceeds the available R/3-C; the zero increment does not admit L(R-3C). Thus lattice-only, and the forced recurrence fails:
```
h,k   u,v       C       R/3-C  minimum nonzero generator  fail index residual
2,7   7,1514    1957      230        721                      3       3162
4,6   79,244    5831      730       2076                      3       8418
2,9   8,9001   17986     1697       6256                      3      28551
2,11  8,61489 168889     8258      58744                      4     329397
```

### Pure residual (3,5;1,242): four-vertex fractional-ideal width

The first and second rows here are (9,9) and (8,8), so the smaller-depth factor A has constant1/27, A_s=1, A_(2s)=8/9. Its other factor B has projected active price six, consuming the entire available six zeros. Thus A has **no actual zero vertices**, even hidden ones. A nonbinomial B requires at least two positive nodes, hence A has at most five by positive skeleton size seven.

Every component root of A has strict subunit constant by unit-factor stripping §17.140 (otherwise it is a nonconstant unit factor of the almost-unit product); with zero actual zeros these are primitive powers <=1/3. If A has k>=2 roots, all its least positive coefficient contributions arise from singleton roots and are bounded by 3^(-(k-1)) each. Thus A_s<=k/3^(k-1)<=2/3, impossible. A has one root at s. The coefficient1 at that first slot implies the product of its child-tree constants is1, so every child root constant is1. Now A_(2s)=8/9 is the coefficient at s of the forest under this root, which has at most four strictly positive vertices and unit primitive constants at all its roots.

Each raw ideal coefficient of this zero-free forest is one reciprocal ternary power. Such a coefficient can be fractional only if some nonroot vertex is omitted with its parent included: all root labels are unit, and an omitted vertex's primitive factor is counted only at the immediate frontier of the selected ideal. Equal positive shift-sum ideals are an antichain by strict positivity. The family of potential fractional ideals has width at most 3 in every forest on <=4 vertices. This exact small-combinatorial statement follows from the following full enumeration:
```
for n=1..4:
  for p_i in {-1,0,...,i-1}, i=0..n-1:
    F=[I subset {0,...,n-1}: I is downward closed by p
       and exists i with p_i>=0 and p_i in I and i not in I]
    width=max number of pairwise incomparable members of F
```
Topological labels cover every rooted forest; counts n=1,2,3,4 are 1,2,6,24 parent tuples, maximum widths 0,1,2,3. All subsets and all incomparable subfamilies enumerated. For a coefficient8/9<1 no raw unit term is allowed, and its digit mass4 requires at least four positive reciprocal terms (carries only reduce digit mass). Contradiction. This closes the last pure profile without any generic-weight assumption or unproved inference from price sufficiency.

**Frontier.** At positive rank six, all thirteen-zero binary lengths>=7 now closed. The only remaining first branches in the whole rank-nineteen frontier are one-dimensional binary L in {2,3,4,5,6}. D>=19 remains the global proved necessary barrier.


## 8. Length-six binary closure and a sharper first-nonmultiple overlap theorem (31 December 2026)

**Bounds synthesis / overlap audit at 7a89221f106b94d521f287f1a9810202330ae77d.** Checked current THEORY.md, both topic indexes, §§1–7 here, saturated forest §§64,71,79–83, canonical asymptotic §§17.13,16,18,28–30,140–148,159,165, state §§29,32–34, fixed-defect ranks, canonical ternary-digit map and weighted normal form. §79 handles L6 at twelve zeros, not thirteen. The first-nonmultiple overlap monoid of §17.29 permits a strictly larger family of additional pairs than can actually occur at its first nonmultiple. The new precise refinement gives a reusable stronger test, not just an enlarged search. No fixed target or unrestricted intrinsic complexity claim.

### General sharper overlap lemma

In the positive almost-unit split, use the unique bounded rows notation of §17.29: least positive exponent s has state (i,j), 2s has (I,J), both i,j positive. Suppose t is the first positive exponent of the union of the two factor supports not in sZ. At t the state equals (i,j); at s+t the state (a,b) is the unique row of R-6ij. At 2s+t, the forced base cross is C=i*b+j*a+i*J+j*I.

**Refinement:** if t>2s, the extra cross is zero; if s<t<2s, every additional contributing ordered pair lies strictly in (t,2s) in *both* coordinates, hence contributes exactly ij. Consequently the necessary residual is
```
R-3(C+mij), m>=0 integer, C+mij<=R/3;
m=0 if t>2s.
```
Proof of the refinement: for s<t<2s, any pair of positive exponents summing to 2s+t<4s has a smaller entry <2s. The possibilities s and t give precisely the counted forced endpoint pairs; no positive entry in (s,t) is possible by first-nonmultiple minimality. If the smaller entry r is >t, its complement is 2s+t-r<2s and >=r>t. Both entries are in (t,2s), with no positive-positive convolution at their own positions, hence both have the first row. This covers diagonals and both orientations of distinct pairs. For t>2s, the proof of §17.29 already gives no extra pair. Strict positivity ensures the base product contribution is occupied, and an impossible residual cannot be replaced by absent support. This sharpens the older monoid using generators from later states; it is valid without bound on degree, support cardinality or cost. A finite loop over m now suffices to show lattice-only support.

### Constant price and complete L6 census at thirteen zeros

Here active budget seven, odd reduced product. In an all-active split odd sizes are dominated by (2,5),(3,4) with joint raw/value menus of §4; raw cap51 gives d<=28. Pure child gamma=3^-h necessarily exceeds c>=1/27 (six reciprocal tokens sum at most26/27 when strict subunit by the greedy bound). Thus h=1 or2. The other factor must have constant>=1-gamma>=2/3. An odd seven-zero root has raw cap65, realized as a root on six one-zero children; that star's value <=1/3+(2/3)^6<2/3. Every other child partition has a child size r>=2 with raw bound 1+2^(r-1)<=(3/4)2^r, whence total raw cap<=1+(3/4)2^6=49. Thus pure mode d<=27.

Enumerate complement words with units nonzero, mass2,4,6, a>1. In active mode apply joint product raw cap and c in [min(A(1-A),B(1-B)),AB]; factor exact a<3^28, allocate whole prime powers to two distinct nonunit bins, sorted numerators, test individual digit/value caps and strict subunit. The first-sum condition implies at least one of the two constants exceeds or equals1/3 and at most one depth exceeds its minimal depth h_i^0 (a larger depth gives constant<1/3; if both so, sum<1). Thus put the total depth excess at one position, complete for first-sum feasible configurations. For pure mode no factorization: directly test h1 or2, other numerator a and depth d-h, a<3^(d-h), and gamma+other>=1; cap s3(a)<=49. Evaluate first/second rows as usual. Exact counts:
```
mode      complement  bins/direct  cap/depth  sum    first   second
active      54944        160419       4427    3499     932     329
pure        20426         20426      20426   20426   20426     322
```
Every factor product checked using the proved thirteen-base threshold, which exceeds the inputs. In pure mode identical intermediate counts are from the upfront strict value and sum test, not a claim of equal counts before filtering.

Apply previously complete denominator classes (1,q<=15),(2,2),(2,3),(2,4),(2,5),(2,6), plus equal depths (constants sum>=1, impossible above1 by common leading slot, binomial at equality) and symmetric (3,4) numerator sum81. For remaining states, the exact L(R-6xy)=empty test and lattice recurrence from §17.18 give:
```
mode      prior depth   equal depth  lattice positive-cross fail  nonlattice
active         15            6                  284                    24
pure           94            0                  209                    19
```
No renewal-gap or truncated state occurred. To reproduce the lattice checks use n from3 onward, w starts at first two rows and residual R-3 sum_{i=1}^{n-1} x_i y_(n-i); in each of the 493 cases the cross is positive and the unique bounded row is absent before n=100. The bound n=100 is only a fixture limit; it is not used to infer exclusion from a surviving prefix.

Apply the exact projected scalar price recurrence A/F of §71 only to the 43 nonlattice candidates, using parity-refined rooted raw bound from §79 and state §32. Rooted states3474, forest16498, divisor lists12301. Active: 19 price rejects, 5 retain. Pure:18 rejects,1 retains. The six fully retained states:
```
h,k   u,v      first      second      s+t row       prices
2,7   7,1865   3,138      2,227       1,316          2,5
2,7   7,1765   2,433      1,314       0,195          2,5
2,8   7,5203   3,582      2,577       1,572          2,5
2,9   7,13943  3,2460     2,1289      1,118          2,5
2,9   7,14023  2,4429     1,2636      0,843          2,5
2,7   1,2105   3,246      2,137       1,28           0,7
```
Prior §17.29's overlap monoid already eliminates the first four via empty nonmultiple test followed by exact lattice failure. For reproduction, with base C as above, generators ij and i*d+j*c of all bounded rows at R-3mij, and reachable increments k<=R/3-C, each has no L(R-3(C+k)); subsequent lattice failure data (u,v,C,index,residual):
```
7,1865   2043    3    3690
7,1765   1451    3    3378
7,5203   5193    3   10998
7,13943 11601    4   30381
```

For (7,14023) the older monoid relaxation retains increment3372, but the new theorem rules it out. R=59049, i*j=8858, C=11387, R/3-C=8296<8858. Therefore m=0 only, residual24888 has no bounded solution. All support is lattice-only. The forced prefix (2,4429),(1,2636),(0,4278),(0,3639),(0,3483) fails at 6s with residual27234.

For pure (1,2105), use the even simpler arbitrary-support 3s equation of §17.13. R=6561, i*j=738, iJ+jI=903. Its only possible residuals R-3(903+m*738) are 3852 and1638 (m=0,1), both without bounded solution (and m>=2 gives negative residual). Thus no coefficient at 3s is possible despite forced positive endpoint contributions. This does not require nonmultiple minimality or shape information.

**Consequence.** No thirteen-zero binary L6 branch survives, independent of positive rank except the weak-budget binomial replacement of §64. Together with §7, only binary lengths L=2,3,4,5 remain at rank nineteen. D>=19 remains the proved global necessary barrier.


## 9. Complete binary length-five exclusion by joint odd-seven price caps and two small-rank geometric contradictions (31 December 2026)

**Literature synthesis / overlap audit at c426c804879670621f904d88b02b22325890cdf0.** Checked THEORY.md, both topical indexes, §§1–8 here, saturated forest §§64,71–72,79–83, asymptotic §§17.13,16,18,26,29,140–148,159,165, state §§29,32–34, sparse-digit chambers, fixed-defect ranks and ranked-residue windows. [Altman, Integer complexity: algorithms and computational results](https://arxiv.org/abs/1606.03635) uses bounded-defect structure for exact stable complexity algorithms; [Altman–Arias de Reyna, Stability and self-similarity](https://arxiv.org/abs/2111.00671) treats the stable defect spectrum and substantial low-defect families. These do not give the supplied reciprocal-tree coefficient feasibility test. [Sorenson–Webster](https://arxiv.org/abs/1509.00864) gives the finite strong-pseudoprime thresholds used only for checked factorizations. The twelve-zero L5 proof is prior; the following is a strict extension in the normalized reciprocal model, with a guarded factorization failure retained and closed geometrically instead of counted as a price rejection.

### Joint odd-seven envelope

For an odd reduced numerator in a rooted active seven-zero constant, the child-size partition sums to six, and its raw token count is one plus the product of child raw counts. At least one child raw count is even. The following joint upper menu (raw-token cap, value cap) is complete, not a sufficiency claim:
```
(21,1), (25,25/27), (31,23/27), (37,7/9),
(41,137/243), (49,43/81), (65,307/729).
```
Proof by all unordered partitions:
- 6, 4+2, 3+3 give raw<=21 and value<=1 (2-size child has odd raw3, so 4+2 uses even4).
- 5+1 uses a one-zero factor of value<=2/3. Odd5 raw7,9,11,13,17 and even5 raw<=10 give respectively upper raw15,19,23,27,35 or21. Allow unit in the odd5 raw7 case; other odd5 shape caps in state §33 are valid also for unit allowance since they are strictly below1 by product maxima. The resulting bounds are dominated respectively by menu entries21,21,25,31,37 or21.
- 4+1+1 and 2+2+1+1 give raw<=37 and value<=7/9 even allowing unit children.
- 3+2+1 gives even3 raw4 and cap8/9 or odd3 raw5 and cap7/9, size2 may be unit: respectively (25,25/27),(31,23/27).
- 3+1+1+1 gives (33,145/243) or (41,137/243), the former dominated by37.
- 2+2+2 gives odd product raw and hence even root, not eligible.
- 2+1+1+1+1 gives (49,43/81) allowing unit child.
- six singleton children give (65,307/729).
These are every partition of six; value caps follow from one outer primitive<=1/3 and the child product bound. No assumptions about simultaneous realizability of extrema.

### Exact three-mode census

L5 leaves active budget eight, even product numerator. Nonpure allocations dominated by (even;odd)=(1;7),(3;5),(4;4),(5;3),(6;2). In the non-one mode use joint menus of §§4–5; M<=68 implies d<=36. Factor exact a below3^36 and whole-prime-power split (even group first); discard any even numerator of canonical mass2 here (it belongs to the one-mode direct enumeration regardless of its supplied shape). Use c lower/upper product prepass as §7, individual raw and value bounds, first sum and at-most-one-excess depth test as §4.

In even-one mode, alpha=(1+3^(h-j))/3^h with 1<=j<=h, and j<=2 because c>=2/27 for a strict complement of five reciprocal tokens and alpha>c. The O7 joint menu above gives M<=130 and d<=67. For each sparse complement with nonzero units and mass1,3,5, use the same joint product prepass; directly try the finite alpha choices h=1..d-1, j=1,2 up to h and require some menu with alpha>=1-beta_cap. Then test u divides a, v=a/u>1, gcd(u,v)=1, strict value and individual/product mass caps. No factoring large complements.

In pure mode h=1 or2 (gamma=3^-h>c>=2/27). Even8 raw cap66 gives d<=35. Directly test other numerator a, depth d-h, strict value and first-sum. As in prior proofs all rows are unique for the first-sum class, and first/second rows computed exactly.
```
mode       complements   bins/divisibilities  cap/depth  sum    first  second
active        44413             339013          5607     5175    1859    733
even-one      38510              34001         11759    11067    9629   2260
pure           6577               6577          6577     6577    6577     35
```
For pure the up-front cap and sum conditions are applied already in complement count; for even-one the divisibility counts can include multiple depths for a complement. All factor products checked within the proved threshold; high cases use direct divisibility.

### Canonical, new overlap and interval eliminations

Use the canonical depth classes and same-depth test as §8, symmetric (3,4) numerator sum81. For every other second state, apply §8's sharper nonmultiple overlap lemma rather than the old monoid alone: try the exact residual progression R-3(C+mij) when L(R-6ij) is nonempty. Empty implies lattice support, after which run the exact prefix recurrence. Counts:
```
mode       prior depth   same depth  symmetric  lattice failure   nonlattice
active          20          16           3           646              48
even-one       122           1           1          2133               3
pure            16           0           0            19               0
```
The sharper nonmultiple test resolved 117 initially nonempty overlap rows before lattice failure. Every one of the 2798 lattice failures has positive cross and empty bounded coefficient row before index100, no renewal gap or silent prefix truncation. The remaining 51 rows receive the general 3s interval test of §17.13: C=iJ+jI, and enumerate bounded residuals R-3(C+mij) for m>=0. In 33 rows every residual is impossible, so they are eliminated without price. This interval test covers even when an early nonlattice atom contributes and is not justified by lattice-only recurrence.

Of the 18 remaining states, four are the prior symmetric pairs from §§17.148 and saturated forest §72: (4,5;80,163), (5,4;164,79) (both u+v=243), (5,6;242,487), (6,7;728,1459). The first two are impossible independent of rank; the last two are already excluded at positive rank6. Exact projected price A/F of saturated forest §71, parity-conditioned bounds, on the remaining active states rejects 12 of 13 and retains one. The last even-one case hits the guard for intermediate divisors beyond the proved primality threshold; it is explicitly retained, NOT rejected or claimed factored. Memo tables: 9960 rooted,64115 forest,52083 divisor lists from this guarded replay; the proof below avoids dependence on that unknown price.

### Two residual geometric contradictions (including the guarded row)

```
h,k   u,v       first       second      s+t row    lattice fail index,residual
3,8   26,5131   9,495       6,573       3,651          5,24723
6,10  244,58805 243,243     240,240     237,237        4,10668159
```
Fix s least positive exponent and t first nonmultiple. Both entries of first, second, and overlap rows are positive, the overlap coefficients strictly fractional. Thus both factors have at least five positive occupied positions counting the monic top after s+t, so the positive-vertex split must be3+4 (total seven), not2+5. By saturated forest §80, the three-vertex factor must be an antichain or chain-plus-singleton and satisfies alpha*A_(s+t)>=A_s*A_t (same for B), equivalently u*gap>=3*x^2. Signed differences in the displayed factor order are (-165,2605206) and (-119319,13759638); A cannot have three vertices. Therefore B has three and A four. Newton homothety gives deg A=(h/k)deg B. In a chain-plus-singleton B, the mandatory s,2s,t,s+t and top force deg B<=max(3s,2s+t) (§80); in a three-root antichain the roots include s,t and r=s or2s, so deg B<=3s+t.

For the first pair ratio3/8 gives deg A< s+t even at deg B=3s+t, contradiction. For the second ratio3/5, only antichain with r=2s could give deg A>s+t. Then s<t<2s and deg A<3s; common generated support monoid is generated by s,t (B's only roots are s,t,2s). Above s+t and below3s the only possible monoid element is2t. Thus deg A=2t, with t=9s/7, exactly the degree constraint from §80. But A_t=1,B_t=243/19683=1/81, A_(2t)=1 monic; its product coefficient at2t is at least 58805/59049+1/81=59534/59049>1, impossible. The argument does not require exact minimum price for 58805. Hence every residual, including the guarded arithmetic row, is closed without unsupported claims.

**Frontier.** All thirteen-zero binary L5 modes are closed at positive rank six, together with L>=6 and every triple. Only binary L=2,3,4 remain at rank19; global D>=19 is unchanged until all three close.


## 10. Complete binary length-four exclusion by carry-loss and sparse-factor shape synthesis (31 December 2026)

**Swarm/literal-one synthesis, existing-idea audit at `45c7327ebe61612c87355fabd9dd4a82b5932f18`.** Checked all twenty project threads (19 ordinary, one Work, zero supported sends; no new chats), current THEORY.md, both topical indexes, this packet §§1–9, saturated forest §§64,71–72,80–83, asymptotic §§17.13,16,18,29,148,159,165, state/feasibility §§32–34. The twelve-zero L4 theorem (§81), pure L4 obstruction (§71), odd-seven joint cap (§9 here), and carry-free star bounds (§34 state) are prior. This is a strict extension to thirteen actual zero vertices and positive collision rank six. The carry-loss argument also avoids any large-factor primality assumption. All counts concern the normalized reciprocal grammar, not a fixed target or unrestricted integer complexity.

### Low and high common necessary screen

Pure L4 is already impossible by §71. For two active constants the total active budget is nine and odd numerator allocations dominated by O2+O7, O3+O6, O4+O5. Use the joint menus of §81 and §9 here (O2=(3,7/9), O3=(5,7/9)); raw product caps195,165,153 imply d<=99,84,78 respectively since a=3^d-b and s_3(a)=2d+1-s_3(b), s_3(b)=2 or4. As §81, for each menu (M,A),(N,B), require s_3(a)<=MN, c=a/3^d <=AB, A+B>=1, c>=min(A(1-A),B(1-B)). Generate complements b by selecting units digit1 or2 and a nondecreasing list of remaining positive digit-exponents in 1..d-1 with multiplicity<=2. Require a>1.

For d=4..51 factor every surviving odd a below 3^51<3317044064679887385961981, using the checked thirteen-base threshold of §71, whole-prime-power assignment to two nonunit coprime bins, sorted u<=v and both orientations of menu. Let h0,k0 be minimum strict-subunit depths. The first-sum condition implies at most one depth exceeds its minimum (otherwise both constants <1/3); assign all excess d-h0-k0 at either coordinate, avoiding identical zero-excess duplicates. Require individual canonical digit masses and value caps, first sum, first bounded positive row and second bounded nonnegative row. Counts:
```
joint complement   bins     cap/depth   first-sum   first-row   second-row
22549              131432      1788        1758        562         212
```
Every factor product verified. High depths are handled directly, not factored.

### Carry-loss strengthening at d>=52

Here s_3(a)>=101. Nonmaximal zero allocations have product raw cap<=99, so none need enumeration. O2 must have canonical mass3; O3 must have mass5, since 3*33=99<101. A five-raw-token O3 is necessarily an outer primitive plus two singleton two-token children; it is carry-free. For O4+O5 the only possible raw pairs are (7,17),(9,13),(9,17). The following eliminations use **actual** raw counts (upper-menu relaxation alone would not establish shape).

- For (9,13), both canonical masses must equal their raw counts: 7*13 and 9*11 are below101. O4 is a three-singleton star; its carry-free constant is bounded by 323/729 (state §34). O5 raw13 is the root on child partition 2+1+1, with its twelve product tokens at depths>=3. No carry means its product <=sum of all packed ternary digits at depths>=3, namely1/9, hence B<=4/9. Their sum is less than1.
- For (9,17), if O4 has mass9, again its cap323/729 plus O5's raw17 value cap43/81 is less than1. Otherwise it must have mass7 and O5 mass>=15. Each has at most one actual ternary carry. For the three-singleton star, product terms begin at depth3. If the outer primitive is at depth1, at most one carry can create a single token at depth2, while the remaining canonical digits at depths>=3 have total <1/9; hence A<1/3+1/9+1/9=5/9. If the outer primitive is deeper, A<=1/9+(2/3)^3<5/9 even before carries. The four-singleton star has product terms at depths>=4 and at most one carry, so if its outer primitive is at depth1 then B<=1/3+1/9=4/9 (a loose bound); if deeper, B<=1/9+(2/3)^4<4/9. This contradicts the first sum.
- Thus only (7,17) remains, with O4 carry-free, O5 at most one carry, B<=4/9 and A>=5/9. O4 raw7 is outer primitive plus a three-token child times a two-token child (partition2+1). Its product terms start at depth>=2. Carry-free packed digits at depths>=2 total <1/3, so outer primitive must be at depth1; furthermore product depth must start at2 (otherwise product<1/9). Both children therefore have least token depth1. Their raw exponents can be written (1,p,q), (1,r), 1<=p<=q, 1<=r. Its exact numerator and depth are h=q+r, u=3^(h-1)+(3^(q-1)+3^(q-p)+1)(3^(r-1)+1). Require s_3(u)=7. No other O4 raw7 shape fits the depth and sum prerequisites.

These deductions strengthen the earlier generic carry-loss bound: when every raw token lies at depth>=k, a single carry creates at most one digit at depth k-1, not an arbitrarily occupied canonical first slot. The strict inequality comes from finite support. It applies here to the product after separating the outer primitive at depth1, which cannot participate in that sole carry.

### Exact direct high census

The common prepass at depths52..99 admits2590 unique complements. Their applicable group masks (0=O2+O7,1=O3+O6,2=O4+O5) have counts 0:213, 1:468, 12:223, 01:188, 012:1498. For each group generate the following complete sparse numerator/depth catalogue, with deepest depth h, positive reduced numerator u<3^h, and dedup by (h,u). Size caps follow from d bound and opposing depth>=2:

```
group 0: h<=97; u=3^(h-i)+3^(h-j)+1, 1<=i<=j<=h;
         mass3, u/3^h>=2/9.
group 1: t>=2, 0<=r<=s, b>=1; h=max(b,t+r+s)<=82;
         u=3^(h-b)+3^(h-t)+3^(h-t-r)+3^(h-t-s)+3^(h-t-r-s);
         mass5, u/3^h>=22/81.
group 2: h=q+r<=59; formula in preceding paragraph; mass7, u/3^h>=5/9.
```

The lower constants are necessary by the first-sum: in group0 high mass requires O7 cap at most7/9; in group1 O6 raw>=21 gives cap<=59/81; group2 uses carry loss, and d<=61 because 7*17=119. The group1 t is the sum of the least depths of the two singleton factors, r,s their remaining gaps. Degenerate repeated digits are allowed exactly when the required canonical mass persists. Exact distinct catalogues are 4847,46781,3164 states. For each surviving complement and each group-specific state set k=d-h>=2; require a<u*3^k; require some eligible menu satisfying u/3^h<=A and u/3^h+B>=1. Test a%u=0; then v=a/u>1 and gcd(u,v)=1; require the same menu with both value and individual mass caps. Group2 only keeps the (7,17) menu. Test first-sum and both bounded coefficient rows as in low census. Counts:
```
group    complement visits   divisibility   gcd+caps   first-sum   first-row   second-row
 0             1899              867           11          8           2            0
 1             2377              298            0          0           0            0
 2              565               35            0          0           0            0
```
Visits overlap between groups. Divisibility count includes repeated candidate depths, but none reaches second row; no factoring or probabilistic assumption at high d.

### Complete remaining bounded rows

On the 212 low-depth second rows apply canonical classes (1,q<=15),(2,2),(2,3),(2,4),(2,5),(2,6), equal-depth obstruction or binomial stripping, and symmetric (3,4),(4,5) cases of §§17.20,148. Then use §8's sharper nonmultiple overlap: for first x=(i,j), second (I,J), alternate row (a,b)=L(R-6ij), set C=i*b+j*a+i*J+j*I, test the residual family R-3(C+mij), m>=0, m<=floor((R/3-C)/(ij)). When empty (including absent alternate), iterate forced lattice rows R-3 sum_{i=1}^{n-1}x_i y_(n-i). If possible nonlattice persists, apply the arbitrary-support 3s interval test §17.13 with C=iJ+jI instead. Counts prior depth2, equal depth2, positive-cross lattice failures193 (including34 newly forced by sharper overlap), 3s interval failures12, nonlattice survivors3. Every lattice failure occurred before index100 with positive cross; no gaps or truncations. The three surviving rows and exact projected price A/F with parity caps (budget9, saturated forest §71):
```
h,k   u,v               first        second        gap          priceA  priceB within remaining
3,8   19,6215           8,491        6,525         4,559           2          7
5,11  199,138869        72,21861     45,16974      18,12087        4          none <=5
2,22  7,26897975173     2,5763889783 1,4665980708  0,3568071633    2          none <=7
```
Projected price replay rooted396, forest1564, divisor1116 memo entries, all primality inputs within verified threshold. Reject the last two.

For the first row both factors have s,2s,t,s+t strictly subunit and a separate leading unit, so the rank-six positive skeleton of seven vertices must split3+4. The three-vertex factor must be a chain-plus-singleton or antichain and satisfy the LSM inequality of saturated forest §80, u*gap>=3*x^2. First factor gives 19*4-3*8^2=-116<0, so second has three vertices. Its degree <=3s+t (chain-plus-singleton has the smaller bound max(3s,2s+t)). Newton homothety (§17.159) gives degree of A <=3/8*(3s+t)<s+t since t>s, contradicting occupied s+t. Thus the last candidate is impossible.

**Frontier:** every thirteen-zero one-dimensional binary L4 case is closed at positive rank six. The only remaining rank-nineteen branches are binary outer lengths2 and3 at z=13,d_+=6. The global necessary barrier D>=19 remains unchanged; D>=20 requires both of these remaining modes. This proof does not claim an intrinsic complexity bound beyond the normalized witness hypotheses.


## 11. Complete binary length-three exclusion through actual-shape carry bounds and independently certified sparse factors (31 December 2026)

**Exact algorithm synthesis / overlap audit at `473442e612ddd47242c8632d9a07e01ba75451bb`.** Checked THEORY.md, both topical indexes, §§1–10 here, saturated forest §§64,71–72,80–83, asymptotic §§17.3,13,18,29,148,159,165, state/feasibility §§32–35, and structural-divisibility-and-reconstruction. The twelve-zero binary L3 proof is prior (§82); we extend to thirteen zeros by applying the exact carry-depth and one-carry star theorem (state §35), the actual raw-count partitions, and certified factorization only where it is complete. The scope is general normalized reciprocal-tree structure, not a fixed numerical integer-complexity target.

### Pure and minimum even-one modes

Pure L3 already excluded in §72 independently of zero budget. For an even numerator of digit mass2 the order argument of §72 likewise reduces to alpha=2/3, opposing numerator (3^k-1)/2 and k odd, or known small-depth cases. Active budget ten gives raw product cap 2*(1+2^8)=514 and depth d<=258, k<=257. For every odd k=17..257 run the exact first/second bounded row, L(R-6xy), and lattice recurrence as §82. All 121 have a unique first and second row, empty overlap and positive-cross failure, no gaps/truncations. Failure indices/counts: 4:61, 5:15, 6:30, 7:3, 8:8, 9:1, 10:1, 11:1, 14:1. Thus all canonical even mass2 cases can be discarded regardless of actual supplied active topology.

### Common low/high screen

For remaining active allocations use the six maximal groups
```
g=0 E3+O7; 1 E4+O6; 2 E5+O5; 3 E6+O4; 4 E7+O3; 5 E8+O2.
even (raw,value) caps:
(4,8/9),(6,26/27),(10,80/81),(18,728/729),(34,1-3^-17),(66,1-3^-33).
```
Use odd joint menus of saturated forest §81, and O7 menu §9 here. The respective raw products 260,198,170,162,170,198 yield d<=131,100,86,82,86,100. Enumerate b=3^d-a with nonzero ternary units digit, canonical mass1 or3, a>1 even. Test joint product mass s3(a)=2d+1-s3(b), product cap, A+B>=1, c=a/3^d>=min(A(1-A), B(1-B)), as §81. For d<=52, split a exactly into prime powers (even odd-part<=3^52/2 below verified threshold3317044064679887385961981); allocate whole prime powers to disjoint even/odd nonunit bins. Use first-sum's at-most-one-excess-depth rule as §10; discard even mass2; require individual menu caps and both coefficient rows.
```
low joint complements   allocations   cap/depth      first-sum   first   second
3311                       46753           1106         1106        397     173
```

### High-depth shape-conditioned caps

For d>=53 the product canonical mass is >=104. Complement c>26/81: for mass1 or3 and nonzero units digit at depth d, the largest strict complement is 2/3+3^-d, hence c>=1/3-3^-d. This bounds all small-factor catalogues below, since each strict subunit factor exceeds c.

Before high factorization, replace the conservative odd cap by the following valid actual raw-count caps when paired with the indicated maximal even allocation. Every deduction uses canonical individual masses >=ceil(104/opposing raw cap), rounded up to the correct parity. Menus for smaller actual raw counts never need to be tightened to a cap for a different shape: explicitly consider the actual raw-count classes; those below the required canonical count are impossible.

- g1 (E4+O6): odd canonical mass>=19. The complete actual raw possibilities at size six above17 are19,21,25,33 (state §33 partitions; e.g. [4,1], [2,2,1] for19; [3,1,1] for21; [2,1,1,1] for25; five singletons for33). Raw19 must be carry-free. In [4,1] its expanded form consists of outer primitive, two product tokens at depth>=2, and sixteen product tokens at depth>=4, giving value<=1/3+2/9+1/27=16/27. In [2,2,1] all product tokens have depth>=3, giving smaller cap4/9. Raw21 has at most one carry; product starts depth3 and has at most one new token at depth2, hence value<=5/9. Raw25 has at most three carries and product starts depth4; reaching depth2 would require four carries by state §35, so value<=4/9. Raw33 has at most seven carries and product starts depth5; reaching depth2 requires thirteen, hence cap4/9.
- g2 (E5+O5): odd canonical mass>=11. Raw11 (child sizes3+1) is carry-free, outer primitive plus two product tokens at depth>=2 and eight at depth>=3. The packed eight have value<=1/9*(1-3^-4). Thus value<=485/729. Raw13 [2,1,1] has at most one carry and depth>=3 product, giving cap5/9; raw17 star [1,1,1,1] at most three carries and depth>=4 product so cap4/9.
- g3 (E6+O4): odd canonical mass>=7. Raw7 carry-free product of a three-token and two-token child starts depth>=2; cap1/3+26/81=53/81. Raw9 star has at most one carry, and state §35 improves its cap to323/729 even with this carry.
- g4 (E7+O3): odd canonical mass>=5 (3*34=102<104). Raw5 star carry-free, cap17/27 by state §34.
- g0 and g5 retain original caps (left even mass4 for g0, right odd mass3 for g5).

At d>=53 the original prepass leaves4042 unique complements; applying these necessary shape value caps and common prepass retains3703, with group visit counts1528,54,46,54,68,3672 respectively (visits overlap). The large high census is now concentrated in first and last groups, where there are only four or three canonical tokens on one side.

### Factorization-free high paths for g0,g4,g5

Generate direct small-factor catalogues, dedup by (h,u), requiring positive reduced u<3^h, correct digit mass, value>26/81. In g0 (even mass4) and g5 (odd mass3), at least one third is required: with all depths>=2 the packed maximum is <=8/27. In g4 (odd mass5) all raw tokens of the two-singleton fork survive. Use the exact families:
```
g0: h<=129, u=3^(h-1)+3^(h-j)+3^(h-l)+1, 1<=j<=l<=h;
g5: h<=98, u=3^(h-1)+3^(h-j)+1, 1<=j<=h;
g4: t>=2, 0<=r<=s, b>=1, h=max(b,t+r+s)<=84,
    u=3^(h-b)+3^(h-t)+3^(h-t-r)+3^(h-t-s)+3^(h-t-r-s).
```
Catalogues have365888,4850,50184 states respectively. For each eligible complement and group, let chosen small factor be u, opposing depth k=d-h>=2. Filter by both cap on u and u/3^h>=max(1-B,c/B), with B opposing cap (one exact eligible menu suffices); require a<u3^k, test a%u=0, gcd(u,a/u)=1, opposite nonunit, individual and product canonical masses, opposite value cap, first-sum, and first and second bounded rows. Discard even canonical mass2. For fast exact comparison, sort each catalogue by u*3^(H-h) on common depth H; stop below the minimum required lower bound across eligible menus. The counts are:
```
group  cap/division inputs  divisible  gcd+digit+cap  first-sum  first  second
0          198138              684         83           83        33     16
4          525860               39         19           19         3      1
5          273839              957        253          253       118     60
```
No large numerator factorization is needed for these three groups.

### Certified high factorization and two residual direct paths for g1,g2,g3

The union of remaining high complements applicable to these three groups contains76 distinct a. Trial division and bounded Pollard rho plus algebraic gcds with 3^j-1, j<=100, complete67 factorizations. Exact primality for large candidates is by Pocklington, not extrapolation of the thirteen-base threshold. Seven unknown composites belong to the single family a=3^(d-1)-1, d=60,68,74,80,86,90,98. The [Cunningham Project main tables of November 29, 2026](https://homes.cerias.purdue.edu/~ssw/cun/pmain1126a.txt), table 3-, supply candidate factors for these seven family members; none is accepted merely on authority. Divide exactly, multiply back, and prove primality of every factor as follows. The certified factor counts including multiplicity over all74 completed factorizations are590; every factor below threshold is independently tested by the proved thirteen-base criterion. For the eight larger primes, the following certificates give the full factorization F=n-1 and one Pocklington witness per distinct prime q|F. For every witness a, verified a^(n-1)=1 mod n, gcd(a^((n-1)/q)-1,n)=1, F^2>n, each q prime by the stated threshold. This is sufficient independently of the source:
```
48325533829475836199606057 : 2*2*2*23*1289*1435139*141975024803929 ; witnesses 2->3,23->2,1289->2,1435139->2,141975024803929->2
52152966469726115193443723 : 2*17*191969*7990408756212494357 ; witnesses 2->2,17->2,191969->2,7990408756212494357->2
3754733257489862401973357979128773 : 2*2*3*11*11*61*71*547*1093*2664097031*374857981681 ; witnesses 2->2,3->5,11->2,61->2,71->2,547->2,1093->2,2664097031->2,374857981681->2
3745603812007166116831643 : 2*7*13*853*6037*3996503920492271 ; witnesses 2->2,7->2,13->2,853->2,6037->2,3996503920492271->2
26273701844015319144827917 : 2*2*3*31*89*769*207169*4981237066807 ; witnesses 2->2,3->2,31->2,89->2,769->2,207169->2,4981237066807->2
78958087694609321439660131899631 : 2*5*19*79*6917*760498135401509315602139 ; witnesses 2->7,5->2,19->3,79->2,6917->2,760498135401509315602139->2
5042939439565996049162197 : 2*2*3*3*17*89*72919087*1269699947531 ; witnesses 2->2,3->2,17->2,89->2,72919087->2,1269699947531->2
48845962828028421155731228333 : 2*2*3*7*7*31*97*27625994464180190188727 ; witnesses 2->2,3->2,7->2,31->2,97->2,27625994464180190188727->2
```
The two still-unfactored complements (d=61,64) apply only to g3 among the residual groups, with c>4/9 and odd raw7, canonical mass7 (carry-free). The O4 raw7 form is as §10, outer primitive plus three-token and two-token child product. Its outer primitive must be at depth1: otherwise value<=1/9+26/81<4/9. The product earliest depth must be2: otherwise <=1/3+26/243<4/9. Thus both child minima are1, and all candidates are
```
h=q+r<=d-2, u=3^(h-1)+(3^(q-1)+3^(q-p)+1)(3^(r-1)+1),
1<=p<=q, 1<=r, mass7, strict reduced u, u/3^h>4/9.
```
Exact divisibility gives zero states for both complements. This closes the two guarded instances without an assumption that their residual composites were prime.

For all74 factored a, allocate indivisible prime powers to even/odd bins as in low case, test both possible excess-depth placements, apply tightened group-menu caps and first-sum/both rows. Counts:71534 allocations,43 individual-state passes,43 first-sum,10 first rows,2 second rows. Both are subsequently excluded by the common recurrence (one duplicates a direct group state). All high cases are completely covered; no unknown factorization is counted as failure.

### Complete 252-row common recurrence and final shape contradictions

There are 173 low,77 direct high and2 factored high second-row occurrences (duplicates harmless). Apply known denominator exclusions as §10, then its sharper first-nonmultiple overlap lemma, then the general third-row interval. Counts prior depth3, symmetric small class2, equal depth1, positive-cross lattice failures206, interval failures4, nonlattice36. The sharper overlap criterion closed35 nonempty alternate rows before forced lattice contradictions; no zero-cross gap or truncation.

29 nonlattice rows are the symmetric u=3^h-1,v=2*3^h+1,k=h+1, h=5..33. Their forced lattice recurrences all fail with positive cross, at successive indices:
```
7,8,9,9,10,11,12,13,14,17,18,18,19,20,21,22,23,25,26,27,27,27,28,29,30,31,32,34,35
```
The rank-six proof of saturated forest §72, extended to all h>=5 by §82, uses only the displayed diagonal congruences, M=3^(h-1) divisible by9, and the first nonmultiple state; it applies to every one of these rows. Alternatively the five positive occupied positions and negative LSM of both size-three possibilities as §80 already give the contradiction.

The seven other rows:
```
h,k   u,v                               first                             second                             gap
8,6   5828,547                          2041,82                           1219,73                            397,64
13,8  1363886,5113                      515227,625                        310282,685                         105337,745
4,21  80,7017153607                     23,1512937544                     15,909744273                        7,306551002
19,13 990074606,1247731                 77484095,526217                   56477298,429144                     35470501,332071
34,2  14294727171141836,7               3063155822388005,2                2479697570504263,1                 1896239318620521,0
58,2  4037253028386652403702627036,7    865125719280775671051365285,2      700339821095346867821998903,1      535553922909918064592632521,0
61,3  120480134045351315251152596516,19 28534768589688469401588774413,5    18689439076287184637297910036,3    8844109562885899873007045659,1
```
For first five rows run §71 exact A/F price with parity-specific raw caps, even factor budget<=8, remaining odd budget10-p. Prices respectively (8,none<=2),(8,none<=2),(5,5),(7,none<=3),(none<=8). All divisor guards completed, 4528 rooted,32877 forest,26850 divisor memo entries. The one surviving price row and the last high row both have positive gap entries and both LSM signs negative; five occupied positive slots in each require rank split3+4 and violate §80 irrespective of size-three orientation.

For the remaining (58,2) row, even numerator digit mass exactly60, constant4037253028386652403702627036 / 3^58 > 2/3+64/729 (exact integer inequality). Even8 raw possibilities other than unary on odd7 are partitions 5+2,4+3,3+2+2 with raw caps52,46,46. (An active one-zero child is even so cannot contribute to an even root.) Unary on odd7 gives raw<=50 except for six-singleton raw65 odd child, by §9's partition menu. Thus mass60 forces the latter topology with total raw66: two outer reciprocal primitives plus scaled product of six two-token singleton factors. Its value is <=2/3+(2/3)^6=2/3+64/729, contradiction. This avoids any intermediate factor guard at depth58.

**Frontier.** The binary L3 mode at thirteen zeros and positive rank six is entirely closed. Only one-dimensional binary L2 at z=13,d_+=6 remains at D=19. The global proved necessary bound is still D>=19; D>=20 is now equivalent to closing this final branch under the normalized witness hypotheses.


## 12. Complete binary length-two exclusion and global collision-rank twenty (31 December 2026)

**Swarm cross-lane synthesis / existing-idea audit at `13317c1aa4ef021889adf3f554ad8b341d979d76`.** Inspected all twenty existing project records (19 ordinary, one Work, zero eligible sends). Checked THEORY.md, both topical indexes, §§1–11 here, saturated forest §§60–64,71,73,80–85,89, canonical asymptotic §§17.2–4,13,18,29,140–148,159,165, state/feasibility §§32–35, and structural-divisibility/reconstruction. The twelve-zero L2 theorem (saturated forest §83), small-factor classification therein and §73, and thirteen-zero L3 closure (§11 here) are prior. The following is a strict extension to thirteen zero vertices. Unlike the previous L2 closure, there is no residual nonlattice geometry: the sharper §8 overlap criterion resolves every remaining row. This proves the global necessary actual collision-rank barrier **D>=20** in the normalized reciprocal witness model. It does not assert intrinsic integer complexity equality, a universal numerical support endpoint, or results from fixed-target solving.

### Common constant and low-depth census

At L2 the reduced constant is c=(3^d-3^(d-j)-1)/3^d,1<=j<=d. Pure complement is already excluded by §17.141. Both factors are strict subunit with coprime odd reduced numerators and values >c. Small total d<=3 covered by §§17.3–4; for d>=4 c>=53/81. Total active-zero budget11, maximal allocations (2,9),(3,8),(4,7),(5,6); their raw-product caps771,645,585,561 imply d<=386,323,293,281. Use the odd menus of saturated forest §81 and §9 here, and safe (raw,value) caps(129,1),(257,1) for O8,O9; other menus are stronger. In every case the small factor cap<=79/81, so j>=4 impossible (c>=79/81). Include j=4 in the relaxed loop without harm. For each d,j with a=3^d-3^(d-j)-1>1, require s3(a)=2d-1<=MN, c<=AB, c<A and c<B for a joint menu (M,A),(N,B).

For d4..51 factor odd a exactly below verified 13-base primality threshold, assign indivisible prime powers to coprime nonunit bins (sort u<=v), test both menu orientations. In fact both depth choices are minimum strict-subunit depths because both constants exceed1/3; the at-most-one-excess enumeration from §10 suffices. Require exact individual canonical digit counts, product mass <= their product, menu value caps, each factor>c, sum>=1, and first/second bounded coefficient states. Counts:
```
joint complement    bin allocations    cap/depth   first-sum    first    second
132                      532                26          26         12        6
```
All factor products rechecked, no high-depth factorization required.

### Direct high-depth families and the new residual shape restriction

High d52..386 leaves370 unique relaxed complements. Group masks (0=O2+O9, 1=O3+O8, 2=O4+O7, 3=O5+O6): 0:63,3:33,23:2,0123:58,013:15,01:199. Use exact small-factor families of §73 and §83 as follows:

- g0,g1: j=1, alpha=2/3+3^-h, h>=2. This is the complete high-value shape for an odd factor of at most three active zeros: three-token sum with two thirds; the odd three-zero fork can exceed53/81 only with both singleton children2/3 and primitive1/3, giving7/9. Deduplicate using reduced (h,u), take u=2*3^(h-1)+1,h<=384. For g1 raw cap5 is conservative, and use the actual canonical mass3 in the product mass filter.
- g2: raw9 four-zero star cap17/27<53/81 excludes it. The raw5 families are 8/9+3^-h for j2 and 2/3+3^-i+3^-l+3^-h,2<=i<=l<=h, not all equal, for j1; include both independent of j and allow the common menu to reject. Raw7 shapes as §73 give55/81,19/27,7/9+2*3^-h,h>=3, or a smaller-budget 2/3+3^-h due to internal units. Use h<=108: the joint caps for high g2 which pass c and product value imply d<=109 (max compatible raw7*31=217); the initial loose293 depth bound is not used to truncate any passing menu.
- g3 with actual O5 raw9/11/13: use the full high-value classification of §83 (raw17 cap43/81 excludes it). Raw13:7/9,55/81. Raw11:55/81,19/27 and 5/9+(2/3)(1/3+3^-i)(1/3+3^-l),1<=i<=2,l>=i. Raw9:19/27,161/243,25/27 and 1/3+yx with y=4/9 or2/3 and x=2/3+3^-i+3^-h,2<=i<=h; also y=2/3,x=1/3+1/9+3^-i+3^-h. Use variable depths<=123: the largest passing g3 complement has d124, opposing depth>=2. All actual rational denominators reduced before tests; excess loop endpoints harmless. This is precisely the prior classification at c>=53/81, without assuming the other factor is size5.

It remains to justify g3 **actual O5 raw7** with O6, rather than silently omitting it. Since d>=52, s3(a)>=103, O6 canonical mass must be >=15 (odd), raw>=15. Its only actual possibilities are15,17,19,21,25,33 by the child partitions of state §33 (5 gives<=11, 4+1 gives11,13,15,19, 3+2 gives13, 3+1+1 gives17,21, 2+2+1 gives19, 2+1+1+1 gives25, five singletons gives33). The caps of raw25,33 are respectively17/27 and113/243, below c. Raw15 must be carry-free, with product starting at depth>=2. Raw17 and raw21 have products starting at depth>=3, and respectively <=1 and <=3 carries. The raw19 [2,2,1] shape has product depth>=3 and <=2 carries. By the exact carry-depth price of state §35, reaching depth1 from depth3 costs four carries; impossible in these cases. Raw15 likewise cannot have a product digit earlier than depth2. In every such case product canonical mass<=20, all depths>=2; its exact packed value is <=1/3-3^-11. Adding the primitive gives <=2/3-3^-11 < 2/3-3^-d <= c. Treating internal unit children as raw reciprocal expansions is valid: their tokens still start at depth>=1 and their carries are included in the total carry count from actual raw mass.

The only surviving shape is O6 raw19 [4,1], the four-zero child being the full three-singleton star. Write its value
```
beta=b0+p0*y0*(b1+p1*y1*y2*y3)
```
where each y is a singleton two-token constant <=2/3, b0,b1 primitive <=1/3, p0,p1 aggregate reciprocal scales <=1. Since beta>53/81, necessarily b0=b1=1/3, p0=p1=1, y0=2/3: decreasing any to the next allowed bound (b<=1/9, p<=1/3 or y0<=4/9) gives at most max(43/81,49/81,5/9,151/243,149/243), all below threshold. Two of y1,y2,y3 <=4/9 would give product<=32/243<4/27; but beta=5/9+(2/3)y1*y2*y3>53/81 requires product>4/27. Hence at least two equal2/3; the third y must exceed1/3, so y=1/3+3^-r. Thus beta=53/81+8*3^(-r-3). For d>=52 and beta>c>=2/3-3^-d, r<=2; the only values are61/81 and167/243. Their canonical masses are both5, below required15! (For uniform replay below include the two constants, but exact mass prepass rejects both.) Thus the last raw7 case is impossible independently of high factorization. This is an explicit synthesis of the new logarithmic carry-depth price with the older topology-specific raw/value menus.

### High exact enumeration and complete lattice closure

Generate each displayed direct family and dedup by reduced numerator, depth and raw class. Retain strict subunit values >53/81. Candidate catalogue sizes for g0,g1,g2,g3,raw7 opposing O6 are383,383,210040,8115,2. For every complement and every small state u/3^h set k=d-h>=2, require alpha>c and a<u*3^k; require the exact menu raw class and alpha value cap, and s3(a)<=s3(u)*opposing raw cap. Test a%u=0, v=a/u>1, gcd(u,v)=1, beta>c, actual opposite digit/value bound, product canonical mass, first sum and both unique coefficient rows. Opposite enumeration for raw7 would exchange the menu sides. Counts:
```
group       direct inputs   divisible   gcd+digit+cap   first-sum   first   second
0               72360           77           42            42        20        9
1               17160           33           16            16         7        3
2             2668660           12            0             0         0        0
3               40144            1            0             0         0        0
raw7                0            0            0             0         0        0
```
All high candidates tested by exact divisibility, no assumptions about primality beyond low d51. The catalogue loops have no numerical target dependence; they enumerate symbolic reciprocal constant families within the derived digit-depth bound. For reproduction, numerator formulas are the rational expressions above cleared by the maximum term denominator, then divide by3 while possible; the product terms in g3 add one or two to the factor depth. Counts include duplicate small-family rows from g0/g1.

There are six low and twelve high second-row occurrences (three repeated high states). One prior (2,3;7,23) is excluded by §17.13. For each of the other seventeen rows apply exact L(R-6xy). If nonempty, test the new §8 forced nonmultiple residual family R-3(C+mxy), with base cross C from §8, m>=0 bounded by C+mxy<=R/3. For seven rows the latter forces lattice-only support despite initially nonempty alternate. For the rest the alternate was already absent. Then iterate unique lattice rows L(R-3 sum_(i<n)x_i y_(n-i)). Every row fails at positive cross by index5. No renewal gaps, no truncated prefix, and **zero** nonlattice survivors. The fourteen distinct failure records (outer depth; factor depths; numerators; fail index; impossible residual) are:
```
16 ; 3,13 ; 23,1247731 ; 3 ; 4987386
18 ; 3,15 ; 25,10331213 ; 3 ; 76302207
20 ; 5,15 ; 167,13919299 ; 4 ; 485283621
38 ; 6,32 ; 575,1566204890055643 ; 3 ; 228112613137641204
47 ; 2,45 ; 7,2532268034186428884551 ; 5 ; 4523489212255557470154
77 ; 2,75 ; 7,521371532325735179245443422244738263 ; 5 ; 145054637065219116924596503981459875
86 ; 5,81 ; 163,440706080339706249887217424296333022295 ; 3 ; 18723489633543484811512183851960766459779
119 ; 2,117 ; 7,57047946029029562235339042206654128245443670715487336711 ; 4 ; 83659232806419445493806233906551097689382409241662187655
161 ; 2,159 ; 7,6242128586525489321208759000854352897876300029975071965946521128189409244343 ; 3 ; 7324946810718686448357217194880107992405862280072788531467856425936551664280
174 ; 3,171 ; 19,3666514959009765472494872943980726385600308107833138243881383570137277084351697255 ; 3 ; 23481946219475284688111208439012297516642416469003367368015952393787769027759346409
191 ; 2,189 ; 7,1285198921360104171783634037764179515943095456574295420387305273049706857991073674862691271 ; 3 ; 2531055018596939848512667033555986189561402276722847103415815486720341057064053257637749136
228 ; 3,225 ; 19,213206880584130066988355746345222320544923790092927537929691297235150047399657590261607663344577781984201367 ; 4 ; 1145439123208179166567635963689790042414370783354619231511905446488797444474950046995934041466105697219248910
233 ; 2,231 ; 7,140625166808132645612176925839413064850844734122720920374483531333526824120602727748263225951702231345865387383 ; 3 ; 126275659990976253202771117080289282723207516355096336662801538340309801251153469814766978405610166922817898875
257 ; 2,255 ; 7,39716700679184209361411367654188943746919671659579753711887092694296020751361838840286219758317031291946190154442542695863 ; 4 ; 92981080598789854569135067715200355185937307121406828660773572692477273070972468188775027597459405619337582198301346311306
```
This proof does not need the small positive-rank assumption for L2 itself. In particular the previous twelve-zero nonlattice residual (5,15;167,13919299) now fails by the sharper overlap criterion rather than the older rank-six geometry. This is an additional reusable strengthening, not a duplicate of §83.

### Global actual collision-rank theorem

Under the canonical extraction and actual-collision hypotheses of saturated forest §§39–60, D=z+d_+, z>=11,d_+>=6, previously D>=19 by §83. At D=19 only (11,8),(12,7),(13,6) are possible. The entire (11,8) configuration is excluded by §85, and (12,7) by §§86–89 (including the exact joint four-by-four support replay). For (13,6), §63 removes dimension>=2, §64 restricts the exposed tuple to binary/triple; §§1–6 here eliminate all triple branches, §§7–11 all binary L>=3, and §12 now removes L2. Therefore
```
D >= 20.
```
for every genuinely improving fractional normalized ternary reciprocal witness in the established model. All hypotheses and historical certificates are preserved. The next frontier has allocations (z,d_+)=(11,9),(12,8),(13,7),(14,6), modulo previous rank transfers and any further general structural restrictions. None of these is implicitly solved. This is a stronger general obstruction, not a proof that every unrestricted integer has any particular complexity, and no fixed power-of-two target has been computed.


## 13. Catalan congruence staircase and elimination of the eleven-zero lane at every positive rank (31 December 2026)

**Literature synthesis / existing-idea audit at `e52a3d5b364301893893a6b8ad082cb30b04f05d`.** Checked THEORY.md, both topical indexes, §§1–12 here, saturated forest §§42,60–66,69–74,79,82,84–85,89, canonical asymptotic §§17.13,18,20,29,140–148,159,165, state/feasibility §§28–35, structural-divisibility-and-reconstruction, cube-first-collision and sparse-digit chambers. The early diagonal identities through the third lattice slot in §72 and the higher-rank laminar exclusion of §85 are prior. The modulus-staircase proof below is a strict general extension independent of vertex count, and supersedes the need for a five-by-five geometry census on the eleven-zero lane.

**Primary literature comparison.** Altman's [bounded-defect representation theorem](https://arxiv.org/abs/1603.06122) gives finite low-defect polynomial coverings for intrinsic integer complexity. Stanley's [Two poset polytopes](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf) relates order-ideal geometry, chain and order polytopes, and counting; Fortuin–Kasteleyn–Ginibre [Correlation Inequalities on Some Partially Ordered Sets](https://math.bme.hu/~balint/oktatas/perkolacio/percolation_papers/fortuin_kasteleyn_ginibre.pdf) proves monotone association under log-supermodular lattice weights. These support the conceptual interfaces of the repository's forest/coefficient geometry, not the following arithmetic congruence proof. The Catalan recurrence itself is classical. The new deduction is its appearance as the exact associated-graded law of the symmetric complementary coefficient system, the resulting divisibility obstruction, and rank-independent exclusion of both eleven-zero constants. No outside priority claim.

### 1. Diagonal synchronization window

Let p be an odd prime, h>=2, and A,B be positive normalized one-dimensional reciprocal factors with constants
```
alpha=(p^h-1)/p^h, beta=((p-1)p^h+1)/p^(h+1),
u=p^h-1, v=(p-1)p^h+1.
```
Assume all positive coefficients of H=AB are1, all factor coefficients are in [0,1], and the strict reciprocal grids hold: for positive exponent e, x_e=p^(h-1) A_e and y_e=p^h B_e are nonnegative integers bounded by M=p^(h-1), K=p^h. These are the grids of §17.159 for the symmetric constants; the lemma can also be used independently when the grids are given. Let s be the least positive exponent of either factor. Exponents may be arbitrary positive real numbers with finite support. At any occupied output exponent e the exact equation is
```
v x_e + u y_e + p sum_(a+b=e, a,b>0) x_a y_b = R=p^(2h).
```
When there is no output coefficient, every term on the left is zero. First row x_s=y_s=M. For every e<(h+1)s, put n=floor(e/s). Then
```
x_e=y_e, and p^(h-n) divides x_e.                 (1)
```
Induct on increasing occupied positive exponents, including zero states for missing coefficients. Each previous cross term has valuation at least 2h-n since floor(a/s)+floor(b/s)<=n. Thus p^(h+1) divides the residual when n<=h. As v+u=p^(h+1), gcd(u,p)=1, the congruence forces y_e−x_e divisible by p^(h+1); the boxes force equality. Dividing the equation by p^(h+1) gives the claimed divisibility. In particular A_e=p B_e throughout this window. This is not a generic-support or lattice-only assertion.

### 2. Exact Catalan coefficients in the graded band algebra

Normalize s=1. For n>=1 and 0<=theta<1 write H_n(theta)=H_(n+theta) and Z_n(theta)=p^(n-1) A_(n+theta), integers wherever (1) holds (for later synchronized bands the fixed grids still make Z_n integral). Put Y=H_1=A_1, with Y(0)=1 and entries 0 or1. Define formal basis E_theta, where multiplying two fractional labels adds their theta values modulo one and inserts factor pX when their sum is >=1:
```
E_theta E_phi = E_(theta+phi),                      theta+phi<1;
              pX E_(theta+phi-1),                  theta+phi>=1.
Z = sum_(n>=1) X^n sum_theta Z_n(theta) E_theta;
W = sum_(n>=1) X^n p^(n-1) sum_theta H_n(theta) E_theta.
```
This associative ring over any Z/p^k (or rational coefficient ring) simply counts each integer-band carry once; associativity follows because the total floor of a sum of fractional parts is independent of bracketing. Finite support per band suffices for coefficient operations. In a synchronized prefix the product equations are exactly
```
Z+Z^2=W.
```
The unique formal zero-constant solution is
```
Z = sum_(m>=1) (-1)^(m-1) Catalan_(m-1) W^m.        (2)
```
This follows by the classical Catalan convolution recurrence (or formal quadratic inversion); coefficient arithmetic is integral, including characteristic p. The equality of actual Z and the formal solution applies through every synchronized band; at the next band their squares already agree because products involve only previous bands.

Modulo p, W=X Y, fractional wraps vanish, and therefore the first h bands have
```
Z_n ≡ (-1)^(n-1) Catalan_(n-1) Y^n                  (mod p),
```
with products restricted to fractional sum <1 (no wraps). Thus at exact lattice e=ns, the coefficient is the signed Catalan number, not dependent on hidden nonlattice support: only fractional parts all zero can contribute there without wrapping.

For general n=h+r,1<=r<=h, suppose the earlier bands are synchronized. Set q_e=p^(n-2)(U^2)_e where U=A−alpha. This is integral at the next band by the grid bounds and floor inequalities. A term with m W factors in (2) at band n carries at least p^(n-m): any choice above W's first band and any fractional wrap raises the band and pays one p per step. Consequently if
```
p^(j+1) divides Catalan_(h+j),   j=0,...,r-2,       (3)
```
the entire contribution from m<n vanishes modulo p^r. The term m=n has no wraps or higher W inputs. W itself has coefficient divisible by p^r in band n. Therefore the square coefficient obeys
```
q_(n+theta) ≡ (-1)^(n-2) Catalan_(n-1) (Y^n)_theta (mod p^r).
                                                            (4)
```
Here Y^n uses only the nonwrapped fractional convolution. In particular on the lattice q_ns≡(-1)^(n-2)Catalan_(n-1) mod p^r. The formula does not assume that the next band is synchronized.

### 3. Box obstruction and the Catalan staircase

At band n=h+r, assuming synchronization in preceding bands, put a=2h-n+1>=1. The cross term in the scaled product is p^a q_e, so y_e−x_e is divisible by p^a. Write y_e−x_e=p^a j. At any occupied output the exact equation divided by p^a gives
```
u j + p^r x_e = p^(n-1)-q_e.
```
Because r<=h, u≡−1 mod p^r, so j≡q_e mod p^r. Its permissible range is j in [0,1] if r=1, and [-p^(r-2),p^(r-1)] if r>=2. The range has width <p^r. The zero-output case has no cross and both coefficients zero; it cannot invalidate an obstruction with nonzero q residue.

It follows inductively that (3) ensures synchronization through band h+r−1: at each step the relevant Catalan congruence (4) is zero and the only allowed j=0. At band h+r itself the same condition with j=r−1 advances synchronization one band farther, up to r=h. If the lattice residue in (4) lacks a representative in the permitted box, NO realization exists, for any positive rank. When the only possible j=p^(r−1), necessarily x=0,y=K (a B-exclusive unit, not assumed leading). In that case the product equation gives U²_e=p^(1-h), hence exactly q_e=p^(r−1). Define least residues
```
b_i = ((-1)^(i-1) Catalan_(i-1)) mod p in {0,...,p-1};
L_n = sum_(i=1)^(n-1) b_i b_(n-i).
```
For synchronized earlier integer positions, nonnegativity and the preceding mod-p law give q_ns>=L_n, since every lattice pair contributes Z_i(0)Z_(n-i)(0), and other pairs are nonnegative. Thus L_n>p^(r−1) excludes a forced B-exclusive unit. These are general closed tests needing only Catalan residues, not explicit support geometry, factorization or computation of any integer endpoint.

### 4. First extension is obligatory at every odd prime

For odd prime p, one can sharpen the first r=1 test: every valid pair necessarily has p | Catalan_h. Suppose otherwise. At e=(h+1)s the outgoing q residue from (4) is nonzero, hence j=1 must hold, a B-exclusive unit. Before this band all A terms are synchronized; q=p^(h-1)U²_e=1 is a sum of positive integers (one term per ordered support pair, each in multiples of the same unit). There must be exactly one ordered pair. It must be diagonal, so e=2r0 and A_(r0)^2=p^(1-h). If h even, the square root is not rational (p odd prime); contradiction. For h odd it remains possible only if every distinct integer lattice pair i+j=h+1 has at least one zero Catalan residue and Catalan_h≡1 mod p.

In fact these conditions are impossible for odd prime p. Here is a short digit proof; it uses factorial valuations and Lucas congruence, which follows by coefficient comparison in (1+X)^p≡1+X^p mod p. The valuation of Catalan_n=binom(2n,n)/(n+1) is the number of base-p carries in n+n minus the number of trailing p-1 digits of n (the factorial valuation formula is obtained by counting multiples of p^k). Thus nonzero residue iff after a trailing block of t digits p-1, the next digit is at most (p-3)/2 if t>0 and all higher digits <=(p-1)/2; if t=0 all digits <=(p-1)/2.

For our odd h:
- If t=0, h−1 has nonzero Catalan residue as well. Decrementing a nonzero final digit preserves the half-digit bound; if trailing zeros borrow, the new trailing p-1 block ends at a decremented digit <=(p-3)/2. Then i=1,j=h is a distinct lattice pair with both coefficients positive by (2), contradiction.
- If t>0, write h=p^t q+p^t−1, q odd and >=1. If q>1, a=p^t−1 and b=p^t q−1 both have nonzero Catalan residues by the same digit test, and a+b=h−1, a!=b. Indeed for b the predecessor q−1 either reduces its final nonzero digit or borrows through zeros, leaving the required decremented half-digit. Taking i=a+1,j=b+1 is again a forbidden distinct pair.
- If q=1, h=2p^t−1. Lucas gives binom(2h,h)≡0, binom(2h,h+1)≡3 mod p (the low digits of h+1 are zero and the high digit comparison is 3 choose2). Hence Catalan_h≡−3 mod p by the difference of adjacent binomials, not1 for any odd prime. For p=3 this is already zero, contrary to assumption.

This completely proves the obligatory first extension and synchronization through e<(h+2)s for any surviving odd-prime symmetric pair. It requires neither a finite topology bound nor a restriction to power-of-s exponents.

### 5. Consequences for ternary symmetric families and the whole eleven-zero lane

At p=3,h=5 or6, Catalan_5=42, Catalan_6=132, Catalan_7=429. The first staircase step forces synchronization through band h+1. At r=2, lattice residue q_(h+2)s mod9 is negative132≡3 for h5, positive429≡6 for h6. The allowed j range is [-1,3]. For h6 residue6 has no representative. For h5 residue3 forces the B-exclusive unit, q=3. But L_7=12>3 (even the pair of 3s and4s alone pays 4>3, since A3s>=2/9,A4s>=1/27). Contradiction. This eliminates BOTH symmetric families of §72 without any bound on positive vertices, in every one-dimensional normalized reciprocal realization.

The same staircase gives a compact uniform filter on larger symmetric lists from §§82,11 here. For h=5..33 ternary only h=7,15,25 survive these particular necessary tests. For h=5,17,20,32 the r2 B-exclusive residue violates the lattice lower bound; h6,16,18,19,21,33 fail the r2 box; h14,23,24 fail the r3 box; h22 has r3 B-exclusive residue9 but L_25=12>9. The remaining h with Catalan_h nonzero fail §4. The r3 cases first satisfy Catalan_h≡0 mod3 and Catalan_(h+1)≡0 mod9, so all earlier bands are synchronized as required. The three remaining depths are **not** claimed realizable or excluded here; they retain exact next-state constraints (h7 and25: r2,j=1 at (h+2)s; h15: r3,j=-3 at (h+3)s). This is a substantial rank-independent shortening of the old symmetric families.

Moreover, saturated forest §84 identifies the only potentially nonreplaceable z=11 binary constant families as precisely h5,6, with all higher arities excluded by §69 and the formerly remaining L6 pure cases closed by §79's exact price. For a higher-dimensional realization, restrict to one common extreme origin ray of the Newton cone (homothety §17.159 and menu-preserving face restriction state §30). Both factors have positive support on the ray, retain constants and coefficient grids, and all positive output coefficients there are1. Thus the new one-dimensional contradiction applies at ANY positive rank. Together with the prior ten-zero barrier this proves
```
z >= 12
```
for genuinely improving fractional normalized ternary witnesses. In particular the whole rank-twenty equality allocation (11,9) is now closed; the current remaining D=20 frontier is (12,8),(13,7),(14,6), still with overall D>=20. This sharpens the number of zero vertices independently of the collision rank. It is not an unrestricted intrinsic integer-complexity claim.

### 6. General degree and support consequences for unclosed symmetric families

Whenever the diagonal window extends through band n, leading coefficient1 on B is impossible in that window, since its positive coefficients are A_e/p. Newton homothety gives deg B/deg A=(h+1)/h, yielding deg B>= (n+1)s, deg A>=h(n+1)s/(h+1). In particular n=h+1 (universal odd-prime extension) gives deg B>=(h+2)s. At every earlier A unit position e, the cross in H_e must vanish, so e cannot be a sum of two earlier positive A support positions (B shares them). Any such positive raw ideal spans only one root component, by decomposition into disjoint nonempty component ideals. If the A monic top lies within this synchronized window, A must therefore be connected. This is a further exact shape constraint for the surviving higher-rank families, not a sufficient realization criterion.

### 7. Exact controls and replay scope

Random exact coefficient-path controls B=2..8,h=2..8,s=1..5,100 paths per tuple (24,500), 358,534 successful row placements before contradiction or cutoff. All342,864 early-window valuation/synchronization checks and269,364 leading Catalan residues matched; 15,670 next-strip cross residues matched, including 8,037 obligatory odd-radix synchronized checks. All34 actual exclusive-unit next-strip occurrences were binary h3, and every one was a single diagonal cross. For replay at each coefficient grid position, if earlier cross is zero optionally choose absent (otherwise require unit H), solve the exact bounded pair via modular inverse and compare scaled residues. These are relaxed polynomial coefficient paths, not supplied-tree witnesses.

Independently enumerate **all** exact early support choices for ternary h5,6 on integer grids s=1..7 through (h+2)s. There are468,117 feasible prefix branch placements before the last lattice comparison, 17,700 complete h5 prefixes and31,868 h6 prefixes; all49,568 fail at the predicted lattice position, with verified cross residue modulo9 of3 and6 respectively. No sampled rational geometry is used in the proof.

Catalan digit valuation and the predecessor/split/special-case proof checked for odd primes3,5,7,11,13,17,19,23,29,31 and h2..2000:19,990 controls (15,122 mandatory synchronization,4,868 first-window obstructions), all matched. Exact extension tests for seventeen ternary symmetric h values with Catalan_h divisible3 (5,6,7,14,15,16,17,18,19,20,21,22,23,24,25,32,33), s=1..3, verify (4) and the difference equation at the first failed Catalan divisibility step. All3062 complete prefixes matched the residue and in these small grids failed, including small-grid examples for the three unresolved h values. These finite-grid failures are **not** asserted as global exclusions for h7,15,25; only the stated box and lattice lower-bound proofs justify unbounded exclusions. No fixed numerical integer-complexity target is evaluated.


## 14. Uniform symmetric four-vertex obstruction and complete planar twelve-zero reduction (31 December 2026)

**Swarm, literal-one and weighted structural synthesis / existing-idea audit at `49acfc0ed186d03d078715e20f2671df3c8b2477`.** Checked every existing project thread (19 ordinary and one Work, none eligible for supported direct sending), THEORY.md, both topical indexes, §§1–13 here, saturated forest §§52,59–64,71–74,79–89, canonical asymptotic §§17.2–4,13,18,29,148,159,165, state/feasibility §§28–35 and structural-divisibility/reconstruction. Earlier §85 proved the four-vertex symmetric obstruction at h5,6; §88 extended to h7,8, with the same profiles. Section 87 handled the small thin-ray scales2,3 at planar rank seven. New here: a **uniform** interval proof for every h>=5, and all remaining larger thin-ray constant modes at z<=12, giving a planar rank lower bound independent of the remaining one-dimensional nine-pair geometry. This is a strict extension of the prior finite depth list and planar rank-seven result; it does not assert a general intrinsic complexity bound.

### 1. Uniform all-depth small-factor theorem for symmetric pairs

Let the symmetric ternary constants be alpha=1-3^-h,beta=(2*3^h+1)/3^(h+1), h>=5. Suppose there is a first nonmultiple t of the least positive exponent s, and the obligatory coefficient profile of saturated forest §72:
```
slot     0     s     2s    3s (two choices)  t    s+t   full
A        alpha 1     2/3   5/9 or2/9         1    1/3   1
B        beta  1/3   2/9   5/27 or2/27       1/3  1/9   1
```
The third-slot identities follow from the first three synchronized rows of §13 and the pair-count argument in §72; no degree bound is assumed. At most three vertices on either side are already impossible by the exact §72 atom/LSM argument. To handle exactly four vertices, use the shared-root necessity of §85 and its geometry equations:
```
S*w=1, (X-2S)*w=0,(Y-3S)*w=0,(G-S-T)*w=0
```
for distinguished raw ideals of s,t,2s,3s,s+t, all distinct and earlier than full. Parent-before-child enumeration gives 24 labelled forests,4440 raw assignments,3262 consistent exact rational systems (2808 fixed,454 with one parameter). Replayed all crossings of ideal weights, individual weights and zero: for a varying early integer label (a*x+b)/D set x=(D*n-b)/a; earlier integer labels and t nonintegrality are congruences modulo |a|D, with exact open-interval intersection. There are93 fixed records,81 one-parameter points and1227 one-parameter intervals; dedup exact ordered fibers and seven mandatory slots yields the identical658 geometries of §85.

**Uniform improvement:** rather than plug in each h, set the constant slot to the entire closed bounding interval [242/243,1] on A, [2/3,487/729] on B. This contains every h>=5, even the harmless limits. All other coefficient bounds, root-profile product equalities, component-full monotonicity, log-supermodular inequalities and three-sibling laminar branch alternatives are precisely §85. Run its conservative interval propagator with integer scale 3^64, which represents the listed exact rational slots and interval endpoints without rounding error initially (subsequent products use directed rounding). Every cap or interval conflict is a necessary contradiction; at iteration limit100 retain unresolved profiles. Results:
```
side,third slot     fiber reject    LSM/laminar reject    retained
A,5/9                     251              398                9
A,2/9                     127              531                0
B,5/27                    150              499                9
B,2/27                    136              522                0
```
No retained record hits the iteration cap. The exact survivor geometry list is IDENTICAL to §85: six relabellings of the three-leaf star and three of the rooted chain-child plus isolated leaf-child, all singleton fibers. Independently verified the same list with exact alpha,beta for h=5,6,7,15,25 (the three depths surviving §13). Counts in individual-depth runs give260,389 instead of251,398 in first row, all others identical. Crucially the uniform run enlarges the constant range and proves the contradiction without a depth cutoff.

For completeness, final contradictions of §85 are exact and independent of constant depth. Let R=C_s=C_t (1 or1/3). In the retained star use root-selected child labels a,b,c, with c(a)=R,c(c)=R/3,c(ab)=2R/3,c(bc)=5R/9,c(abc)=1. Its measured K_bc>K_ab forces K_ac=K_ab by the laminar sibling theorem. Hence c(b)=10R²/27 and c(ac)=3/5, not in Z[1/3]. The retained chain-child plus leaf case has normalized weights (s,s/2,s/2,3s/2), t=3s/2, and same-component ratio C_(2s)/C_t=C_full/C_(3s), whereas these are2/3 and9/(5R). Contradiction. These are identities, not rounding-based rejections.

Thus the symmetric profile requires **at least five positive vertices on each side for all h>=5**. In particular the only surviving Catalan-filter depths h7,15,25 of §13 cannot occur in one-dimensional rank20 with z12 or13 (nine or eight total positive vertices). Dimension-two symmetric realizations require at least ten free positive blocks on each of two independent origin rays, hence at least twenty positive vertices by §62. This is a direct generalization of the old h5..8 table; no claim that the remaining h themselves are globally impossible at unrestricted positive rank.

### 2. Thin-ray transverse congruences for every remaining small scale

Adopt precisely the first-transverse coset identity of saturated forest §59 and its normalization in §87, with smaller factor binomial on one origin ray, alpha=u/3^h, scale L>=2 integer. At h1, u=1 or2 and Q_j in {0,1}. The valuation identity gives v3(T_N)=0 and Q_r=1, where
```
T_N=sum_(j=0)^L (j+1)(-u)^j 3^(L-j).
```
Because Q_r is positive and every B ray coefficient is positive, all top L+1 coefficients P_(r+L),...,P_r equal1. Divide the integer-cleared identity of §87 by the unit (-u)^r, reduce modulo 3^(L+1), and obtain
```
P_N=sum_(i=0)^L (-u)^(L-i) 3^i
    == T_N sum_(i=0)^L Q_(r-i) 3^i (-u)^(-i)      mod 3^(L+1).
```
Negative indices of Q are absent zero. In particular modulo3, L+1 must be1 mod3 since Q_r=1; if 3|L+1 the earlier valuation already fails. This immediately excludes scales4 and5 at h1 (indeed any L≠0 mod3). At L=6, the exact top-digit recursion for u=1,2 gives:
```
u=1: T_N=412; Q_r,...,Q_(r-5)=1,0,0,1,1,1; next required Q_(r-6)=2.
u=2: T_N=457; Q_r=1; next required Q_(r-1)=2.
```
For replay, at step i take modulus3^(i+1), subtract from P_N/T_N the sum of the already assigned terms Q_(r-j)3^j(-u)^(-j), j<i, divide by3^i, then multiply by (-u)^i mod3. The result must be0 or1. Required2 contradicts the coefficient grid even if the position would otherwise be absent. This extends §87's h1 scales2,3 without any cap on transverse degree. At h2 the previous §87 excludes every scale2 constant and scale3 alpha4/9, exactly the other needed depth classes below. All proofs are independent of the total tree shape.

### 3. Completeness of the twelve-zero planar reduction at every local rank below fourteen

By §86 higher arities are impossible at z<=12. From the exhaustive scalar lists and price reconciliation of §§79–83,88, a one-dimensional ray restriction with the same constants is either impossible, binomial-factor, one of nine asymmetric states in §88, or a surviving symmetric state from its table. For the asymmetric states the lower bounds >=4 positive vertices on EACH side are side-specific in §88, not restricted to four-by-four; the symmetric states now require >=5 each.

Check also that **none of the nine asymmetric constants can have a binomial origin ray**, because a binomial pair requires the smaller depth h, larger k=Lh and exact numerator v=sum_(i=0)^L(-u)^i3^((L-i)h) by §17.2/§58. Seven of the nine have nonintegral larger/smaller depth ratio. The two integral ratios (2,12;7,430214) and (2,10;5,47239) would instead require v=350407 and36844 respectively. Symmetric nonintegral (h,h+1),h>=5 cannot admit a binomial ray either. Thus if such a constant profile occurs in the planar product, EVERY origin ray has a nonbinomial profile requiring >=8 free positive blocks across the factors (>=10 in symmetric case). Choose two independent origin rays; menu-preserving restriction and raw span disjointness (§30 and §62) give total positive vertices >=16, so planar local collision rank r-2>=14. It is not sufficient merely to say a previously replaceable binomial ray makes the entire higher-dimensional product replaceable; we handle those constants separately.

For all **binomial-ray constant profiles** arising out of the same complete second-state lists, screen by all positive integral ratios L>=2, not just the old short-ray L2,3. Exact resulting distinct (h,u,L) table (allow harmless low pure classes separately as in §87):
```
outer     alpha; L
2         none
3         2/3;2,3  (pure and minimum-even-one families considered separately below)
4         pure 1/3;2
5         2/3;2,3; 1/3;3; 2/9,8/9;2; 4/9;3
6         1/3;2,4; 5/9,7/9;2
7         2/3;2,3,4,5,6; 1/3;3,5; 2/9;2
8         1/3;2,4,6; 1/9;2
9         2/3;2,3,4; 1/3;3
10        1/3;2
11        none
```
This is the exact prior datasets' filter for all ratios: low/high second rows of §§79,80,81,82,83, orient smaller h<k; check k divisible by h, then the displayed alternating numerator relation. For L2 the small d<=3 exceptional cases cannot give product>=5/9 (even the maximum alpha=2/3,k=2 yields14/27); all larger depths already enumerated in §83. For L3 pure or canonical even-one omitted from the generic lists, §72 gives pure alpha1/3 at total depth2 (equal scale); for minimum-even-one alpha2/3 any case with only one outer third has total depth<=3, and with two thirds the family v=(3^k-1)/2,k odd. For k>=5 its beta<1/2, whereas the binomial constant (1-(2/3)^(k+1))/(1+2/3)>1/2. Thus only k=1 or3 and the earlier small depth cases can survive. For L4 pure handled separately by §71. Harmless extra 1/3;L2 entries from §87 also covered. At L12 both factors pure and first-sum impossible; larger L cannot occur. Every listed L>=4 has h1 and L<=6.

For actual ratio1, Newton polytopes coincide by §17.159; since they have dimension>=2 choose distinct nonzero vertices, each having coefficient1 in both children. At their sum the two distinct cross terms already total2, impossible. For scale>=2 use the first-transverse coset modular obstructions in §87 and part2 above. This eliminates every binomial-ray constant for the entire planar twelve-zero model, independent of positive vertex count. Accordingly **any surviving planar witness at z<=12 requires d_+>=14**, with no unproved geometric case from §84. For dimension>=3 the older rank reserve §60 already gives d_+>=9, so cannot intervene at D20,z12.

### 4. Current global frontier

At D20 and z12 the geometry is now completely reduced to one-dimensional nine asymmetric pairs of §88, with r=9 positive vertices, sizes **4+5 or5+4** (both sides at least four, and symmetric five-by-five impossible because r=9). This is not yet a joint 4x5 exclusion; §89 proved only the 4x4 atlas and must not be reused as if it closed these higher-rank configurations. At z13,d_+=7 every symmetric h5..33 candidate in §11 is also impossible: §13 kills all but h7,15,25, and part1 of the present theorem closes them for r=8, with planar two-ray reserve as above. All remaining nonsymmetric and higher-arity z13 modes, and the z14,d_+=6 lane, still require independent rank-20 analysis.

The global bounds remain D>=20,z>=12; the new planar bound at z<=12 is a strict rank-independent structural improvement. No fixed numerical complexity endpoint solved.


## 15. Exact one-sided support completion closes the twelve-zero rank-twenty lane (31 December 2026)

**Exact-state synthesis / existing-idea audit at `4da0bed4a1d1ad85b6955e4c1fc91922c74338d2`.** Read THEORY.md, both topical indexes, §§1–14 here, saturated forest §§62,80–89, canonical asymptotic §§17.13,18,29,159,165, state/feasibility §§28–35, the prior [rank19-four-by-four-replay.cjs](../code/rank19-four-by-four-replay.cjs) (verified blob 5082e2d66d2e34bbe2f4a0a9ace7ec647199aac8), and the newly verified [rank20-one-side-completion.cjs](../code/rank20-one-side-completion.cjs). Prior §89 enumerates both sides' support arrangements in a four-by-four product; §14 here reduces rank20,z12 to nine profiles with positive vertex sizes4+5 or5+4. The strict extension below completes the OTHER support using only one four-vertex side and the unique bounded equation, with a new mandatory monoid repair equality and lazy exact affine order partitions. The completed replay needs neither an opposing tree-shape enumeration nor even an opposing support-cardinality cap. It therefore proves a stronger lower bound on minimum vertices for both factors, not just a finite four-by-five check. No numerical complexity target.

### 1. General uniqueness and constructive support-completion theorem

Consider normalized positive monic reciprocal factors A,B in a binary almost-unit product. Their reduced constants u/3^h,v/3^k are strict subunit with coprime numerators, and their sum is >=1. All positive H=AB coefficients are1, and positive factor coefficients obey the bounded Newton grids x/3^(h-1),y/3^(k-1) in [0,1]. At least one numerator exceeds its grid endpoint. The bounded linear row
```
v x + u y = R-3C,    R=3^(h+k-1),
C=sum_(a+b=e, a,b>0) x_a y_b
```
has at most one solution, by the coprime modular residue test of §71. This is prior; the new consequence is that the **entire** product profile is uniquely forced by the positive support of ONE of the factors, including its coefficients (not supplied in advance).

Proof. At exponent e, if A has a position there or a positive-positive convolution contributes, then H_e is positive and must equal1. The earlier terms of the convolution are known, so the unique row determines both A_e and B_e (or rejects). Require x>0 exactly iff e is in A's supplied support. If neither an A position nor any positive cross is present, B_e cannot be positive: the only H contribution would be (u/3^h) B_e<1. This rules out spontaneous B support outside the event list. All exponents positive above 0, so every cross event has strictly earlier inputs. It follows that the following ascending queue is exact for a fixed choice of support:
```
Initialize pending events with every positive A position and the required B top.
At each least pending exponent e:
   collect every matching A position and A_i + B_j event;
   compute C from already known rows and solve the unique bounded row;
   require the prescribed A membership and both monic endpoints (degree B=k/h*degree A);
   reject B positives beyond its prescribed degree;
   for each new positive B_e (once), add e + every positive A position to pending.
Stop when queue empty; require both endpoints.
```
The B-top checkpoint cannot create a spurious passing support, since it is required to have y=3^(k-1), and the valid row always means H_e=1 there. No cross is counted twice: schedule each ordered pair of an A position and a newly found B position exactly once; merge coincidences only at their actual event weights. All correct positive B positions are generated inductively, regardless of their tree. For fixed real positive A support exponents this process is finite, because a B exponent is a sum of positive A exponents by iterating the same predecessor argument, with sums bounded by deg B in a genuine realization. The affine-family implementation below explicitly retains any truncated or undecided branch; no finite prefix is counted as exclusion.

### 2. Mandatory first repair relation and reduction of the previous atlas

Use the nine rows of saturated forest §88 with exact first, second, first-nonmultiple gap and lattice failure index n from §89 and its pinned replay. If no nonlattice cross contributed at any lattice exponent m s<=n s, the old forced lattice recurrence would fail; hence for some m=3..n, there are A_x,B_y>0, x+y=m s, both x,y nonmultiples of s. Both are >=the first nonmultiple t>s, so t<=n s/2. In particular n=3 or4 implies t<2s (equality t=2s forbidden), and n=5 allows t<2s or 2s<t<=5s/2. All second rows in these nine profiles have both entries positive. Thus if t precedes2s the only earlier positive slot is s; if t follows2s, the earlier positive slots must be exactly s,2s (there is no earlier nonmultiple, and t<3s). These are necessary checks on the old ordered geometry.

Normalize s=1 and let the specified four-side positive exponents be affine forms f_i. Every B positive exponent belongs to the monoid generated by these forms: if it is not an A position, its predecessor cross gives e=f_i+e' with e'<e, and iteration terminates at an A position by the no-spontaneous-support argument. This fact also follows from §17.165 but here holds directly for the one-sided recurrence. Therefore the necessary first repair gives an affine equality
```
f_i + f_(j1)+...+f_(jq) = m,
1<=q<=m-2,   m=3,...,n,
j < f_i < j+1 for some integer 1<=j<=m-2.
```
The number bound follows from every positive f>=1 and f_i>1, so the opposite noninteger operand is <m-1. For each four-side geometry include every multiset of q support forms and every admissible noninteger interval for f_i. It is permissible to relax the other nonintegrality conditions; every genuine repair is included. Enforce the linear equality, preserving all strict positive-coordinate and ordered-fiber constraints, and reduce parameters by exact rational Gaussian elimination. Empty polyhedra reject by Fourier–Motzkin. Duplicate affine supports are retained harmlessly or deduplicated only when affine equations, fibers and inequalities agree.

The code imports the prior **four-side** atlas verbatim from the certified §89 source, stopping before its joint pair enumeration. Its byte-level git-blob SHA is checked. The prior single-side interval screens are valid regardless of the opposite size; dedup by forest isomorphism and ordered fiber partition preserves all solutions because the mandated positions refer to those same fibers. The new setup enforces every fiber equality and adjacent strict order, signs of primitive weights, t upper bound and repair equality. Counts of initial feasible systems (dimensions 0/1/2) and final lazy completion regions:
```
numerators ; first-side initial | second-side initial ; regions by side ; event steps by side
8,14761 ; 51/132/0 | 10/4/0 ; 297/14 ; 1785/15
430214,7 ; 44/61/0 | 7/4/0 ; 187/19 ; 464/111
19,2059 ; 8/52/9 | 37/21/0 ; 231/102 ; 1591/394
5,47239 ; 7/4/0 | 11/4/0 ; 19/15 ; 110/16
19,224 ; 18/4/0 | 54/41/0 ; 30/145 ; 181/827
76,163 ; 41/4/0 | 47/4/0 ; 53/65 ; 299/340
2,2065 ; 6/4/0 | 37/21/0 ; 18/90 ; 105/252
19,1952 ; 11/4/0 | 10/4/0 ; 23/20 ; 132/44
121,650 ; 8/4/0 | 11/4/0 ; 20/29 ; 117/152
```
Totals initial 418 fixed,376 one-parameter,9 two-parameter =803. These counts include duplicate relaxed systems and no assumption about their actual admissible coefficient state.

### 3. Lazy exact support arrangement and proof of completeness

For each feasible initial system the event forms are integer affine on a common rational denominator. B-degree is the exact Newton homothety ratio k/h times A-degree. Maintain linear strict/non-strict inequalities defining the current region and an exact rational witness. At a possible order comparison of two event forms, partition the region by sign -,0,+ (zero by the two weak inequalities). Use exact feasibility, discarding empty alternatives only. Follow the sign at the displayed feasible witness and put each other feasible sign region on the work list; replay the algorithm from its start there. A sample only chooses branch order; it is never used to infer a sign throughout a region without adding that sign's exact constraints. This differs from the earlier arrangement of all possible pair sums: generate cross events only when a B row is actually reached and positive. For a fixed comparison trajectory all positions, equality fibers, and rows are exact affine or integer data.

Feasibility is elementary and transparent in our zero-, one- and two-parameter systems. After eliminating equations, for two parameters pair each lower and upper inequality for the second variable to eliminate it, propagating strictness if either input is strict. Intersect rational first-variable bounds, choosing a midpoint, isolated endpoint when permitted, or a point in an unbounded interval. Substitute and solve the second-variable interval likewise. Every retained sample is rational and satisfies all imposed constraints. The standalone replay uses checked integer affine operations and BigInt cross-products/comparisons, exact modular row arithmetic, directed strictness and no floating tolerances. Its prior atlas import is source-pinned; it does not alter that prior source file.

To be explicit about completeness: true primitive coordinates satisfy at least one of the old four-side patterns, and one of the finite repair multisets/intervals. They begin in an initial feasible region. At every sign partition they are in exactly one branch; if a branch is shown infeasible this cannot be their branch. The induction in part1 shows every true B position is generated, and the unique row must agree. A true realization cannot trigger any listed rejection. If a region could be split indefinitely or the stated work ceiling hit, it would remain open; here all branches close. In this run no opposing support cap is used at all. Thus the finite zero result applies even if the OTHER factor has arbitrarily many positive vertices: the actual maximum number of positive B rows visited is nine; every branch fails first.

**Replay result:** 1377 comparison regions (803 initial and574 alternative branches), 6935 coefficient-event steps, max positive B positions9, zero truncated, zero surviving. Both original integer-safe arithmetic and an independently rerun BigInt-checked version gave identical results, including rejection-category counts. The source is the linked CJS file above, which reuses the pinned prior atlas prefix instead of duplicating it. The proof of one-sided completion and mandatory repair is independent of the code; the finite atlas and exact sign exploration establish the nine-row exclusion. All testing uses generic symbolic support shapes, not numerical complexity endpoints.

### 4. Current rank consequence

We have eliminated every nine-row twelve-zero configuration having a side with at most four positive vertices, regardless of the OTHER side's count. Size<=3 was already excluded by §88; size4 is the new proof. The symmetric states also require both sides>=5 by §14. Thus in dimension one at z=12, any potentially improving witness must have total positive vertices r>=10 and local collision rank d_+>=9. In dimension two, the prior §14 thin-ray exclusion applies; on each of two independent origin rays both sides now need at least five free blocks, so r>=20 and d_+>=18 (strengthens fourteen). Higher dimensions cannot occur at the proposed rank20 by §60.

Consequently the whole D=20 equality allocation **(z,d_+)=(12,8) is closed**. The only remaining D=20 allocations after the global z>=12 theorem are (13,7) and (14,6). The global bound D>=20 is unchanged until these close. The new generic completion theorem is a reusable alternative to explicit two-sided tree arrangements, and a one-sided prescribed support can be eliminated directly even when the other positive skeleton is not known. No intrinsic complexity equality or fixed-target certificate is asserted.


## 16. Complete thirteen-zero positive-rank-seven exclusion (31 December 2026)

**Swarm and bounds synthesis / existing-idea audit at `463f542698034702d285e5fc5797f19d55275bed`.** Checked all twenty existing project chats (19 ordinary, one Work, zero supported sends), THEORY.md, both topical indexes, §§1–15 here, saturated forest §§60–64,68–74,79–89 especially §§86–89, asymptotic §§17.13,18,29,148,159,165, state §§32–35, structural-divisibility and the pinned [one-side completion replay](../code/rank20-one-side-completion.cjs). Prior §§1–6 here close arity three; §§7–12 closed thirteen zeros at positive rank six. Section 86 excludes higher arity at twelve zeros, not thirteen. The strict extensions here close arity>=4 at z<=13, the two additional planar thin-ray constants 5/9,8/9, and the five remaining asymmetric binary profiles with either side <=4 by the verified one-sided algorithm. The source-pinned [rank20-thirteen-zero-replay.cjs](../code/rank20-thirteen-zero-replay.cjs) reuses both canonical replay algorithms rather than duplicating them. No fixed complexity endpoint computed.

### 1. Higher arity at thirteen zeros, independent of rank

Let k>=4, total zeros<=13, outer unary length L>=2, complement c=a/3^d. The elementary first-sum condition e_(k-1)(constants)>=1 is necessary. Numerators are pairwise coprime with parity from §17.147; at most one pure reciprocal factor as §68. For L2, at least three odd factors have size<=3 (two of size>=4 plus two of size>=2 would use12>11), so c<=(7/9)^3<5/9. Pure impossible at L2 because c>=5/9.

For any pure factor gamma at L3, c<gamma<=1/3 and c>=1/3-3^-d; d>=6 (pure depth1, one even depth>=1, two odd nonpure depths>=2) forces gamma=1/3. The other constants' product is 1−3^(1-d)>=242/243; each must exceed that threshold. Each odd needs at least six active zeros and even at least six, exceeding available10. For L even>=4 with a pure factor, the other three odd active factors have total<=9, cap product<2/3 (maximal allocations (2,2,5),(2,3,4),(3,3,3)). For odd L>=5 choose even and two odd active factors, total<=8, cap product<= (26/27)(7/9)^2<2/3, testing maximal (1;2,5),(1;3,4),(3;2,3),(4;2,2) with state §§32–33. Additional factors only decrease the product. But the grouped first row requires product>=1−gamma>=2/3. Thus no pure k>=4 mode. At L3 k>=5 must have at least four odd and one even, and budget10 gives product cap (2/3)(7/9)^4 <1/3−3^-9. At L>=4 the parity budget excludes k>=5; L>=6 even budget<=7 or odd budget<=6 excludes k4. Only k4,L3,4,5 all-active remain.

**L3:** budget10 and parity give maximal (even;odd,odd,odd) allocations (1;2,2,5),(1;2,3,4),(1;3,3,3),(3;2,2,3),(4;2,2,2). All product caps <=(26/27)(7/9)^3<5/9−3^-7; hence exactly two outer thirds and a=3^(d−1)−1,d>=7. In even-one case the order argument of §72 forces alpha=2/3, N=d−1 odd. Remaining product approaches1/2 and exceeds(7/9)^3, excluding (1;3,3,3). For either (1;2,2,5) or (1;2,3,4), each selected odd2 factor exceeds5/9 from division by the other value caps; its numerator 2*3^(h−1)+1 is7 mod12, with Jacobi (3/u)=-1, impossible as divisor of 3^N−1 for odd N by §86. For (3;2,2,3), both odd2 constants exceed5/9 (divide c by (8/9)(7/9)^2), and even3 constant >2/3 (divide c by(7/9)^3), forcing canonical mass4 with two thirds, alpha=2/3+3^-i+3^-h,2<=i<=h. For (4;2,2,2) any odd2<=5/9 gives cap(26/27)(5/9)(7/9)^2<c. All three odd2 therefore have high numerator family 2*3^(h−1)+1. Raw product cap180 (first case) or162 (second) yields d<=91. For each d=7..91 enumerate the high odd2 numerator/depth pairs that divide a, choose two (or three) distinct coprime divisisors, then try the exact even3 four-token family or compute the even4 residual numerator. Require exact divisibility, remaining depth>=2 for odd3 (>=1 for even4), appropriate canonical mass/value cap. **Zero** candidates pass the final value/mass tests, even before pairwise coprimality and four-factor first-row feasibility.

**L4:** budget9, allocation (2,2,2,3), cap(7/9)^4. The argument of §86 forces two preceding thirds (with one third and d>=8, c>=4/9−3^-8). If c=1/3−3^-j−3^-d and j>=3 it is >=8/27−3^-8. An odd2<=5/9 makes product too small; otherwise all three odd2 are distinct high values7/9,19/27,55/81 or smaller, product with O3 cap7/9 also too small. Thus j=2 and a=2*3^(d−2)−1. Raw cap135 gives d<=69. Each odd2 constant exceeds4/9 by dividing c>=2/9−3^-8 by(7/9)^3. Its exact reduced three-token family is either 2/3+3^-h or4/9+3^-h,h>=2 (at least a third, then a ninth if only one third). For each d8..69 test three distinct divisors from these forms, directly compute remaining odd3 numerator/depth and check mass<=5,value<=7/9. Again **zero** candidates.

**L5:** budget8 forces (1;2,2,3), raw cap90,d<=47. In any first-sum feasible tuple each even constant is >=386/1323 and each odd constant >=145/399, by solving the linear e3 inequality with other factors at their caps (2/3 for even,7/9 for odd). Hence even alpha=1/3+3^-h, h>=1, and every selected odd2 has a nonzero first ternary digit and canonical mass3, u=3^(h−1)+3^(h−i)+1,1<=i<=h. Enumerate complement b with canonical mass1,3,5 and nonzero units, require s3(a)<=90, c<=(2/3)(7/9)^3 and c>=(386/1323)(145/399)^3. This leaves2132 unique complements. Even candidate list h1..42 has42 entries; odd2 list h2..43 with reduced numerator and value bounds has125. For each complement test direct even divisibility, then each odd2 divisibility against the quotient, select two distinct coprime odd2 states; compute remaining odd3 numerator and depth, enforce <=5 digits and value bounds. Counts:
```
even divisor visits   first odd divisors   exact two-odd divisibility   last cap
4016                       2849                    1054                     5
```
Of five tuples passing last individual cap, one passes all coprimality, strict depths and product canonical digit bounds, and e3>=1; its unique positive first row is empty. For replay use v_i=a/u_i and solve sum v_i x_i=R=3^(d−1), x_i integers in [1,3^(h_i−1)]. At most one constant <=1/3 (otherwise e3<8/9), hence the modular solution is unique by coprimality, except possibly one coordinate recovered by subtraction. No factorization or external prime assumption needed in these direct divisibility tests.

These deductions close all k>=4. Combined with §§1–6 here (all triple modes excluded without positive-rank assumptions), any improving branch at z<=13 must be binary.

### 2. New thin-ray residues for the two extra depth-two constants

At planar d_+=7, §60/§84 give t=2 and 4+5 positive coordinates, each side internal kernel rank>=2. The larger child has at most five positive coordinates; two independent origin-ray spans are disjoint by §62, so at least one larger ray has at most two positive free blocks. Section 63 then forces a smaller binomial ray with scale2 or3. Reuse the complete thirteen-zero scalar second-row lists of §§7–12 (including high direct states), filter by k=Lh,L=2 or3 and the exact alternating binomial numerator. Additional omitted pure/even-one/minimum-depth classes handled as §§72,87,14. Results from the generic lists:
```
outer  alpha; scale
2      none
3      none (special small even-one/pure modes as §72)
4      none (pure as §71)
5      8/9,2/9;2 | 2/3;2,3 | 1/3;3 | 4/9;3
6      5/9,7/9;2 | 1/3;2
7      2/3;2,3 | 1/3;3 | 2/9;2 | 4/9,5/9,8/9;3
8      1/3,5/9,1/9;2
9      2/3;2,3 | 1/3;3
10     1/3;2
11     none
```
All are covered by §87 except scale3,alpha5/9 or8/9. Equal Newton ratio1 is impossible in dimension2 by the duplicate mixed-vertex contribution of §14. Special minimum-even-one L3 has h1 and L2 or3, already covered; pure L4 has alpha1/3,L2. For h1 and scale2/3 §87 applies, and h2 scale2 applies to every reduced numerator.

At scale3,D=9,u=5 or8, use §87's exact first-transverse coset identity. T_N=9³−2u9²+3u²9−4u³ is prime to3, hence Q_r=1. Let Q_(r-i)=m_i/3 with m_i∈{0,1,2,3}. Because Q_r>0 and all ray coefficients positive, top four P slots equal1. Dividing by (-u)^r gives
```
-u³+9u²−81u+729 = T_N [1−3m_1/u+27m_2/u²−243m_3/u³+...] .
```
Modulo9 forces m_1≡u mod3, so m_1=2 for both. Mod27 requires u+3−4m_1=0 mod9; u8 fails. For u5, T_N=94; mod81 forces m_2=2 uniquely. Mod243 the next m_3 term vanishes. The left residue is181, right 94*(1−6/5+54/25)≡19, contradiction. This exact grid obstruction is independent of layer length and missing earlier coefficients. Thus no planar case survives at d_+=7. At higher Newton dimension the old grouping rank reserve §60 gives d_+>=9.

### 3. Five residual asymmetric scalar profiles

For one-dimensional z13,d_+=7, total positive vertices r=8. The L2 proof §12 is rank-independent. Pure L>=7 (§7), the last case (3,5;1,242), has A without actual zero vertices and B consuming all six active zeros. At r8, if A has six vertices, the larger factor B has only two; §63 forces the smaller A binomial, contradicting A_s=1,A_(2s)=8/9. Hence A<=5 as needed by §7's fractional-ideal width argument, which closes the case. All other L>=6 modes are already impossible or directly replaceable (z13>=r). The symmetric L3 modes in §11 are either excluded by the Catalan sieve §13 or require both sides>=5 by §14, so impossible at r8.

The remaining nonsymmetric profiles from §§9–11, after the prior exact scalar prices, are these five. Each has positive first,second and gap entries; if one side had<=2 vertices it cannot have the mandatory five occupied positive positions, and the prior side-specific three-vertex contradictions exclude <=3. Recompute lattice failure indices (including the formerly unprinted L4 forced lattice failure):
```
outer  h,k    u,v                               failure index, residual
5      3,8    26,5131                            5,24723
5      6,10   244,58805                          4,10668159
4      3,8    19,6215                            5,21195
3      4,21   80,7017153607                      4,128919401703
3      61,3   120480134045351315251152596516,19  4,515847840294045013943464636095
```
Thus each factor would have exactly four positive vertices. The previous rank-six exclusions did not establish this larger-rank contradiction; the following one-side test does.

### 4. Complete one-sided support replay

Use precisely §15's new algorithm: each four-vertex geometry is generated by the pinned rank19 atlas machinery, with the five new mandatory profiles above and exact integer interval scale3^100 (covers even the large depth61 grid without initial rounding). Both orientations and the shared-root LSM test where necessary, and all nonmultiple/gap fiber arrangements. Retain the directed necessary interval screens only; counts of dedup geometries per side are (56,297),(28,116),(49,238),(32,35),(35,32). The one-side proof requires neither a five-vertex opposing geometry nor any factor-count cap. For lattice failure n the necessary monoid repair equality, strict positivity and ordered fiber constraints, first nonmultiple t<=n/2, and actual homothetic degree are imposed exactly as in §15. Initial systems by dimension:
```
numerators ; first-side 0/1/2 | second-side 0/1/2 ; explored regions ; event steps
26,5131 ; 48/9/0 | 213/439/0 ; 65/1400 ; 410/5490
244,58805 ; 18/4/0 | 55/42/0 ; 30/155 ; 183/939
19,6215 ; 41/4/0 | 198/294/0 ; 53/1024 ; 311/3681
80,7017153607 ; 19/4/0 | 22/4/0 ; 31/26 ; 184/28
120480134045351315251152596516,19 ; 22/4/0 | 19/4/0 ; 26/31 ; 26/177
```
Totals 655 fixed,808 one-parameter,zero two-parameter =1463 initial systems. Lazy exact sign partitions produce1378 additional feasible comparison regions,2841 total;11429 coefficient-event steps, max positive opposite positions9, zero truncated or surviving regions. Every branch rejects by a bounded coefficient row or known support/leading constraint, never by a support prefix truncation. This exhausts all five four-side configurations with ANY opposing positive-vertex count. The new [standalone replay](../code/rank20-thirteen-zero-replay.cjs) imports byte-pinned earlier geometry and support-completion sources, so the algorithms are not duplicated. The exact checked V8 execution of those algorithms generated the counts, including the guarded depth61 profile using BigInt modular row inversion (no factoring).

### 5. Frontier

All arity>=3 modes at z<=13 are impossible by part1 and prior triple proofs. Planar at z13,d_+=7 is excluded by part2, and higher dimensions by §60. The binary one-dimensional scalar atlas reduces by part3 to the five profiles closed by part4. Consequently the whole equality allocation (13,7) at D20 is eliminated. The only remaining allocation at actual rank20 is **(14,6)**. The global necessary D>=20 and z>=12 remain; D>=21 now requires the fourteen-zero positive-rank-six exclusion. No fixed numerical endpoint or unrestricted pointwise integer complexity claim.


## 17. Fourteen-zero length-two triple exclusion (31 December 2026)

**Bounds synthesis / existing-idea audit at `dbaf95d92d6a4e87e78ad5f30f49eecf2f82ba03`.** Checked THEORY.md, both topical indexes, this packet §§1–16, saturated forest §§63–64,68,75–78,89, and state/feasibility §§32–35. The former length-two triple theorem §3 has thirteen zeros only. The strict extension below handles fourteen zeros, including the new (2,4,6), (2,5,5), and (4,4,4) size allocations without large-integer factorization. No fixed target solving.

At the remaining equality (z,d_+)=(14,6), §§63–64 of saturated forest exclude dimension>=2 and any binomial child; since r=7, arity is at most three. Here close the arity-three L=2 lane. In fact the new scalar obstruction is independent of the positive-vertex budget.

With two preceding unary zero ancestors, the product c of the three strict constants satisfies c>=5/9, so no pure reciprocal factor can occur. Their reduced numerators are odd and pairwise coprime; every nonpure odd factor has depth>=2 and at least two active zeros. Since the total active count<=12, the three maximal ordered allocations not containing two sizes<=3 are (2,4,6), (2,5,5), (3,4,5), (4,4,4). Any allocation having two sizes<=3 has product <=49/81, incompatible with c>=2/3−3^-6: indeed total denominator depth d>=6, and the outer complement with two terms is either exactly 5/9 (depth2), or at least 2/3−3^-d. The four retained allocation product caps are all <8/9−3^-6, hence one outer primitive is exactly1/3. Consequently

    c=2/3−3^-d,   a=2*3^(d−1)−1,   d>=6.

All bounds below permit domination by smaller active allocations; the parity menus of state §§32–33 cover those as well.

### Three direct sparse-divisibility families

For (2,4,6), the O2 constant exceeds (2/3−3^-6)/[(25/27)(2173/2187)]>19/27; hence it is 7/9. The O4 factor exceeds (2/3−3^-6)/[(7/9)(2173/2187)]>23/27, forcing canonical mass<=5 and form 8/9+3^-h (h>=3). The O6 factor exceeds (2/3−3^-6)/[(7/9)(25/27)]>59/81, so its raw cap is19. Therefore d<=floor((3*5*19+1)/2)=143. Directly test 7*(8*3^(h−2)+1) | a, for d6..143, h3..d−4. Only d with 7|a need be examined. Zero hits among 1633 candidate pairs.

For (3,4,5) the proof in §3 already covers the dominated allocation: O3 small forced7/9, O4 has the same mass-five high family, O5 has raw cap9. Direct replay over d<=68 and h<=d−4 gives 320 divisibilities tested, zero hits (the former 330 count includes unnecessary lower depths).

For (4,4,4) write the upper cap U=25/27. At least one value exceeds23/27 since (23/27)^3<c. If at most one does, each other value is at least c/[U*(23/27)]>67/81. A strict odd4 value in (67/81,23/27] must be exactly23/27: the raw-five form has either two first-thirds followed by at least one ninth (then a mass-five value <=23/27 has at most one ninth and two later tokens, attaining23/27 only with both at depth3), or a smaller leading prefix, giving at most67/81 below23/27; the raw-seven shape is 1/3 plus a scaled two-zero times a one-zero constant, with next smaller value <=65/81 by state §32 and the three-token gap. A unit two-zero child gives <=7/9; raw nine gives <=17/27. Thus the two low factors would have the same numerator23, impossible. At least two factors exceed23/27, each of the form 8/9+3^-h with raw cap5. The third exceeds c/U²>17/27, giving raw cap7. Depth d<=88. Directly test distinct high numerator pairs h<j (the matching depth would duplicate the numerator), h+j<=d−2. Prefilter first divisor, then test the pair product. 160 such tests, zero hits.

### The two-size-five allocation

For (2,5,5), if the small value is <=19/27, each large value exceeds (2/3−3^-6)/[(19/27)(79/81)]>235/243. Only the raw-seven menu can reach this interval and its next canonical mass-seven value below79/81 is at most235/243; both would equal79/81, contradicting coprimality. Thus the small factor again equals7/9. Each O5 exceeds (2/3−3^-6)/[(7/9)(79/81)]>71/81>23/27, hence raw cap9. A raw-nine O5 has a three-zero even child and one-zero child under its root (raw4*2+1). To exceed71/81 the outer primitive and product scale must be maximal and both children must attain their own maxima (8/9 and2/3). If a child is smaller, use the four-token next bound22/27 or the two-token next bound4/9. Therefore any such raw-nine factor is exactly25/27. Both cannot equal this by coprimality. At least one factor has raw cap7. If the other is raw-nine its companion must exceed c/[(7/9)(25/27)]>223/243; if both are raw-cap-seven the larger exceeds sqrt(c/(7/9))>223/243. In either case a canonical odd mass<=7 value above223/243 (= 2/3+2/9+2/81+1/243) must begin with ternary digits 221 or222: a first three digits <=220 gives at most223/243. The complete reduced menu is therefore
```
25/27
25/27 + 3^-i + 3^-h, 4<=i<=h
26/27 + 3^-h, h>=4 .
```
The remaining canonical mass after221 is zero or two; after222 it is exactly one. No omitted deeper digits. This factor has raw cap7, so d<=floor((3*7*9+1)/2)=95. Check every high-menu numerator u at depth h<=d−4 against 7u | a. 21960 exact tests, zero hits.

### Standalone direct replay

No prime test or factorization is used. In each loop only the necessary numerator divisibility is tested; because none passes, no support atlas or row assumptions are required.
```js
const P=[1n];for(let j=1;j<=143;j++)P.push(3n*P[j-1]);
const Q=(h)=>8n*P[h-2]+1n;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function run(limit,make){let tests=0,hits=0;
 for(let d=6;d<=limit;d++){let a=2n*P[d-1]-1n;
 make(d,a,(u,v)=>{tests++;if(gcd(u,v)===1n&&a%(u*v)===0n)hits++})}
 return [tests,hits]}
const small=(d,a,test)=>{if(a%7n===0n)for(let h=3;h<=d-4;h++)test(7n,Q(h))};
const A=run(143,small),B=run(68,small);
const C=run(95,(d,a,test)=>{if(a%7n)return;test(7n,25n);
 for(let h=4;h<=d-4;h++){test(7n,26n*P[h-3]+1n);
 for(let i=4;i<=h;i++)test(7n,25n*P[h-3]+P[h-i]+1n)}});
const D=run(88,(d,a,test)=>{for(let h=3;h<=d-5;h++){let u=Q(h);if(a%u)continue;
 for(let j=h+1;j<=d-h-2;j++)test(u,Q(j))}});
console.log(A,B,C,D); // [1633,0] [320,0] [21960,0] [160,0]
```
Thus all fourteen-zero triple L=2 allocations are impossible, and at rank20 only binary and triple L>=3 remain. Global necessary D>=20 remains unchanged. The new proof is a general normalized reciprocal-tree constraint and not an intrinsic complexity lower bound without the surrounding hypotheses.


## 18. Fourteen-zero pure triple modes: all except L5/L6 excluded (31 December 2026)

**Literature synthesis / existing-idea audit at `682aed0947793debd24b49626c0c5c1e57dfa00e`.** Checked THEORY.md, both topical indexes, §§1–2,17 here, saturated forest §§68,75–78 and state/feasibility §§32–35. Previous pure triple closure at thirteen zeros does not apply to fourteen. This extension combines short sparse-divisor families with exact first-positive-row reconstruction in the longer modes. Literature comparison: [Lenstra, Finding small degree factors of lacunary polynomials (1999)](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1999a/art.pdf) exploits gaps between sparse polynomial terms to detect bounded-degree polynomial factors over number fields. Its polynomial divisibility theorem does not imply integer divisibility after evaluation at 3; the tests below explicitly use evaluated integer division. [Altman, low-defect representations](https://arxiv.org/abs/1603.06122) describes a different intrinsic bounded-defect problem. No unrestricted complexity conclusion or fixed-target calculation.

Let one of the three subunit constants be a pure reciprocal gamma=3^-g; the remaining two have nonpure constants alpha,beta, product P. There can be at most one pure child. By grouping the first coefficient, P>=1−gamma. As in §1 the product numerator parity is L mod2 (even iff L odd), reduced numerators pairwise coprime, total active budget<=14−L. Denominator depth d is the sum of the three depths. Use O/E for the odd/even active budgets in state §§32–33.

**L3.** The pure child forces exactly two outer thirds and gamma=1/3, so P=1−3^(1−d). Each other constant exceeds8/9 and has depth>=3 (at least four active zeros); d>=7. Available eleven zeros give maximal pairs E4/O7,E5/O6,E6/O5,E7/O4. Their product caps are respectively <=26/27,(80/81)(2173/2187),(728/729)(79/81),25/27, all below728/729<=P. Impossible.

**L4.** The smallest positive complement of four reciprocal terms is at least1/9, so gamma=1/3. There must be two outer thirds and c=1/3−3^-j−3^-d, with j>=3 since P=1−3^(1−j)−3^(1−d)>=2/3. It follows P>=7/9, each odd factor >7/9 and depth>=3, d>=7. The available ten zeros give O4/O6 or O5/O5 up to domination. Both cap products are below 1−1/27−3^-6, forcing j=3. Thus a=8*3^(d−3)−1, P=8/9−3^(1−d).

For O4/O6, the O4 value exceeds P/(2173/2187)>23/27 and belongs to the mass-five high family 8/9+3^-h. The O6 value exceeds P/(25/27)>59/81, raw cap19. Hence d<=49. For O5/O5 each value exceeds P/(79/81)>71/81, raw cap9, and by §17 any raw-nine value in that range equals25/27. At least one has raw cap7; if paired with raw9 its value is >223/243, and if both raw cap7 the larger exceeds sqrt(P)>223/243. Thus exactly the same sparse high menu of §17 covers the selected factor, and d<=33. Enumerate d>=7 and selected depth h, leaving opposing depth k=d−1−h>=2. Divide a by selected reduced numerator u, and reject if resulting v<=1, gcd(u,v)>1, residual canonical digit cap or residual value cap fails. Apply the exact first row in §1. Counts (divisibility tests, divisibility hits, residual cap passes, first row):
```
O4/O6    989   7  2   0
O5/O5   4059   1  0   0
```
For the first line enumerate h=3..d−3, u=8*3^(h−2)+1, caps v<= (2173/2187)*3^k and mass<=19. For the second line try u=25,h=3 and h=4..d−3 with u=26*3^(h−3)+1 or 25*3^(h−3)+3^(h−i)+1,4<=i<=h, caps v<=(79/81)*3^k,mass<=9. The two residual cap passes in the first line both have empty first rows; no factorization or external primality assumption.

**L5 preliminary pure reserve.** Available nine zeros dominate E1/O8,E3/O6,E4/O5,E5/O4,E6/O3,E7/O2. Their product caps all <26/27, so gamma<=1/27 fails the grouped first row. If gamma=1/9, c<1/9 forces two preceding thirds and two ninths (three thirds impossible; with fewer than two thirds the sum is <=7/9, and with two thirds and at most one ninth the sum is <=23/27). Thus c=1/9−3^-d, P=1−3^(2−d). Now P>=8/9, so each nonpure factor has depth>=3; d>=8, P>=728/729, exceeding every cap. Hence gamma=1/3 in any remaining L5 mode. E1 is impossible by the depth-one pair argument of §68 (E1 must be2/3 by E2; its only lower values <=4/9 fail E2). Remaining E3/O6,E4/O5,E5/O4,E6/O3,E7/O2, with the last dominated in value by a factor<1 times7/9 but not excluded here.

**L7 exactly.** Available seven zeros give maximal E1/O6,E3/O4,E4/O3,E5/O2. Cap products less than8/9 force gamma=1/3. E1 must equal2/3 by E2 (else <=4/9), impossible alongside pure1/3 by §68. Remaining three menus, (even raw,value; odd raw,value):
```
4,8/9;9,25/27
6,26/27;5,7/9
10,80/81;3,7/9
```
Raw product<=36, d<=21. Generate each complement b=3^d−a with base3 units1/2, total mass 1,3,5,7, c>=2/9 and a even positive. Screen s3(a)=2d+1−s3(b) and product cap c<=capE*capO/3 against at least one menu. Factor a into coprime prime powers, all two-powers assigned to even u; allocate each other prime power wholly to either u or v, requiring both>1. Enumerate all depths h,k>=1,h+k=d−1 and individual raw/value menu caps, then E2, exact first and second rows as in §1. This is a finite relaxation; factorization exact using the proved thirteen-base threshold from §76, well above 3^21, with product verification. The census is:
```
complements  allocations   cap/depth   E2   first   second
 1294           6524            47     47     18       7
```
All second survivors have R−6C<0, forcing a full lattice by §75. Exact recurrence at next index n sums previous positive cross events with weights 3^(m−1), m=number of positive entries in each contributing product, then solves the unique boundary box as §1. Every listed row fails with an occupied positive cross:
```
u_even,u_odd   h,k   first nonfeasible n   residual
8,73           2,4       3                 -252
8,211          2,5       3                 -159
8,1819         2,7       4                 -4002
22,659         3,6       3                  6084
8,1883         2,7       3                   405
8,49177        2,10      4                 -76899
8,51121        2,10      3                 -19686
```
Pure h=1 throughout. This exhausts L7.

**L8–9 and longer.** At L8 with pure child, O2/O4 or O3/O3 dominate. O3/O3 product<2/3 impossible. Thus gamma=1/3, O2>= (2/3)/(25/27)>19/27 forces7/9; O4>=6/7>23/27 forces8/9+3^-h. Raw cap15, depth d<=11 and h3..8. Filter complement mass <=8 of even parity and coprimality, leaving h3,4 only (both mass8); neither has a positive first row. At L9, E1/O4 or E3/O2 dominate. Pure gamma=1/3, E1 impossible. The first row grouping gives O2>=3/4 hence7/9, E3>=6/7 hence8/9 by the four-token gap. The tuple (1,8,7) with depths (1,2,2) has complement mass7 (compatible with L9) but no positive first row. At L10 at most four active zeros permit O2/O2 only with product<2/3. At L11 at most three active zeros permit E1/O2 only with product<2/3. Larger budgets cannot contain two nonpure factors.

**Frontier.** Combined with §17 every pure arity-three mode at fourteen zeros is excluded except L5,L6; every triple L2 is excluded even without a positive rank limit. Binary and all-active L>=3 remain. Necessary D>=20 remains. The sparse high-numerator catalogues are reused directly rather than duplicating their proofs.


## 19. Complete fourteen-zero pure triple closure (31 December 2026)

**Literal-one synthesis / existing-idea audit at `7435b7823fbd4ab7695249f6f65edc6d44fc887b`.** Checked THEORY.md, both topical indexes, §§1–18 here, saturated forest §§64,67–68,75–78, canonical asymptotic §§17.140–148,159,165, state/feasibility §§32–35, sparse-digit chambers, fixed-defect ranks and ranked-residue windows. Section 18 proves pure L3,4,7+ impossible but leaves L5,6. The strict extension below closes those two modes by a new effective raw-price bound on even seven-zero factors, followed by exact smaller scalar censuses. [Altman–Arias de Reyna v6](https://arxiv.org/abs/2111.00671) concerns substantial low-defect polynomials and their intrinsic stability; the normalized reciprocal first-row obstructions here require the additional supplied forest model. [Sorenson–Webster](https://arxiv.org/abs/1509.00864) supplies the deterministic finite strong-pseudoprime threshold used for factoring the finite complement census only, not any claim about complexity of specific exponents.

### 1. Effective even-seven raw cap in the high-value region

Let an even-numerator strict subunit rooted reciprocal forest constant have at most seven active zeros and value >=6/7. Its canonical ternary mass is bounded by **26**. In a positive normalization one may replace a unit child constant by a single token1 for this scalar-only bound. No implication about reconstructing or deleting its actual positive skeleton.

Indeed, for exactly seven active zeros the child-size partition of six has all child raw counts odd, since root raw count is one plus their product. No size-one child (raw2) is permitted. The only partitions are (6), (4,2), (3,3), (2,2,2). For (6), a unit child collapses to one effective token. Otherwise its constant must be >=6/7−1/3=11/21>113/243, so by the six-zero odd joint menu raw<=25 and root<=26. For (4,2), a unit child collapses, leaving effective cap<=10. If both are strict, the only raw product exceeding25 is 9*3; raw9 O4 has cap17/27, and root <=1/3+(17/27)(7/9)=200/243<6/7. For (3,3), raw root<=5*5+1=26. For (2,2,2), if any child is unit the effective root cap is10; otherwise the value <=1/3+(7/9)^3<6/7. Smaller even active counts have raw<=18. This proves the claimed effective mass cap; a loose bound34 would increase the maximum denominator horizon and unnecessarily require larger-integer factorizations. Multiplying such effective raw caps across strict child factors is safe because unit replacement is equality at the scalar level.

### 2. Complete pure L5 census

By §18 gamma=1/3, even E1 is excluded, and the available nine active zeros permit maximal pairs E3/O6,E4/O5,E5/O4,E6/O3,E7/O2. Necessary other product P>=2/3 sharpens their raw menus:

- E3/O6: odd value >=(2/3)/(8/9)=3/4>59/81, so O6 raw<=19.
- E4/O5: odd value >=(2/3)/(26/27)=9/13>43/81, so O5 raw<=13.
- E5/O4: odd value >=(2/3)/(80/81)=27/40>17/27, so O4 raw<=7.
- E6/O3: O3 raw<=5, E6 raw<=18.
- E7/O2: even value >=(2/3)/(7/9)=6/7, so part1's effective raw<=26, O2 raw<=3.

Thus use the following relaxed individual raw and value caps, dominated smaller allocations included:
```
even raw,value      odd raw,value
4,8/9               19,2173/2187
6,26/27             13,79/81
10,80/81            7,25/27
18,728/729          5,7/9
26,1                3,7/9
```
Maximum raw product M=90, so d<=floor((90+5−1)/2)=47. Generate every reduced complement b=3^d−a with ternary units nonzero and mass 1,3,5, a even positive. Use c=a/3^d>=2/9 and s3(a)=2d+1−s3(b). Require some menu's mass product and maximum value product divided by3 to contain c. Factor a into coprime prime powers, putting 2-primary part in even u and allocating each other whole prime power to either u or v; both>1. For h,k>=1 with h+k=d−1, check both individual mass/value caps against the same menu. With constants (1/3,u/3^h,v/3^k) evaluate E2, first bounded positive row and second row as in §§1,18. Exact counts:
```
complements  allocations  cap/depth  E2  first  second
818            7771          7        7    2      0
```
Thus all L5 pure configurations fail by the second lattice row, even before imposing exact active-zero price or positive skeleton. All factored integers <=3^47 are below the proved thirteen-base threshold 3317044064679887385961981; all prime-power products checked.

### 3. Complete pure L6 census

Available eight active zeros give maximal O2/O6,O3/O5,O4/O4. Every other product cap is below8/9, so gamma=1/3; P>=2/3. For O2 or O3 with a larger companion, the larger must be at least6/7, giving respectively O6 raw<=19 and O5 raw<=9 from the joint menu. For O4/O4 both exceed17/27, so raw<=7 each. Relaxed menus:
```
odd raw,value      odd raw,value
3,7/9              19,2173/2187
5,7/9              9,79/81
7,25/27            7,25/27
```
M=57, d<=floor((57+6−1)/2)=31. Repeat exactly part2 with b mass2,4,6 (a odd); sort the two nonpure numerators u<=v and include both menu orientations. Results:
```
complements  allocations  cap/depth  E2  first  second
609            1570          6        6    1      1
```
The sole second state is (d=11; numerators 1,25,1837; depths 1,3,7), first row (1,2,378), second row (0,7,182). Its first cross C=1837*2+25*378+2*378=13880, R=3^10=59049, so R−6C=−24231<0; by §75 every support is on the lattice of the least positive exponent. At the third row the necessary cross residual is
```
R − 3*(1*7*1837 + 1*182*25 + 2*182 + 378*7) − 9*(1*2*378)
= −9012.
```
It is strictly negative and its cross is positive, so no nonnegative coefficient row can exist. This closes L6.

### 4. Replay specification and scope

The same generic exact sieve as §18 suffices. For each d=3..D, generate b by digits0,1,2 starting with units1 or2, sum bounded with prescribed parity; evaluate a=3^d−b. Precheck by cross multiplication:
```
9*a >= 2*3^d;
s3(a)<=T_u*T_v;
3*a*den_u*den_v <= 3^d*num_u*num_v.
```
Factor a with product check and deterministic bounded primality (first13 prime bases, threshold given above); ordinary trial division is also an exact replay independent of the primality theorem. Enumerate distinct prime-power allocations, depths and caps. E2 check u*3^k+v*3^h+3uv>=3^d. At each row solve
```
uv*x_pure + v*x_u + u*x_v = R-cross,
0<=x_i<=3^(depth_i−1),
R=3^(d−1).
```
First row lower bound1; second lower bound0, cross=3*(v*x_pure*x_u+u*x_pure*x_v+x_u*x_v). Because both other constants >1/3, their entries are uniquely obtained modulo u and v, followed by recovery of pure entry; this avoids any broad enumeration of coefficient boxes. All counts above are from executed exact BigInt checks, not projections from the seven-zero table.

**Frontier.** All pure triples at fourteen zeros are now eliminated, independent of positive support size. The rank20 equality allocation (14,6) only has binary and fully active triple L>=3 branches. Necessary global D>=20 remains. This is a strict extension of §2 and §18; it does not settle arbitrary literal-one complexity.


## 20. Sharp first-sum product price and complete all-active long triple closure (31 December 2026)

**Swarm synthesis / existing-idea audit at `f2d58d26967622b7190d29ef7add1d4fb81f9da5`.** Checked the complete project roster (761 accessible threads, 20 project records, 19 ordinary, one Work, zero supported sends); THEORY.md, both indexes, §§1–19 here, saturated forest §§64,68,75–78, canonical asymptotic §§17.140–148,159,165, and state/feasibility §§32–35. Prior §4 uses coordinatewise lower bounds from E2 to relax the product, not the sharp joint minimum below. Prior §1 closes long triples at thirteen zeros only. The following strict extension provides a general arbitrary-arity price, then closes fourteen-zero all-active L>=6. No fixed-target solving.

### 1. Exact arbitrary-arity product interval under the first-sum condition

For k>=2 and strict positive real caps U_i<1, put e_(k−1)(x)=sum_i prod_(j≠i)x_j. Suppose e_(k−1)(U)>=1. For each possible nonmaximal coordinate i define
```
P_i=prod_(j≠i) U_j,
Q_i=e_(k−2)(U_1,...,omit U_i,...,U_k),
l_i=(1−P_i)/Q_i.
```
Then the exact possible products with 0<x_i<=U_i and e_(k−1)(x)>=1 are the closed interval
```
[min_i P_i*l_i, prod_i U_i].
```
In particular the lower bound is attained with all but one coordinate at its cap. This is a coefficient-first necessary condition only; equality of this real relaxation does not claim an actual reciprocal-tree realization.

Proof. The feasible set is compact, uniformly separated from zero in each coordinate, because if x_i tends to zero then e_(k−1)<=P_i<1 in the limit. At a product minimum e_(k−1)=1, otherwise decrease one coordinate. Suppose two coordinates a,b are below their caps, holding all others fixed. Write C for the positive product of others and D for their elementary symmetric sum of degree k−3 (D=0 for k=2). The equality is C(a+b)+Dab=1. Here b=(1−Ca)/(C+Da), with a ranging over the closed interval determined by the two caps (strict positive since C times either cap <1). For D>0,
```
ab = −(C/D)*a + (1+C²/D)*a/(C+Da),
```
which is concave in a; for D=0 the product is a(1/C−a), also concave. Hence some minimizing endpoint fixes a or b to its cap. Repeat with pairs of uncapped coordinates; after at most k−1 steps a minimizer has all but one capped, giving exactly the displayed candidates. Each candidate is positive and <=its cap by the assumed e_(k−1)(U)>=1. Every intermediate product is possible along the line from a minimizing tuple to U, by monotonicity and continuity. If e_(k−1)(U)<1 the feasible set is empty. The binary classical lower cap is recovered at k=2; the higher-arity version is new within this proof chain.

### 2. Exact coefficient and complement census

In the fourteen-zero all-active triple, outer L>=6, at most 14−L active zeros remain. The odd active minimum is2, even minimum1, and exactly one even factor for odd L. Thus L>=10 impossible. For 6–9 the maximal allocations with parity are
```
L6  O2,O2,O4 | O2,O3,O3
L7  E1,O2,O4 | E1,O3,O3 | E3,O2,O2
L8  O2,O2,O2
L9  E1,O2,O2
```
Here O2=(3,7/9), O3=(5,7/9), E1=(2,2/3), E3=(4,8/9); use the full joint O4 menu (5,25/27),(7,23/27),(9,17/27). Entries are (raw-token cap,value cap). Maximum raw products respectively 81,54,27,18; hence d<=43,30,17,13. For L6/7 use the new exact real product minimum and cap product for every menu; for L8/9 the weaker independent-coordinate lower product cap suffices. Generate reduced ternary complement b=3^d−a with units1/2, parity L and mass<=L; check s3(a)=2d+1−s3(b) against some menu raw product. Exact prime factorization below the proved thirteen-base threshold (all inputs <3^43). Assign each entire prime power to one of three bins, all>1, deduplicate by sorted tuple. Require individual canonical digit mass and parity compatible with one menu permutation. For each numerator u_i take minimum strict-subunit depth h_i^0 and distribute depth excess to at most one coordinate: if two depths exceed minima those constants are both <1/3, then E2<7/9, impossible. Thus complete for any first-sum feasible tuple. Evaluate individual value caps, E2 and unique bounded first and second coefficient rows as in §1. Counts from executed exact BigInt:
```
L    Dmax   complements  allocations   cap/depth  E2   first  second
6     43     172503       1542271          100     89     7      0
7     30     199800       2403008          635    541   146      7
8     17      55199         51195           38     11     1      0
9     13      20365         42081          183     33    12      1
```
All factor products checked. The larger enumeration here works on generic symbolic reciprocal constants, not target integers or fixed exponent complexity. To replay L6/7 efficiently, for each d take the minimum lower product and maximum upper product among menu states with raw capacity>=2d+1−L. Convert to an inclusive integer interval for b. Enumerate canonical digits from highest to lowest; a partial sum b0 with r tokens remaining at depth<=j cannot reach above b0+r*3^j, nor below b0+1 because a nonzero units digit remains. This prunes only impossible prefixes. At the leaf apply the exact individual menu product and mass filter. For L8/9 enumerate from units upwards and use the product of coordinate lower bounds (1−U_j U_k)/(U_j+U_k) for each i. Both are complete relaxations.

### 3. Every surviving row forces and fails a lattice recurrence

The exact eight survivor records (L9 shares one with L7):
```
L   d   numerators       depths  first row    second row    R−6C    failure n,residual
7   8   2,7,187          1,2,5   1,1,36       0,1,20       −879       4,510
7   8   2,19,55          1,3,4   1,9,4        0,2,1        −1671      4,−933
7  10   2,5,1733         1,2,7   1,3,62       0,0,204      −15603     3,11277
7  12   2,19,4639        1,3,8   1,8,389      0,0,657      −127215    4,−72864
7  12   2,163,523        1,5,6   1,81,22      0,18,30      −119931    3,101241
7  13   2,19,13237       1,3,9   1,7,2490     0,0,183      −517533    3,356454
7  16   2,1459,4735      1,7,8   1,729,184    0,162,291    −9582351   4,−6203844
9   8   2,19,55          1,3,4   1,9,4        0,2,1        −1671      4,−933
```
Here R=3^(d−1) and C is the first positive pair cross numerator (with the third constant numerator). R−6C<0 forces all support on the least-exponent lattice by §75. Use the exact scalar recurrence: at n>=3, sum products of previously determined numerator entries at index tuples totaling n, each index<n. With m positive indices multiply by 3^(m−1); subtract this positive cross contribution from R and solve the bounded boundary row (unique modulo the coprime large numerators, recover possible one small entry by subtraction). Each listed failure has strictly positive cross and an empty row, so an absent H position cannot evade the contradiction. No prefix truncation is counted as exclusion. All L>=6 all-active triple modes closed.

**Frontier.** At fourteen zeros all pure triples are already eliminated (§19), L2 is closed (§17), and now every triple L>=6 is excluded. Only binary branches and fully active triple L=3,4,5 remain in equality (14,6). The exact e_(k−1) product interval also applies independently to arbitrary-arity normalized forests with real caps, and may substantially shrink future scalar censuses. Global necessary D>=20 unchanged.


## 21. Factorization-free sparse pair reconstruction closes L5 allocation E1/O2/O6 (31 December 2026)

**Exact-state synthesis / existing-idea audit at `7e49ac7daa49f4726ec1116cef7499abce0929d4`.** Checked THEORY.md, both topical indexes, §§1–20 here, saturated forest §§68,75–78, state/feasibility §§32–36, and structural-divisibility/reconstruction. Section 17 uses direct sparse divisibility for selected L2 families; §4's L5 census relies on certified factorization and closes thirteen zeros only. The following strict extension gives a general factoring-free conditional reconstruction algorithm and closes the first, deepest allowed fourteen-zero L5 allocation E1/O2/O6. The positive-box price uses the new exact product interval §20 and weighted loss theorem state §36. [Lenstra's sparse polynomial factorization theorem](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1999a/art.pdf) concerns factors over number fields; evaluated integer divisibility need not agree with polynomial divisibility. The present exact direct-divisibility sieve does not rely on that implication or on any unproved primality. No fixed complexity endpoint solved.

### 1. General sparse pair reconstruction without factoring

For normalized ternary k-factor constant product c=a/3^d (reduced, a coprime to3), suppose k−1 selected constants have finite canonical digit mass caps T_i and declared individual scalar intervals. Their depth menus can be generated directly: for each h_i>=1, enumerate nondecreasing primitive depths j_1,...,j_m in [1,h_i] with multiplicity<=2, m<=T_i and prescribed parity, maximum exactly h_i. Numerator u_i=sum 3^(h_i−j_l), coprime to3. Reject u_i>=3^h_i and out-of-interval values. This enumerates the complete necessary canonical menu, whether or not a normalized tree realizes each entry. Given a and d, choose the k−1 pairs (u_i,h_i), checking exact divisibility into the successive quotient and coprimality of selected factors (including the residual quotient). The last numerator is the remaining quotient, last depth is d−sum h_i. Test its scalar caps, mass and exact parity. Then apply first-sum and coefficient rows.

Completeness follows from every true factor having its reduced canonical digit expansion in the selected menu, and pairwise numerator coprimality. No prime factorization is needed at any depth, and no "probably prime" residual can discard a case. For fixed token ceilings and arity, each menu has size polynomial in D (depth<=D), with bit length O(D) for radix3; the complement menu of bounded mass L also has polynomial size in D. A crude product enumeration is therefore polynomial in the *numeric depth bound* D for fixed L,T_i,k (not polynomial jointly in unrestricted token caps and not an intrinsic complexity algorithm). One can use joint price intervals, first-digit lower bounds and sorted depth sums to remove most candidates. At k=3 the residual factor and its depth are determined by two sparse divisors. The exact row inverse from §1 then applies independently of whether a primality decomposition is known.

### 2. New L5 allocation E1/O2/O6

At fourteen zeros and L5, parity requires one even and two odd nonpure factors. Maximal active allocations are (1;2,6),(1;3,5),(1;4,4),(3;2,4),(3;3,3),(4;2,3),(5;2,2). This section handles the first, including dominated smaller allocations. Use E1=(2,2/3), O2=(3,7/9), and O6's joint raw/value menu in state §33:
```
(11,2173/2187), (13,235/243), (19,79/81),
(21,59/81), (25,17/27), (33,113/243).
```
Each is a raw upper bound and value upper bound, not a joint realization claim. M<=2*3*33=198 gives d<=floor((198+4)/2)=101, far beyond the certified finite strong-pseudoprime threshold if one factors the entire a. The sharper first-sum product minimum §20 applies to each menu. At any such feasible state the E1 constant >=(1−(7/9)*(2173/2187))/[(7/9)+(2173/2187)]>2/27. Thus its two-token canonical expression has a primitive at depth1 or2. The O2 constant >=(1−(2/3)*(2173/2187))/[(2/3)+(2173/2187)]>5/27. Its mass is exactly3 (a carry would make mass1 and a pure reciprocal, excluded by §19). If it has no first-third digit, it must contain two ninths: at most one ninth and two later terms give <=5/27. Therefore the two selected numerator/depth menus are EXACT necessary classes:
```
even one: u=3^(h−j)+1,   j=1 or2, 1<=j<=h;
odd two:  v=3^(k−1)+3^(k−i)+1, 1<=i<=k, k>=2,
          or v=2*3^(k−2)+1, k>=3.
```
For each reject canonical numerator multiple of3 or non-subunit; cap value of odd factor at7/9. Further restrict each menu member by its own lower bound (1−A_j A_k)/(A_j+A_k), not a stronger joint realizability assumption. For d3..101 generate b=3^d−a of odd ternary mass1,3,5 and nonzero units. Apply §20's sharp product lower/upper and raw-cap mass test. For each menu passing, directly test u at h<=d−4 divides a and residual odd (full 2-part in u), with gcd(u,a/u)=1. Then for each odd-menu v,k with ell=d−h−k>=2, test v divides a/u and gcd(v,a/(uv))=1; the remaining numerator w=a/(uv)>1, and ell fixed. Check its mass and value against the chosen O6 menu, deduplicate (d,u,h,v,k,w,ell), then E2, exact first row, second row.

Executed BigInt results (menu visits counted explicitly; residual cap passes and beyond deduplicated):
```
complement states                    52124
even divisor/2-part visits           174346
odd divisor tests                   89414069
two divisor and coprimality passes   119576
unique residual cap/depth              566
E2 passes                              543
first row                              199
second row                               7
```
The high depth menu reaches d101 with no external factorization at all. This is a complete necessary-menu enumeration, not a runtime claim for arbitrary weights. For exact replay one may loop h,k up to d−2 in the displayed families, filter j and i as above, and use descending complement digits as §20. The actual run precomputed depth<=98 lists (safe for d<=101,h+other depths positive, odd nonpure depths>=2); lower bounds and remaining depth check ensure completeness. All arithmetic on integers, denominators powers of3. The only second-row survivors:
```
d  numerators        depths     first row          second row      R−6C            fail n,residual
7  2,5,71            1,2,4       1,2,9              0,0,6           −609                 4,−75
17 2,19,1132789      1,3,13      1,2,447173         0,0,141975      −32256621            3,25201332
17 2,5,4303943       1,2,14      1,1,1291912        0,0,300474      −37037241            3,25109559
21 2,5,348146999     1,2,18      1,2,35346141       0,0,44355660    −2599671201          3,1652951043
21 2,7,245981257     1,2,18      1,2,55785041       0,0,12142179    −3146803389          3,2081961756
21 2,7,242906497     1,2,18      1,1,92901852       0,0,17836779    −2987354589          4,−1206167646
23 2,7,2241504205    1,2,20      1,3,160107496      0,0,354523530   −21454400769         3,13231739547
```
Every R−6C<0, forcing lattice support by §75. In the last column the unique nonnegative bounded row is absent despite positive cross, by recurrence §20 (previous index tuples totaling n, weighted by 3^(number of positive entries−1)). Exact checks all seven reached contradiction at n3 or4, no truncation. The first two profiles are known §4; the other five are genuinely additional and now excluded.

**Frontier:** arity-three L5 at fourteen zeros still requires six maximal allocations (E1/O3/O5,E1/O4/O4,E3/O2/O4,E3/O3/O3,E4/O2/O3,E5/O2/O2), along with L3,L4 and binary. The global D>=20 barrier remains. The new direct sparse pair algorithm avoids incomplete or uncertified high integer factoring; its explicit cost menus are reusable for the remaining allocations.


## 22. L5 higher-even allocations closed by high-depth sparse reconstruction and exact carry price (31 December 2026)

**Exact-state continuation / existing-idea audit at `cdb7901fff443a14504f70d0326eb6908066c2ef`.** Checked THEORY.md, both topical indexes, §§1–21 here, saturated forest §§68,75–78, and state/feasibility §§32–36. §21 leaves six L5 allocations. The following strict extension closes the four with even budget at least three: E3/O2/O4,E3/O3/O3,E4/O2/O3,E5/O2/O2. The direct high-depth sieve uses §21's factoring-free reconstruction; the final low-depth survivor uses the exact one-carry star bound of state §35 rather than a loose raw mass. No fixed target solving.

### 1. Four allocation joint census through depth52

Use E3=(4,8/9),E4=(6,26/27),E5=(10,80/81); O2=(3,7/9),O3=(5,7/9); O4=(5,25/27),(7,23/27),(9,17/27). Maximal raw products for the four allocations are108,100,90,90, so d<=56,52,47,47 respectively. Each menu uses exact §20 real product interval and complement digit identity. For d3..52, each factored a is even. After stripping factors of2 its odd cofactor is below the verified thirteen-base strong-pseudoprime threshold: for d<=50 use a/2<3^50/2; for d51–52 the surviving raw menus hold product cap <=(8/9)(7/9)^2=392/729, and (392/729)*3^52/2<3317044064679887385961981. Thus every factorization is certified, reconstructing the complete product.

Enumerate canonical complement b of mass1,3,5, units nonzero. Screen existence of a menu with correct product interval and mass. Allocate whole prime powers to three nontrivial bins, even first, remaining two sorted ascending. Use both odd menu orientations, individual mass/parity/value caps, at-most-one excess depth, then E2 and exact first/second rows. Executed exact counts, with high d53..56 set aside:
```
complement  allocations  cap/depth  E2   first  second
46668        2274874        253     191   36      2
```
Only two exact second rows:
```
d   numerators    depths   first row  second row  R−6C
10  230,7,19      5,2,3    1,3,4      6,2,1        2613
11  2062,5,7      7,2,2    391,1,3    125,0,1    −29679
```
The second is lattice-only by §75 and fails at n=3 with strictly positive cross and residual28191. The first is not assumed lattice-only; part3 excludes its even constant itself. These counts are for a relaxation of actual exact active prices.

### 2. All high d53..56 states closed without factoring

The only raw menu capable of s3(a)>=2d−4>=102 is E3/O2/O4 with raw caps(4,3,9) and value caps(8/9,7/9,17/27). Applying the same complement and §20 product screen leaves 5837 distinct complements. Exact first-sum individual lower bounds give even constant >=(1−(7/9)(17/27))/[(7/9)+(17/27)]>8/27, and O2 >=(1−(8/9)(17/27))/[(8/9)+(17/27)]>7/27. An even canonical mass2 or4 with no first-third digit has max8/27 (two ninths plus two twenty-sevenths); an odd mass3 with no third has max7/27. Hence both selected factors must have at least one third.

The complete selected canonical numerator families are:
```
E3: 3^(h−1)+1  (mass2),
    3^(h−1)+3^(h−i)+3^(h−j)+1  (mass4),
    1<=i<=j<=h, h<=52;
O2: 3^(k−1)+3^(k−i)+1, 1<=i<=k, 2<=k<=53.
```
Keep nonzero units, exact canonical mass, and scalar cap. The actual lists have24753 even states,1430 odd states; bound h<=52,k<=53 follows from d<=56 and other nonpure odd factors depth>=2. For each of the 5837 complements, first divide by an O2 numerator v with k<=d−3, require gcd(v,a/v)=1. Then divide the quotient by an even candidate u at h with ell=d−h−k>=2; remaining odd numerator w>1 coprime to u. Direct necessary residual caps mass<=9, w/3^ell<=17/27. Exact counts:
```
O2 divisor/coprime visits    3859
even divisor tests          81479476
two divisor/coprime passes  6252
residual cap passes         0
```
Every high state is excluded before coefficient rows. No factoring or prime hypotheses above depth52.

### 3. Exact five-zero even-price obstruction at 230/243

The first survivor from part1 requires even constant230/243 with canonical digits 22112 (mass8), exceeding E3/E4 raw4/6, so it can lie only in E5/O2/O2. Prove independently that this even value is not realizable by any strict subunit rooted normalized reciprocal constant with at most five active zeros.

At size5 even raw parity the only root child partitions of four are (4 odd) and (2,2), because all child raw counts must be odd. For (2,2), if both size2 children are strict, value<=1/3+(7/9)^2=76/81=228/243<230/243. If one is unit, collapse its scalar constant to one token, reducing effective raw mass<=4, contradiction to mass8. For (4 odd), the odd four-zero child has raw5,7,9. The raw5 child gives outer raw6, too small. The raw9 child comes from three size1 children under its root; the total expression has two primitive reciprocal terms S plus a scaled product P of three strict size1 constants, raw8 in product, total raw10. Canonical mass8 implies exactly one carry overall, hence at most one carry among the product terms alone. By state §35 (three or more two-token factors), the product has no canonical digit before depth3 and P<1/9. Since S<=2/3, total<7/9, impossible. Extra reciprocal scales only reduce it.

The raw7 odd4 child is the (2,1) partition; the complete rooted expression has form S+lambda H M, where S is two primitive reciprocals (possibly scaled), lambda<=1 a reciprocal scale, H is a three-token size2 constant and M a two-token size1 constant. A unit H reduces effective mass below8; otherwise H<=7/9, M<=2/3. Here raw8 equals canonical mass8, so **no carry anywhere**. If both H and M have two thirds, four product tokens occur at depth2, requiring a carry. Thus if M=2/3 then H<=5/9; otherwise M<=4/9 and H<=7/9. Either way HM<=10/27. If S is not exactly2/3 then S<=4/9, and total<=22/27; hence S=2/3. If lambda<1 then total<=2/3+14/81<230/243, so lambda=1. Necessarily HM=68/243.

If M=2/3, H=34/81 has canonical mass4, exceeding its three tokens. If M<=2/9 the product cannot reach68/243. Thus M=1/3+3^-k,k>=2, and H>=(68/243)/(4/9)=17/27>5/9. A strict three-token H above5/9 must have two thirds, giving H=2/3+3^-h,h>=2. As both numerators are reduced, HM=68/243 forces h+k=5, so only (h,k)=(2,3) or(3,2). Their numerator products are respectively7*10=70 and19*4=76, not68. Contradiction. This exhausts all parity-correct five-zero root partitions including unit internal states. It proves the unique nonlattice survivor impossible at its scalar zero budget without imposing additional support geometry.

**Frontier.** Four more L5 allocations have been eliminated. Only E1/O3/O5 and E1/O4/O4 remain at L5; L3,L4 and binary still open at equality (14,6). The sharp raw-to-canonical carry loss proves a new isolated exact scalar nonrealizability result even though 230/243 falls below the overall even-five value maximum. Necessary D>=20 unchanged.


## 23. Complete fourteen-zero length-five triple closure via canonical-mass-conditioned star prices (31 December 2026)

**Swarm / bounds synthesis and existing-idea audit at `0dceeceadb922dedfc72c6b6a6bbe0baef0acbe9`.** Inspected full project roster: 761 accessible records, 20 active project records (19 ordinary, one Work), zero supported sends; proceeded independently. Checked THEORY.md, both topical indexes, §§1–22 here, saturated forest §§68,75–78, and state/feasibility §§32–36. §22 leaves E1/O3/O5 and E1/O4/O4. The strict extension replaces raw-mass capacities by exact *canonical* digit-mass-dependent scalar caps, thereby sharply restricting high denominator states before applying §21's factorization-free sparse reconstruction. The carry theorems in state §§34–35 are prior; their combined canonical-mass menu and complete exclusion here are new. As distinguished in §21, sparse polynomial factorization over number fields is not a certificate for evaluated integer factors. No fixed complexity endpoints.

### 1. Refined canonical-mass/value menu

For an odd nonpure factor, canonical mass is odd and at least3. The following table is a value upper bound **at the specified canonical mass**, not at raw cap:
```
active zeros     canonical mass      upper value
O3                 3                 7/9
                   5                 17/27
O4                 3,5               25/27
                   7                 19/27
                   9                 323/729
O5                 3,5,7             79/81
                   9                 25/27
                   11                23/27
                   13                4/9
                   15,17             65609/177147
```
O3 mass5 is the two-child no-carry star, state §34. O4 mass9 likewise its three-child star with no carry. O4 mass7 is either raw9 with one carry (same sharp star cap by §35), or raw7 (root with size2 and size1 children) with no carry. The three-token size2 child H cannot be unit, since that reduces effective raw mass. If the two-token M=2/3, H cannot have two thirds because the product would carry at depth2; hence H<=5/9, HM<=10/27. If M<2/3, M<=4/9 and HM<=28/81. The root adds <=1/3, giving19/27. Raw5 and smaller are covered by §32. Thus O4 mass7 is strictly sharper than its earlier separate raw/value cap23/27.

O5 masses<=11 are the previous joint caps of state §33 interpreted by requiring raw count at least the canonical mass. For mass13 either raw13 (root over size2 plus two size1), or raw17 (four size1). Raw13 has no carry, no unit size2 child (would lower effective mass); all product terms have minimum depth3, so their canonical contribution <1/9 and root <=4/9. In the raw17 case there are at most2 carries total, including those internal to the product. The product raw minimum depth4 and state §35 imply no canonical digit before depth3: a depth2 digit requires4 carries. So again product <1/9 and outer cap4/9. For mass15 or17 the raw17 star has at most1 carry, hence sharp cap by §35:
```
1/3+3^-3(1−3^-8)=65609/177147.
```
These caps hold for all dominated smaller active allocations as well. Use canonical mass submultiplicativity s3(a)<=2*m_odd1*m_odd2, not just raw product. In E1/O3/O5, O3 mass5 and O5 mass>=13 imply E2<=(2/3)(17/27)+(2/3)(4/9)+(17/27)(4/9)=242/243<1. Thus if O3 mass5 its companion mass<=11, giving d<=57. If O3 mass3 its companion mass<=17 gives d<=53. In E1/O4/O4 both mass9 imply E2<1; at most one mass9, other mass<=7, giving d<=65. This reduces the original raw bound dramatically without any unsupported factorization.

### 2. Low-depth exact census

Use E1=(mass2,2/3), the table above, and §20's exact product interval. Canonical complement b mass1,3,5, nonzero units, and s3(a)=2d+1−s3(b). For each d3..51 retain b iff some menu of exact canonical masses passes product interval and capacity. Every a<3^51 is below certified thirteen-base pseudoprime threshold. Factor into prime powers; allocate entire powers into three nontrivial coprime bins (even first, odd numerators sorted, both orientations). Check exact individual canonical masses, value caps, at-most-one depth excess, E2, first/second bounded rows. Exact results:
```
complements    allocations   cap/depth  E2   first  second
25400           1354760          200    191    72      2
```
Two second survivors:
```
d  numerators   depths  first       second   R−6C    lattice failure n,residual
7  2,5,71       1,2,4   1,2,9       0,0,6    −609       4,−75
13 2,139,1909   1,5,7   1,52,243    0,3,162  −418461    4,−104922
```
Both R−6C<0 force full lattice by §75. The first is the earlier known profile; the second is additional and fails the exact positive-cross recurrence §20. No cutoff-based rejection.

### 3. Every high state closed by explicit sparse families

The same canonical-mass and product screen at d52..65 leaves 8757 complements. Only three menu types can supply sufficient mass:
```
g0: E1 mass2, O3 mass5, O5 mass11   (8749 complement visits)
g1: E1 mass2, O3 mass3, O5 mass17   (2 complement visits)
g2: E1 mass2, O4 masses9 and7      (14 complement visits)
```
Some complements pass more than one type, explaining overlap of visit counts. We now test all high states without factoring.

**g0.** The E1 lower cap from O3<=17/27 and O5<=23/27 exceeds2/9; hence its two-token constant has a third, u=3^(h−1)+1. The odd3 lower bound from E1<=2/3 and O5<=23/27 is35/123>7/27. Its mass5 forces the two-child carry-free star. Absorb reciprocal scales to write
```
beta=3^-j+3^-r(1+3^-g)(1+3^-k),
j>=1,r>=2,0<=g<=k.
```
If j>=2 and r>=3, beta<=1/9+4/27=7/27, contradiction; therefore j=1 or r=2. No carry means reduced depth t=max(j,r+g+k) (units positive). At high d<=57, t<=54 since other depths>=1 and2. Enumerate r=2..54, 0<=g<=k, r+g+k<=54 with j1; for r2 also j2..54. Retain mass exactly5, 35/123<=beta<=17/27, reduced nonunit and deduplicate (numerator v,depth t). There are13480 exact candidates. For each high complement test v divides a, gcd(v,a/v)=1; for each h=1..d−t−2 test u divides a/v, recover w and ell=d−t−h. Verify full coprimality, residual odd mass exactly11 and cap23/27. No residual cap pass.

**g1.** O5 mass17 implies cap65609/177147; E2 then forces E1>4/9, exactly2/3, and O3 mass3>19/27, exactly7/9. Just test 2*7 divides a, with residual mass17 and the sharp cap. Neither complement passes the residual cap.

**g2.** O4 mass9 has cap323/729 and other mass7 cap19/27. E2 forces E1>4/9, exactly2/3, and selected star value beta>=43/111. Its carry-free expression is 3^-j+3^-r prod(1+3^-g_i), r>=3, g_i>=0. If j>=2, state §34 gives value<=1/9+(323/729−1/3)<43/111; if r>=4, the same bound scaled by at least another third gives <=1/3+(323/729−1/3)/3<43/111. Thus j=1,r=3. Enumerate 0<=g1<=g2<=g3, sum<=59, depth t=3+sum<=62, retain reduced canonical mass9 and 43/111<=beta<=323/729; deduplicate numerator/depth. Exactly952 candidates. Test 2*v divides a with full coprimality, residual mass7 and cap19/27.

Replayed exact integer divisibility counts:
```
type     selected divisor tests  full pair divisor/coprime passes  residual cap passes
g0           103400436                        2947                         0
g1                   2                           1                         0
g2               10710                           0                         0
```
The g0 selected divisor count includes tests with t<=d−3, and full pair count is after the even factor has divided the quotient. All evaluated with BigInt; no prime or factorization assumptions for high depths. All menu bounds and depth limits are necessary, so empty relaxed cap passes exclude every actual state.

**Conclusion.** Both remaining L5 allocations are excluded. With §§21–22 this proves **complete fourteen-zero L5 triple exclusion**. Together with §§17–20, all triples except fully active L3 and L4 are closed, independent of positive support size. Binary branches remain. Global D>=20 still unchanged. The exact canonical-mass-conditioned scalar caps are separately reusable in later high-depth product bounds.


## 24. Complete fourteen-zero length-four triple closure by depth-budget and sparse state families (31 December 2026)

**Literature synthesis / existing-idea audit at `487802d5be6e1c14a10e567d7055156ec70c3813`.** Checked THEORY.md, both topical indexes, §§1–23 here, saturated forest §§68,75–78, state/feasibility §§32–36. Section 5's complete L4 result stops at thirteen zeros. The strict extension uses the canonical-mass bounds §23 and a new sharper high-mass O6 envelope from the minimum-depth carry budget of state §35, then factorization-free sparse pair reconstruction from §21. [Altman, Integer Complexity: Representing Numbers of Bounded Defect](https://arxiv.org/abs/1603.06122) gives truncated low-defect polynomial catalogues for intrinsic complexity; these factor-constant tests instead use the additional normalized reciprocal witness structure and exact coefficient equations. For bounded factorization the separately published [Sorenson–Webster](https://arxiv.org/abs/1509.00864) threshold applies below 3^51; high depths require no primality assumptions. No fixed target solving.

### 1. L4 complement and high-mass O6 bound

By §19 pure factors excluded. All odd nonpure constants have reduced depth>=2, so d>=6. Four preceding reciprocals give reduced canonical complement of mass2 or4. At most two thirds can occur in any strict positive complement; if two occur and mass4, one of the other depths is d and the other is at least2. Hence
```
c >= 2/9−3^-d >= 161/729.
```
With at most one third, or mass2, the bound is even stronger.

Odd six-zero high-mass menu refinement: the state §33 child-size partitions (2,1,1,1) and (1,1,1,1,1) have respective total raw caps25 and33, with their product terms all at minimum fractional depth e=4 and5. For a root canonical mass m, their product carries are at most C=(rawcap−m)/2. By state §35 any earlier canonical product token at depth j<e costs (3^(e−j)−1)/2 carries. Pack at most two digits at each earliest depth, spending the remaining C greedily; then bound the entire tail starting at e by 3^(1−e), adding root primitive at most1/3. This bounds the value beyond the previous separately derived raw/value caps. For mass23 the raw25 case with C=1 is <=11/27, and raw33 with C=5 is <=32/81; for mass25 the corresponding caps are <=10/27 and31/81, and higher masses only decrease. Every other size-six partition has raw<=21. Consequently safe exact-mass envelope is:
```
canonical mass m   O6 upper value
3,5,7,9,11         2173/2187
13,15,17,19        79/81
21                 59/81
23                 11/27
>=25               31/81
```
Every smaller dominated odd size is covered by these caps. For the L4 allocation O2/O2/O6, the two O2 are distinct coprime reduced numerators; each <=7/9, and at most one can be7/9, with the next value <=19/27. At O6 mass>=25 product <=(7/9)(19/27)(31/81)=4123/19683 <161/729. Hence O6 mass<=23 here. For O2/O3/O5, O5 masses15 and17 have cap65609/177147 by §23; if O3 mass3, it and O2 cannot both equal7/9, and if O3 mass5 it has cap17/27. Either way product<161/729. Thus O5 mass<=13 in this allocation. This is safe even when a raw structure has carries in both subproducts and root.

### 2. Complete low-depth census

At L4 total active budget10, exactly three odd nonpure factors, maximal allocations:
```
G0: O2/O2/O6
G1: O2/O3/O5
G2: O2/O4/O4
G3: O3/O3/O4
```
Use exact canonical mass/value pairs in §23 (O2 mass3 cap7/9), plus the above O6 refinement. Use s3(a)<=product of individual canonical masses and §20's exact product interval for each menu. At d3..51 enumerate b mass2 or4, units nonzero, sorted coprime prime-power allocations, all menu permutations, exact masses, at most one excess depth, first-sum and first/second rows. Certified exact factorization (all a<3^51). Counts:
```
complements   allocations  cap/depth  E2  first  second
11698            94160        27      27    3      0
```
No low-depth survivor. At d>=52 there are5760 distinct complement states (menu types overlap). Max d105 from canonical mass product3*3*23. These are handled without any factoring.

### 3. Complete high-depth necessary sparse lists

For high d, c>=2/9−3^-d. Use the following lists (all values reduced, nonunit, canonical digit mass and cap checked). A list is a superset of necessary projected constant values and need not itself assert realizability.

- **A (mass3)**. Every selected mass-three factor here exceeds7/27 because its other two cap product is at most (7/9)(79/81), so it has a third. List u=3^(h−1)+3^(h−i)+1,1<=i<=h,2<=h<=101, cap7/9. An odd-three factor with canonical mass3 has the same cap as odd-two, so interchangeable in this relaxation.
- **B (mass5 O3)**. Its value exceeds7/27 by the same division test. It is a carry-free two-child star (3^{-j}+3^{-r}(1+3^{-g})(1+3^{-k})), r>=2,0<=g<=k. If j>=2 and r>=3, cap<=7/27, hence j=1 or r=2. Reduced depth h=max(j,r+g+k)<=85, mass5 and cap17/27. Enumerate exactly these parameter families and deduplicate.
- **C (mass5 O4)**. Used only when paired with mass7 or9 O4 and A (G2), so value at least c/[(7/9)(19/27)]>2/5. Its first canonical third is required; among the remaining four tokens at least one has depth<=3 (otherwise max root1/3+2/81+2/243<2/5). List canonical depths (1,i,j,k,h), i<=3, i<=j<=k<=h, 3<=h<=65, exact mass5, cap25/27, value>=2/5.
- **D (mass7 O4, raw-seven realization)**. Used in G2 when both O4 mass7. If both had raw9 then by the one-carry star cap323/729 product would be <c; hence at least one is raw7, no carry. Its normalized constant is (3^{-j}+3^{-r}(1+3^{-g}+3^{-h})(1+3^{-k})), r>=2,0<=g<=h, k>=0, with value>2/5. Since no carry, r>=4 bounds whole value by1/3+1/27<2/5; j>=3 bounds it by1/27+1/3<2/5. Thus j=1,2; r=2,3, total reduced depth<=71, canonical mass7 and cap19/27. Enumerate all these parameters and deduplicate.
- **E (mass9 O4)**. Used only when companion mass7 O4. Then mass-three factor >=c/[(323/729)(19/27)]>19/27, so exactly7/9. Mass9 star value >=c/[(7/9)(19/27)]>2/5. Its carry-free form is (3^{-j}+3^{-r}prod_{i=1}^3(1+3^{-g_i})), r>=3. If j>=2, the star product cap in state §34 gives whole value<2/5; if r>=4, that product cap decreases by at least factor3 and whole value<2/5. Thus j=1,r=3, sorted nonnegative gaps, reduced depth<=92, canonical mass9 cap323/729. Enumerate and deduplicate.

Executed list sizes:
```
A 5150; B 52234; C 93282; D 63876; E 1938.
```
All limits follow from d bounds and other factors' positive depths>=2. In particular G0 M<=207,d<=105; G1 M<=165,d<=84 (mass3 O3 case M<=117,d<=60); G2 both mass9 impossible by c lower bound, so M<=189,d<=96 (mass5/9 M135,d<=69; mass7/7 M147,d<=75); G3 both O3 mass5 and O4 mass9 product<c, so M<=175,d<=89. The selected list of smaller depth for equal-type pairs only needs h<=floor((d−2)/2); the larger selected depth remains <=d−h−2.

### 4. All high assignments exhausted without prime decomposition

For each of the 5760 high-depth complements, keep exact menu types passing product interval and mass. Apply direct pair reconstruction §21. If selected factor classes identical, sort by depth (ties by numerator). First test u divides a, gcd(u,a/u)=1. Then v divides remaining quotient, require full coprimality and positive reduced residual w=a/(uv)>1, ell=d−h−k>=2. Only residual masses belonging to still compatible high menu types are allowed; check its canonical mass and value cap. For G2 mass9/7, select forced7/9 and list E; both mass7 select at least one raw7 using list D. For G3 mass3/5 use A,B, both mass5 use B,B. Exact counts:
```
group/menu    complement visits    first divisors  second divisor tests  full coprime tuples  residual cap
G0 A,A               5760               3740          9197344                 1035                 0
G1 A,B               2229               1348         32081488                  374                 0
G1 A,A                  9                  2             2596                    0                 0
G2 A,C                189                107          4364591                   46                 0
G2 A,D               1500                892         34334689                   99                 0
G2 7/9,E               45                  7             8694                    0                 0
G3 A,B                156                 87           812585                   28                 0
G3 B,B                766                254          3193569                   35                 0
```
The overlap of menu-specific complement visits is allowed; the unique union is 5760. The second divisor counts are exact BigInt tests with depth sum filter, and the coprime tuple count is before residual scalar mass/value bounds. No residual cap survives, so high states need no row computation or primality assertions.

**Frontier.** All fourteen-zero L4 triples are excluded, including arbitrary positive skeleton sizes in this normalized scalar model. Together with §§17–23 this leaves only fully active L3 triples and binary branches at equality (14,6). Necessary D>=20 remains. The depth-budget high-mass O6 envelope and raw-seven sparse O4 support list are separately reusable in remaining higher-depth bounds.


## 25. Complete fourteen-zero length-three even-one triple exclusion (31 December 2026)

**Literal-one synthesis / existing-idea audit at `7c3e6cc5c3055723fbdc94b2f28d26e07c032703`.** Checked THEORY.md, both topical indexes, §§1–24 here, saturated forest §§68,75–78, state/feasibility §§32–36, and canonical asymptotic §§17.140–148,159,165. Section 6 closes thirteen-zero L3 even-one modes only. The strict extension covers the four larger even-one allocations at fourteen zeros. New ingredients are exact high-value canonical conditions on five-zero factors and sparse evaluated divisibility; [Altman–Arias de Reyna](https://arxiv.org/abs/2111.00671) treats intrinsic stable complexity in substantial low-defect families, not these additional normalized reciprocal model obstructions. No fixed-target solving or unconditional intrinsic equality.

### 1. Complement reduction for all fourteen-zero L3 triples

Available eleven active zeros and one even numerator give maximal allocation list
```
E1/O2/O8, E1/O3/O7, E1/O4/O6, E1/O5/O5,
E3/O2/O6, E3/O3/O5, E3/O4/O4,
E4/O2/O5, E4/O3/O4, E5/O2/O4, E5/O3/O3,
E6/O2/O3, E7/O2/O2.
```
Here caps for new O7,O8,E7 may initially be relaxed to1. Every nonpure odd factor has depth>=2, so d>=5. The largest unrestricted product cap in the list is (8/9)(25/27)^2=5000/6561, strictly below7/9−3^-5. If no outer third, complement canonical mass1 or3 has either a sole term <=1/9 or at most two ninths and a deepest term3^-d, so c>=7/9−3^-d. Thus at least one third. With two thirds c=1/3−3^-d; with one third c=2/3−3^-j−3^-d, j>=2. All pure factors already excluded.

### 2. The even-one order lemma

In any E1 mode with two thirds, alpha=c_even>c>=2/9, so alpha=1/3+3^-h. For h>=2, u=3^(h−1)+1 divides a=3^(d−1)−1. The order of3 modulo u is exactly2(h−1) (cf. §78: no smaller positive exponent dividing2(h−1) can have residue1, since any proper divisor is at most h−1 and 3^(h−1)≡−1). Thus 3^(d−1)−1 includes even quotient after dividing u: write exponent multiple of2(h−1), factor 3^(2(h−1))−1=(3^(h−1)−1)u; the first factor even. This contradicts pairwise coprimality of reduced numerators. Hence alpha=2/3 and N=d−1 odd (exact 2-adic valuation1). Every nonpure odd factor has value STRICTLY greater than (1−3^(1−d))/2>=121/243 (d even>=6). Any odd numerator divisor v congruent5 or7 modulo12 has Jacobi (3/v)=−1, impossible because 3^N≡1 mod v with odd N. The three-token factor above121/243 therefore fails by §68's gap/catalogue (forms 5/9 if one third, or 2/3+3^-h if two, all such numerators forbidden; with a single third and less than two ninths, value<=13/27). This excludes E1/O2/O8 for two thirds and also excludes O3 canonical mass3 when in this value range. With one third alpha>4/9 hence alpha=2/3; an O2 or O3 cap7/9 gives total<=14/27<5/9−3^-5, so E1/O2/O8 and E1/O3/O7 impossible in the one-third case as well.

### 3. E1/O3/O7 all depths

For two thirds, O3 must have the raw-five fork b+p M1 M2, b a primitive reciprocal, M1,M2 two-token size1 constants. Its value >121/243 forces p=1, and if b<=1/9 then both children2/3 would give forbidden5/9, every other case<=11/27. Thus b=1/3; if either child lacks a first-third token the value<=13/27. Both are first-third-plus-tail, and if both tails have depth>=2 either both are ninths (43/81 forbidden modulo12) or value<=121/243. Therefore one child2/3, and the other 1/3+3^-k, with k odd>=3 by Jacobi; k1 gives forbidden7/9, even k numerator5 mod12. Hence beta=5/9+2*3^(-k−1), numerator u=5*3^(k−1)+2, depth k+1. The odd-seven companion gamma > (1−3^(1-d))/(2*(47/81)) >=121/141>23/27. Its prior joint menu §9 therefore gives mass<=25 (mass>21 requires value<=25/27). Thus d<=126.

Direct test even d6..126, odd k3..d−4, 2u | a=3^(d−1)−1, residual v=a/(2u), depth l=d−k−2>=2, reduced strict odd and coprime. Impose the stated O7 mass/value caps. **1830 tests, three division hits, three coprime strict tuples, one cap pass** (d24,u47,v1001523179,depths1,4,19,mass23). Exact first row (1,13,223744540); second residual R−3C=6083720586 has no bounded solution, with C=29353152747 and R=3^23. Thus E1/O3/O7 impossible.

### 4. E1/O4/O6 all depths

For one third, necessarily j2: otherwise c>=17/27−3^-5> (2/3)(25/27)(2173/2187). Then a=5*3^(d−2)−1, alpha2/3. O4 beta> (5/9−3^-5)/[(2/3)(2173/2187)]>19/27, in fact >7/9, forcing canonical mass5 by §23's sharper mass7/9 caps. Beta also exceeds23/27? not needed: it exceeds 2/3+2/27+1/81 (maximum mass5 with two thirds but no ninth), hence has two thirds and at least one ninth (a mass5 word with one third cannot exceed17/27). Thus its exact necessary numerator family is
```
u=2*3^(h−1)+3^(h−2)+3^(h−i)+1, 2<=i<=h.
```
Require canonical mass5, reduced subunit, cap25/27. O6 gamma > c/[(2/3)(25/27)]>59/81, so mass<=19 by the canonical menu §24. Thus d<=96, selected h<=93.

For two thirds, O4 beta>1/2 because companion cap2173/2187 and d>=6 (lower >.5 exactly from 121/243 divided by2173/2187); mass9 excluded by cap323/729. The companion gamma> (121/243)/(25/27)>11/27, so mass<=21 (O6 mass23 cap11/27). For selected mass3/5, d<=106 and h<=103, and canonical word >1/2 must have a first third and a second token at depth1 or2 (otherwise even five tokens give<=1/3+2/27+2/81). Enumerate mass3 as (1,i,h), mass5 as (1,i,j,k,h), i<=2 and nondecreasing depths. For mass7, by §23 raw9 one-carry cap323/729<1/2, so the raw7 shape is carry-free; its root must be at depth1, product starts at depth2 (else whole value<1/2). Thus the complete family is
```
beta=1/3+3^-2*(1+3^-g+3^-t)*(1+3^-k), 0<=g<=t,k>=0.
```
d<=148,h=2+t+k<=145, canonical mass7, cap19/27. Exclude Jacobi-forbidden odd numerators in both two-thirds lists; keep reduced subunit and beta>1/2.

Replayed list sizes105258 two-thirds states and4277 one-third states. For each compatible d test 2u|a, v=a/(2u), remaining depth l=d−1−h>=2, odd/coprime strict, O6 canonical mass/value caps from §24. The run permits even weaker companion mass<=21 also in the one-third case (still no pass), and filters true E2 before the first row. Counts:
```
case         divisibility tests  hits  strict tuples  residual cap  first  second
two-thirds       3531829          38       31             1          0      0
one-third         133952           7        1             0          0      0
```
Thus E1/O4/O6 excluded without large factorization.

### 5. E1/O5/O5 one-third case

If j>=3, both odd factors exceed (17/27−3^-d)/[(2/3)(79/81)]. Already at d>=5 this is >8/9, so depths each>=3, d>=7; then the lower bound is >235/243. The odd-five joint menu forces both equal79/81 (mass-seven next gap), contradicting coprimality. Thus j=2, c=5/9−3^-d. Both odd factors exceed7/9 and depth>=3, hence d>=7, and their values exceed23/27 by individual cap comparison. Thus raw<=9 each. The larger exceeds sqrt((5/9−3^-d)/(2/3))>9/10. A raw-nine O5 (size3 even times size1 under root) in this interval equals25/27: the next possible value in that shape is <=71/81 (four-token and two-token gaps). Its canonical mass5 means it is included in the following selected mass5 menu. Any other high factor has raw<=7. Canonical mass<=5 then forces mass5, two first-thirds and two ninths, hence 8/9+3^-h. For canonical mass7, its raw7 shape is three primitive reciprocals S plus product of two two-token constants (chain of three unary ancestors over a two-child fork), with no carries. The product has depth>=2, so <=1/3; beta>9/10 forces S>5/9, i.e. two thirds plus 3^-j, j>=2. Product value>9/10−7/9>1/9 forces depth2. The complete high family is therefore
```
2/3+3^-j+3^-2(1+3^-g)(1+3^-k), 0<=g<=k.
```
Selected mass<=7, remaining mass<=9 gives d<=64. Generate depth<=61 lists with mass5 or7, cap79/81, value>9/10. Direct 2u | 5*3^(d−2)−1 and residual tests O5 mass<=9 and cap (25/27 at mass9). **344 distinct candidates; 10038 divisibility tests, five hits, four strict coprime tuples, one residual cap pass, zero first rows.**

### 6. E1/O5/O5 two-thirds case: exact high-value shape reduction

The larger of the two odd constants beta exceeds sqrt(121/243)>514/729>19/27. Both exceed121/243, so by §23 neither has canonical mass>=13 (cap4/9); companion mass<=11. We show beta has canonical mass<=7 and give a complete sparse enumeration.

Odd size5 partitions of its four child zeros allow raw7,9,11,13,17 (dominated smaller sizes included by canonical mass). Raw17 cap43/81 too small. Raw13 (size2 times two size1 under root), if the size2 child is strict, has value<=1/3+(7/9)(2/3)^2=55/81<514/729. If unit, collapse it to a single scalar token giving effective mass<=5.

For raw11 (odd3 fork times size1 under root), beta>514/729 forces outer primitive1/3, scale1, outer size1 value2/3 (if <=4/9 the cap is1/3+(4/9)(7/9)<514/729). The inner odd3 fork exceeds (514/729−1/3)/(2/3)>5/9. Thus its primitive1/3, scale1, both two-token children with first-third (otherwise product<=4/27), and one equal2/3 (if neither, product<=16/81). Consequently beta=19/27+4*3^(-k−2), k>=1, which has canonical mass<=5 (carry the four raw tokens to one at previous depth and one at original depth).

For raw9 (even3 times size1 under root), outer primitive must be1/3, scale1, and M either2/3 or4/9 (otherwise <=10/27 yields too small). With M4/9 the even3 constant >22/27, hence8/9 by the four-token gap, giving beta59/81 with mass5. With M2/3 the even3 value exceeds (514/729−1/3)/(2/3)>5/9. If it has mass2, effective mass<=5. If canonical mass4, its canonical first digit is2 or else it needs two ninths and one later token. A carry-free mass9 product would require all four even3 digits distinct (product doubles each token) and the maximum four distinct fractional token value40/81<5/9. Hence mass9 impossible. For resulting mass7 there can be only one carry, so the even3 constant must have two thirds and two further distinct depths i<t (if one first-third, the two ninths produce two successive carries; if two other tokens repeated, a second carry). Thus beta takes the necessary sparse form
```
7/9+2*3^-I+2*3^-H, 3<=I<H.
```

For raw7 with canonical mass7, beta=S+3^-r(1+3^-g)(1+3^-k) as in part5, r>=2,0<=g<=k. No carry. If S has no third, S<=7/27 and product<=1/3, impossible. If S has only one third, product's sharper no-carry maximum8/27 forces S>11/27, hence an additional ninth; r=2 (if r>=3 product<=1/9). The S-ninth forbids a leading product multiplicity2 and also forbids two S-ninths. Thus both gaps positive and S<=13/27; product<=16/81, gives <=55/81<514/729. Therefore S=2/3+3^-j,j>=2. If j>=6 and r>=4 then beta<=2/3+3^-6+3^-3=514/729, contradiction (tail starting at depth4 is at most1/27). Thus j<=5 or r<=3. This supplies the complete sparse high mass7 family:
```
2/3+3^-j+3^-r(1+3^-g)(1+3^-k),
j>=2,r>=2,0<=g<=k, j<=5 or r<=3.
```
Every remaining high beta mass<=5 has two first thirds (one first third gives at most17/27), mass3 would force7/9 forbidden by Jacobi, so enumerate canonical mass5 as depths(1,1,i,j,h), 2<=i<=j<=h. Thus beta mass5 or7 and d<=78, depth cap53 for mass5 and75 for mass7 since companion mass<=11. Both sparse mass7 families above are complete. Filter value>514/729, cap79/81, exact mass, reduced numerator, and Jacobi mod12. Total **62736** selected states. For each even d6..78 with capacity test2*m*11>=2d−2, divide a=3^(d−1)−1 by2u, recover other numerator and depth, test coprime strict and O5 canonical mass/value caps through11. Results:
```
divisibility tests   hits  strict tuples  cap  first  second
640739                14        14         3     1      0
```
No second survivors. This closes both E1/O5/O5 branches.

**Conclusion:** every fourteen-zero L3 even-one triple is eliminated. The remaining triple modes at equality (14,6) are the nine E3/E4/E5/E6/E7 allocations displayed in part1; binary remains. Necessary global D>=20 unchanged. The high-value O5 canonical mass<=7 bound and sparse two-thirds families are independent reusable constant-menu results.


## 26. Complete fourteen-zero higher-even L3 closure: all triple branches eliminated (31 December 2026)

**Swarm / weighted structural synthesis and existing-idea audit at `71b8c26588a43b88526dd8b14cda6c052fb93c92`.** Inspected all 761 accessible thread records (20 active project records, 19 ordinary, zero supported sends). Checked THEORY.md, both topical indexes, §§1–25 here, saturated forest §§68,75–78, state/feasibility §§32–36. §25 eliminates only E1; nine higher-even triple allocations remained. The strict extension combines high canonical-mass even-state refinement with the exact sparse inverse state machinery §§21,23–24. Published low-defect polynomial catalogues concern intrinsic complexity; the certificate here requires the normalized reciprocal witness and the established first-row, valuation and support hypotheses. The computations below are generic symbolic constant enumerations, not fixed exponent complexity solving.

### 1. New high canonical-mass even-root bounds

For an even canonical mass m, greedy ternary packing always gives cap1−3^(-m/2). Intersect that with the following structural caps.

- E3 (mass2,4) <=8/9; E4 (mass2,4,6) <=26/27.
- E5 masses<=8 <=80/81, by state §32. At mass10 raw10 is forced with no carry; either root over two strict size2 factors (product starts at depth2 so value<=1/3+1/3=2/3), or two primitive ancestors plus three two-token children. The latter's carry-free product by state §34 is <=80/729, so combined <=566/729. Unit children would reduce the effective raw mass below10.
- E6 mass<=12 <=728/729, by state §33. At mass14 the raw14 shape comprises two primitive ancestors above size2 and two size1 child constants, with no carry and product minimum depth3, so value<=7/9. Raw16 is root with size3 odd and size2 odd, each strict (or else unit collapse reduces mass), cap76/81. Raw18 is two primitive ancestors above four two-token children; with mass14 at most2 carries, so depth2 digits of product are impossible (cost4 by §35), product<=1/9 and total<=7/9. Hence E6 mass14 cap76/81. At mass16 or18, raw16 has no carry and root product starts depth2, so <=2/3; raw18 permits at most one carry, so sharp star product cap from §35 gives **124658/177147=2/3+3^-3(1−3^-8)**.
- E7 masses<=26 can be bounded by1 (greedy cap is used where stronger). At mass>=28 the only possible raw counts are28,34. Root even parity means partition of six into odd children: (6),(4,2),(3,3),(2,2,2). Raw34 arises only from size6 odd raw33 star under root: two outer primitive reciprocals plus five size1 children. Product at most3 carries, minimum raw depth5, so no canonical product digit before depth4 (a depth3 token costs4). Thus cap2/3+1/27=19/27. Raw28 in the other partitions cannot carry and product starts at depth>=2, so root <=2/3. This proves cap19/27 for masses28,30,32,34. Smaller raw shapes are covered by the greedy bound.

Use odd canonical-mass menus of §§23–24. For E3/O2/O6, O6 mass>=23 cap11/27 or smaller gives product <1/3−3^-5 (even at other maximum caps), so O6<=21. For O5 masses>=15 cap65609/177147 forces product below the same lower bound in both E3/O3/O5 and E4/O2/O5. Hence O5 mass<=13 suffices here. This is exact relaxed pricing, not a sufficiency claim.

### 2. Complete low-depth census

The nine remaining maximal active allocations (even first):
```
G0 E3/O2/O6       G1 E3/O3/O5       G2 E3/O4/O4
G3 E4/O2/O5       G4 E4/O3/O4       G5 E5/O2/O4
G6 E5/O3/O3       G7 E6/O2/O3       G8 E7/O2/O2
```
Complement mass1 or3, nonzero unit digit, even numerator a=3^d−b. Use exact individual canonical mass and corresponding value cap menus, §20 exact product interval, and s3(a)<=product of canonical masses. The maximum raw relaxation gives d<=163 (E3/O4/O4); remaining actual high states have d<=154. At d3..51 exact factorization of all a<3^51 uses the certified finite thirteen-base primality threshold with verified product. Allocate whole prime powers to three nontrivial bins, even first, other numerators sorted; try both odd orientations, exact canonical masses and individual value caps, at-most-one depth excess, E2 and first/second bounded rows. Executed exact counts:
```
complements  allocations  cap/depth  E2  first  second
1324          253863          41     41    8      1
```
Sole low second state d13, (80,7,949), depths(4,2,7), first (27,3,222), second (0,0,27). R−6C=−501201 forces lattice by §75; exact third residual334854 has no bounded row, positive cross. Thus low depths entirely excluded.

### 3. Exact high-state families and their selection

There are5386 distinct high-depth complements d52..154 after menu product/mass screening. Section 25 proves c>=1/3−3^-d for every L3 branch, hence all selected small factors below have substantial lower bounds. Generate these complete necessary projected lists; all numerator/depth pairs are reduced, prescribed canonical masses exact, scalar cap enforced.

- **A (odd mass3)** has first third since c divided by any compatible pair cap exceeds7/27. Canonical depths(1,i,h), h<=150, value<=7/9.
- **B (O3 mass5)** is the two-child carry-free star as in §24: (3^{-j}+3^{-r}(1+3^{-g})(1+3^{-k})), j=1 or r=2 since value>7/27, depth<=132, cap17/27.
- **C (O4 mass5)** used only with other caps giving value>35/81. Its canonical first digit is nonzero and second is at depth1 or2 (otherwise value<=35/81). List depths(1,i,j,k,h), i<=2, h<=105; cap25/27.
- **D (O4 mass7 raw-seven)** uses the §24 no-carry family (3^{-j}+3^{-r}(1+3^{-g}+3^{-h})(1+3^{-k})), j1,2, r2,3 and reduced depth<=105, value>2/5, cap19/27.
- **E (mass9 O4)** and **S (mass7 O4 raw-nine)** used with O2=7/9 in G5. Both have sharp upper323/729 (no carry or one carry). The required value exceeds2/5; more precisely c/[(7/9)(80/81)]>0.43. By §34–35 the star outer primitive is at depth1 and product minimum depth3 (higher primitive depth or product minimum>=4 would give cap<2/5); thus enumerate (1/3+3^{-3}prod(1+3^{-g_i})) with sorted nonnegative three gaps, raw depth<=108. Reduce the numerator and check canonical mass9 for E, mass7 for S and their cap.
- **F2/F4 (even masses2/4)**. The compatible other cap products imply even value>34/81: a first-third and second token at depth1 or2 are necessary (when mass4, one third plus three terms of depth>=3 gives at most34/81). F2 has depths(1,h); F4 has(1,i,j,h), i<=2; depth<=123, cap2/3 and8/9 respectively.
- **F6 (E4 mass6)**. This active-four even root is the raw-six chain over an odd-three fork; no carries. It is S2+product of two two-token factors. Its lower value in G3 exceeds (1/3−3^-52)/[(7/9)(79/81)]>34/81 and in fact >106/243. If both S2 primitive depths>=2 and product minimum depth>=3, value<=1/3; if S2 has a ninth and product starts at depth2, a leading multiplicity2 would carry, so both gaps positive, product<=16/81 and total<=34/81. If both primitive depths>=3, cap<=2/27+8/27=10/27. Thus one S2 primitive at depth1. Write (1/3+3^{-k}+3^{-r}(1+3^{-g})(1+3^{-l})). If k>=5,r>=3 then cap<=1/3+1/243+8/81=106/243, impossible. Hence k<=4 or r=2, depth<=96. Enforce canonical mass6, cap26/27. This is a finite polynomial-size exact shape list instead of enumeration of arbitrary six-token words.
- **Z** is the single forced O2 7/9 at depth2.

All depth ceilings are safe from actual maximum compatible d's (G0 127,G1 111,G2 99,G3 100,G4 106,G5 109,G6 101,G7 136,G8 154), other odd depths>=2, and even depth at least half its canonical mass. In particular B<=132 suffices even in G7, whose largest-depth menus force the even companion mass>=16; A<=150 suffices in G8 with both nonpure odds and large even mass. Raw depth for one-carry star may exceed reduced depth by one, covered in108.

Selection rules for each menu:
```
G0  F2/F4 with A
G1  F2/F4 with A or B (according to O3 mass)
G2  F4 and smaller canonical-mass O4 (A,C,D)
G3  F4/F6 with A
G4  A/B with C/D (O4 mass5/7)
G5  A with C or D; if mass7 and E5 mass8 also Z with S;
    if O4 mass9 select Z with E
G6  A,B or B,B according to odd masses
G7  A,A or A,B
G8  A,A
```
In G2 any O4 mass7 selected with both odd masses7: if both were raw9/one-carry then cap (8/9)(323/729)^2<c, so at least one is the raw-seven D family. A mass9 companion is paired only with a smaller mass3/5. In G4 an O4 mass7 from raw9/one carry would give cap at most (26/27)(7/9)(323/729)<1/3−3^-52, so D suffices. In G5 O4 mass7 raw9/one carry or mass9 no carry forces the even factor to have mass8 (other even mass caps too small), and O2 >=c/[(80/81)(323/729)]>19/27, hence Z. This justifies the special E/S lists and covers the one-carry alternative rather than incorrectly assuming a raw-seven tree. G0–3 leave residual odd, G4–8 residual even. All list bounds are relaxations of actual constants, not inferred sufficiency.

Executed deduplicated list sizes:
```
A 11324; B 194086; C 385529; D 202742; E 2706;
F2 123; F4 15005; F6 362581; S 51; Z 1.
```

### 4. Direct exact high-state reconstruction

For each high complement and surviving menu choose the displayed pair; when same class sort by depth then numerator. Test first u|a and gcd(u,a/u)=1, divisibility v of the quotient, residual w=a/(uv)>1 with full coprimality, residual parity, depth ell=d−h−k>=1 and w<3^ell. Check its exact canonical mass/value against a compatible retained residual menu. All arithmetic BigInt; no high-depth factorization or probabilistic test. Counts by selected pair grouping (overlap of menu/complement visits allowed):
```
group, selected lists    complement visits   first divisors   second tests    full tuples   residual cap
G0 F4,A                      5356              2553            9198759           101              0
G0 F2,A                        13                 7              11221             0              0
G1 F4,A                        36                24              30638            12              0
G1 F2,B                         5                 3              36543             0              0
G1 F4,B                        60                77            2639959             9              0
G2 F4,C                        60                57            4797195            84              0
G2 F4,A                         4                 6               5916             6              0
G2 F4,D                        48                59            3024996            18              0
G3 F6,A                      2131               954            1857458             6              0
G3 F4,A                        36                24              30638            12              0
G4 B,C                         50                39            2383070            12              0
G4 B,D                         55                77            5336111             1              0
G4 A,D                         13                33             681285             2              0
G5 A,C                        595               523           25271935            53              0
G5 A,D                         55               125            7408230            10              0
G5 Z,S                         34                 5                145             0              0
G5 Z,E                         58                 9              13302             0              0
G6 B,B                         50                66            2353597             0              0
G6 A,B                         25                60             831982             2              0
G6 B,A                         25                32              48273             2              0
G7 A,A                         44                65             110645            14              0
G7 A,B                         85               204           11674549            10              0
G8 A,A                        170               247            1151091            42              0
```
Every residual cap fails, even with the selected list value lower/upper checks relaxed beyond their preliminary necessary bounds. Thus none reaches first coefficient rows. The quotient-based reconstruction achieves complete coverage without large-number factoring.

**Global frontier consequence.** All nine higher-even L3 allocations are excluded. With §25 and §§17–24 this proves complete **fourteen-zero triple exclusion**, in fact independently of positive-vertex rank for these scalar branches. At equality (14,6) only one-dimensional binary branches remain by saturated forest §§63–64. Global D>=20 still holds; D>=21 requires closing fourteen-zero binary cases. All prior proofs preserved.


## 27. Complete fourteen-zero long binary closure at positive rank six (31 December 2026)

**Exact structural algorithm / existing-idea audit at `c398cdb8044af01ad62c1a7b5aba0392c59c039a`.** Checked THEORY.md, both topical indexes, §§1–26 here, saturated forest §§63–64,71,79–83, canonical asymptotic §§17.13,18,20,26,29,148,159,165, and state/feasibility §§32–36. Section 7 closes L>=7 at thirteen zeros, §26 leaves binary at fourteen zeros. The strict extension combines the canonical-mass-conditioned caps from §§23–24,26, exact binary product interval §20, the projected constant-price recurrence (§71), the refined overlap criterion §8 and explicit smaller-side geometry (§80). Existing symmetric denominator theorems are referenced rather than claimed new. No fixed complexity endpoint.

### 1. Uniform exact scalar census at outer lengths L7..13

At total zero budget14, active budget m=14−L, parity: two odd numerators for even L, one odd and one even for odd L. Canonical odd pure value cap1/3 (mass1); at most one pure branch because two such constants fail first-sum. Odd nonpure active minimum2, even nonpure minimum1 or3 for more than the two-token state. Use all budget-compatible pairs (including dominated smaller budgets), exact canonical mass caps from §§23–24 and even refinements §26; for O6 masses25,27,29,31,33 the safe greedy depth-budget caps are respectively31/81,30/81,30/81,29/81,28/81 from the §24 calculation (no longer exclude mass>=25 in the binary case). For L>=14 no positive budget to obtain a first-sum feasible pair.

For each cap pair A,B with A+B>=1, the necessary product interval is [min(A(1−A),B(1−B)),AB] by §20. Canonical mass product bounds d<=floor((M+L−1)/2). Enumerate every b=3^d−a of allowed canonical mass<=L, parity L, units nonzero. Screen some exact mass menu's product interval and digit bound; factor a into verified prime powers, allocate wholly to one of two bins (allow numerator1), sort u<=v, and consider each positive depth assignment in which excess over minimal strict-subunit depths goes to at most one factor (otherwise both <=1/3, contradicting sum>=1). For numerator1 the minimum depth is1. Apply exact canonical masses/value caps, first-sum, first and second bounded coefficient rows. All a<3^36; prime threshold far above this. Counts:
```
L   Dmax  complements   allocations  cap/depth  first-sum    first   second
7    36    190223        1332373        60750     45631       36340    10700
8    17     55445         154997        11529      5879        4669      908
9    13     12600          49571         2955      1688        1387      677
10    9      2255           4134          225        99          65       46
11    8       432           1226           97        56          48       28
12    7         6              7            6         5           5        5
13    7         1              1            1         1           1        1
```
To replay efficiently use interval-pruned descending ternary digit recursion as §20. Every factor product and divisor checked.

### 2. Exact canonical and overlap screens

For each second row use previously complete classes min depth1/max<=15 (§17.26), min depth2/max<=6 (§§17.13–16,29), equal depths (common leading contribution forces sum of constants=1, directly replaceable), symmetric (3,4;u+v=81) (§17.20). For the remainder test the unique bounded row L(R−6xy). If empty, lattice-only by §17.18; the exact recurrence at ns either produces a positive-cross contradiction or a renewal gap. Counts:
```
L    prior depth  equal depth  symmetric  lattice fail  gap  nonlattice
7       3729           29          12        6653        1       276
8        711            2           0         161        0        34
9        629           12           1          34        0         1
10        43            0           0           3        0         0
11        27            0           0           1        0         0
12         5            0           0           0        0         0
13         1            0           0           0        0         0
```
No truncations or unclassified lattice states. The L7 renewal row (h,k;u,v)=(3,6;8,577), initial rows(9,171),(0,243),(0,0), has cross zero at 4s. Any subsequent first occupied t>=4s would have first row and force the impossible L(R−6xy) at s+t, as §79. Thus first factor binomial. Every canonical replacement is valid at z14>=r7 by §64.

At L7 apply §8's sharper first-nonmultiple test: write (x,y),(X,Y) for first/second rows, (a,b)=L(R−6xy); set C=xb+ya+xY+yX. The necessary residual is R−3(C+mxy), m>=0 with C+mxy<=R/3. If all bounded rows empty, lattice-only then test its exact positive-cross recurrence. This eliminates214 of276 nonlattice states (all fail), leaving62. No gap or truncation.

Use exact constant-price projection A/F of §71 on the 62 L7 and35 L8–9 remaining pair states. A(z,u,h) tries primitive depth1..h+floor((1+2^(z−1)−s3(u))/2), subtracts and reduces positive residual, then F(z−1,residual). F multiplies smaller active budget states across every divisor of reduced numerator and every depth partition, or a single rooted factor with reciprocal scale. Unit/pure exit price0. Test mu(u,h)+mu(v,k)<=14−L. All divisor products checked, finite prime tests guarded; **no guard or timeout counted as rejection**. L7 53 reject,9 retain (19691 rooted,19440 forest,16369 divisor-cache states). L8–9 30 reject,5 retain (1839 rooted,1658 forest,1329 divisor-list states).

All five L8–9 retained profiles close by the same §8 overlap test; table includes signed room R/3−C, step xy, and forced lattice failure:
```
L   h,k  u,v      C    room  step  failure n,residual
8   3,5  13,217   432   297   162    4,111
8   3,5  13,191   432   297   324    3,1107
8   3,5   1,241   432   297   162    3,1431
8   3,5   1,239   432   297   324    3,1107
9   3,5  20,163   432   297   324    3,1107
```
No bounded row for m=0,1 when step162 or m=0 when step324. Positive endpoint contributions guarantee each recorded lattice failure. Thus L>=8 completely gone.

### 3. Final nine L7 profiles and rank-six geometry

Six retained profiles have depths4,5 and numerator sum243: (80,163),(55,188),(53,190),(29,214),(28,215),(19,224). The **complete** universal symmetric theorem §17.148 excludes all such numerators independently of degree or cost; no new assumption made.

Remaining profiles:
```
h,k   u,v       first row     second row    overlap row     price    lattice failure
3,5   2,241       9,9          8,8           7,7            1,6        4,888
4,6   28,673     27,54        21,42         15,30           1,6        3,12879
5,6   121,650    78,69        58,43         38,17           3,4        3,36981
```
All have positive-cross lattice failure; hence any realization has first nonmultiple t>s, first-state entries at t, and the indicated overlap-state entries at s+t. The four distinct positive positions s,2s,t,s+t are mandatory for BOTH factors, and the overlap coefficients are nonunit, forcing at least five positive occupied slots. At r=7 each side has at least three vertices (two vertices cannot supply five slots), so partition3+4. The smaller-vertex three-node side must be antichain or two-chain plus isolated singleton. By the exact raw LSM argument in §80, both of these satisfy C0*C_(s+t)>=C_s*C_t: for the antichain both s,t are singleton root atoms (sum over disjoint root pairs); for the chain+singleton the five distinct slots imply roots s,t and the remaining chain slot2s. The latter side has degree <=2s+t (or <=3s when the other root is lattice; §80 covers both possibilities). The signed tests u_i*(overlap_i)−3*(first_i)^2 are:
```
2,241       -229,1444
28,673      -1767,11442
121,650     -13654,-3233
```
Thus the last profile fails in either orientation. This repeats the same LSM exclusion recorded for that profile in §80, so no new claim for it.

In the first two, the larger-depth factor B must be the three-vertex child. The shorter A has degree>(s+t) by its nonunit overlap coefficient. Newton homothety gives degA/degB=3/5 or2/3. If B is a two-chain plus singleton, its degree <=max(3s,2s+t); since t>s, multiplying either by these ratios gives <s+t (for 3s the larger ratio2/3 gives2s<s+t). Impossible. Thus B has antichain-three positive roots, two weights s,t; the mandatory 2s slot requires the third root weight s or2s. If it equals s then degB=2s+t yields the same contradiction. Therefore B weights s,t,2s, degree3s+t and common generated monoid generated by s,t (by §17.165).

For ratio3/5, degA=(3/5)(3s+t)>s+t implies t<2s and degA<3s. The only monoid point strictly between s+t and3s is 2t (if present below3s), so degA=2t and t=9s/7. At 2t the product receives B0*A_(2t)+B_t*A_t. Here B0=241/243, A_t=1, B_t=9/81, A_(2t)=1; their sum >1. Contradiction. This extends the same geometric proof of §80 to its new constant pair.

For ratio2/3, degA=2s+(2/3)t>s+t gives s<t<3s. This endpoint belongs to monoid <s,t>. Write degA/s=m+n(t/s), integers m,n>=0. Since degA/t<8/3, n=0,1,2. Let lambda=t/s. Then lambda=(2−m)/(n−2/3). For n=0 the only lambda in (1,3) is3/2 (m3); n1 has no value in that interval; n2 only lambda3/2 (m0). Thus t=3s/2 and degA=3s=2t. Then B0=673/729, B_t=54/243=2/9, A_t=1 and A_(2t)=1; the two contributions at2t sum835/729>1. Contradiction.

**Frontier.** Every fourteen-zero binary L>=7 is impossible or weak-budget replaceable at local positive rank six. By §26 all triples are excluded. Thus at rank20 only binary lengths L=2,3,4,5,6 remain. Global D>=20 unchanged. All scalar/geometry arguments are generic, not fixed-target solving.


## 28. Fourteen-zero L6 closure: pure high-mass price and missing-gap support reconstruction (31 December 2026)

**Exact-state continuation / existing-idea audit at `c36ce5d68b17f179de6432a8b289a67916f9b7c2`.** Checked THEORY.md, both topical indexes, §§1–27 here, saturated forest §§63–64,71,79–83, canonical asymptotic §§17.13,18,26,29,159,165, and state/feasibility §§32–36. Section 8 closes L6 at thirteen zeros, not fourteen; §27 closes L>=7 at fourteen. Strict extension uses a new odd-eight high-value canonical-mass envelope, direct sparse divisibility for active high-depth states, a smaller exact price cap, and the missing-overlap three-node geometry of §81 combined with the exact group-algebra inversion of §17.165. No fixed-target solving.

### 1. Odd-eight high-value mass cap (pure L6)

For a strict subunit odd constant C at <=8 active zeros, take the root primitive (at most1/3) plus product of a forest with at most seven active zero vertices. For each unordered partition of that budget into child sizes, assign canonical mass/value cap pairs from §§23–24,26 (size1 only even two-token cap2/3). For any unit child of size>=2, permit the relaxed state (mass1,value1), collapsing it only for the scalar price; allowing this when actual unit topology does not exist is safe. Pure reciprocal child exits are dominated by this same mass1 state. If child budget7 consists of one root, it must be even, so only E7 menus are required. At every strict odd parent the product must have even numerator; canonical mass parity is numerator parity, so require at least one even child. If child mass products are M and cap products V, parent mass<=1+M and value<=min(1,1/3+V). These follow from exact submultiplicativity and remain valid with carries.

Enumerate the finite child-size partitions as above. The maximum parent mass for C>=2/3 or C>=8/9 is as follows (0 infeasible):
```
partition of 7         C>=2/3  C>=8/9
7                         35      35
1+1+1+1+1+1+1              0       0
1+1+1+1+1+2                0       0
1+1+1+1+3                  0       0
1+1+1+2+2                  0       0
1+1+1+4                    0       0
1+1+2+3                   17       0
1+1+5                     45       0
1+2+2+2                   19       3
1+2+4                     43      13
1+3+3                     41       9
1+6                       43      39
2+2+3                     37      13
2+5                       31      31
3+4                       37      31
```
For partitions of <=6 the respective maxima are25 and23. Thus **C>=2/3 implies canonical mass<=45; C>=8/9 implies mass<=39**. The same enumeration maximizing V+1/3 among child products with M+1>=m gives loose odd-eight value cap1 for m<=35, 717/729 for m=37,39, 597/729 for m=41,43, 519/729 for m45. All odd masses in these ranges covered. This is an exact finite relaxation of both budgets, not a sufficiency claim for O8 constants.

At L6 pure alpha>c>=1/27 (greedy complement mass6), so alpha=1/3 or1/9. First sum forces other C>=2/3 or8/9 respectively. Hence d<=25 or22 by mass clipping. Enumerate every b=3^d−a with nonzero units and canonical mass2,4,6. Other numerator a odd, depth l=d−h, pure h=1 or2. Require 1−3^-h<=a/3^l<1, mass and value envelope above. Exact first/second bounded rows as §1:
```
pure h   cap/depth   first  second
1           6680      6680    232
2            138       138     16
```
Canonical and lattice screens as §27 remove 94 known classes and140 positive-cross lattice contradictions. Remaining14 h2 rows all have positive endpoints at3s but the general arbitrary-support third-row residual test is empty: cross C=xY+yX+mxy for m>=0 and C<=R/3 (every additional contributing pair in (s,2s) has first state). These are the exact other numerators
```
2105,6317,18953,56861,170585,511757,1535273,4605821,
13817465,41452397,124357193,373071581,1119214745,3357644237
```
at k7..20, v=3^k−3^(k−3)−1. First x=3, second X=2; y=(3^(k+1)−3v), Y=3^(k+1)−3(3y)−2v (equivalently solve unique rows R−3xy), all exact. Test every m within residual budget, zero passing across all fourteen. This excludes pure branch modes without using any attempted minimum-price factoring beyond its certified range.

### 2. Active L6 exact census, including large depth

Remaining active budget8, both odd nonpure. Maximal allocations O2/O6,O3/O5,O4/O4. Use exact canonical-mass/value caps §§23–24 and §27 (O6 includes mass25..33), product interval §20 and digit identity. Dmax52. For all d<=30 enumerate complement b mass2,4,6 and valid joint menu; factor exactly, allocate whole prime powers to two nonunit coprime odd bins, sort numerators, use at-most-one excess depth, individual exact masses/value, and both rows. Counts:
```
d<=30  complement   bins      cap/depth   first-sum    first   second
        272544       1019448     19784       17626       5612    2038
```
At d31 explicitly replay the full same exact certified factorization census (this protects the no-first-third O2 possibilities at companion mass19): 45007 complements,226942 bins,440 cap/depth,361 first-sum,74 first,19 second.

For high d>=32 we have s3(a)>=2d−5>=59. The following factorization-free selected families exactly cover all compatible allocations:
- O2/O6: O6 canonical mass>=21, whose cap<=59/81. O2 >=22/81>7/27 by first-sum, so requires at least one first-third and three canonical tokens; list u=3^(h−1)+3^(h−i)+1,1<=i<=h,2<=h<=50, mass3 cap7/9. List1274 states. At mass>=23 the first-sum lower bound is even stronger, enforced directly.
- O3/O5: only O3 mass5 and O5 mass13 can carry enough mass (O3 mass3 times max17<59, O5 mass15/17 with O3 mass5 fails first-sum by §23; mass11*5=55). O3 >=5/9, carry-free two-token-pair star, root1/3 and product minimum depth2 (if root lower or product starts depth3 the value is too small). Both pair gaps positive would cap product16/81<2/9, so one gap zero. Hence selected numerator u=5*3^(h−2)+2 at h>=3, canonical mass5, cap17/27. List49 including harmless depth extras, h<=50.
- O4/O4: only canonical masses7 and9 (both9 fail first-sum). The mass7 factor must have raw7, because raw9 one-carry cap323/729 paired with mass9 fails sum. Necessary value>=406/729>1/2, so carry-free shape (1/3+3^{-2}(1+3^{-g}+3^{-t})(1+3^{-k})) as §25. Reduced depth<=32, mass7, cap19/27, value>406/729 (equality has even numerator, impossible). List310 states.

For every retained high complement test each selected u divides a, remaining v=a/u at exact remaining depth k=d−h, coprime and strict, compatible exact mass/value, sum>=1, first/second rows. Run included d31 high direct as a relaxed additional check; because its O2 list alone need not cover all depth31 states, **replace its second-row list by the complete factorized d31 list above**. Direct exact visit counts d31..52:
```
group         complements  divisor tests   strict quotient   residual cap  first-sum first second
O2/O6          101469        38042353          37280            1110           941    182    53
O3/O5             160            4650             13               0             0      0     0
O4/O4            3822         1119708            274               0             0      0     0
```
The strict-quotient counter includes exactly divisible coprime nonunit strict subunit pairs, before residual mass/value checking. The actual second-row list has53 high occurrences. No high factoring was used. Merged second-row list size2091 after replacing d31 with full exact census, including low and high.

### 3. Exact screens and two remaining active rows

For merged active rows apply §27's canonical screens: 17 prior depth,11 equal depth,1681 empty-alternate lattice failures; no symmetric, gap or truncated rows. Of382 initially nonlattice rows, §8's refined first-nonmultiple overlap forces lattice failure in296. Among remaining86, the general 3s residual test above excludes63, leaving23. For each run exact projected price recurrence §71, computing the first factor's minimum price before restricting the other to the remaining active budget. All checked computations completed (rooted3891, forest3767, divisor-list3145 states), no uncertified assertion. This cap restriction prevents unnecessary large-price searches. Twenty-one reject; two remain:
```
h,k u,v       first     second    s+t      lattice 3s     next failure
2,9 7,13631   2,4541    1,2596    0,651     1,2317        4,23736
2,10 7,50497  2,10879   1,8768    0,6657    1,5915        4,82716
```
Both scalar prices (2,6). In each the only other possible 3s row after a positive intermediate cross is (0,372) or (0,3804) respectively, obtained with m=1; all larger m give no bounded row.

### 4. Missing-gap geometry and finite group-algebra inverse

For either pair lattice failure forces a first nonmultiple t>s. A (depth2) has A_s=A_t=2/3, A_(2s)=1/3, A_(s+t)=0; its monic leading coefficient is separate, so at least four positive occupied positions, hence >=3 positive vertices. B has five mandatory positive positions from first, second, t, fractional overlap and monic leading, also >=3. At r=7 only 3+4 possible.

If B has three vertices it must be antichain or chain plus isolated root (§80), with degree<=3s+t. Its root weights in antichain include s,t and another s or2s because 2s is occupied. Chain-plus-isolated bound of §80 also gives <=3s+t. Then Newton ratio2/k, k9 or10, implies degA<max(2s,t): if t<2s use degB<5s and 2/k<=2/9, else t>=2s gives degB<=5t/2 and degA<=5t/9. Contradiction. Thus A is the three-vertex factor.

Missing overlap geometry as §81: A cannot be antichain because s,t are two atoms and raw union would create s+t; chain-three has at most3 positive slots, fork-three has four and would force the two intermediate slots2s,t, top s+t. Therefore A is chain plus isolated root, the atom fibers s,t within the same chain component (otherwise union gives s+t), chain root s and full chain label t. Isolated weight r>s distinct from t; occupied2s forces r=2s, since r=s forbidden and neither s+r nor t+r can equal2s. Hence A support exactly
```
0,s,t,2s,3s,t+2s
```
and common monoid generated by s,t. The 3s slot exists via union of the two roots. Only m0 in the 3s row test has a nonzero A entry, so A_(3s)=1/3 and no actual additional cross at3s. At4s, known endpoint cross fails, hence a nonlattice cross is necessary. The A position t+2s cannot contribute (adding >=s exceeds4s), so B_(4s−t)>0, nonlattice and >=t. Thus t<=2s, t not multiple, and 4s−t=i*s+j*t with i>=0,j>=1. Solving 4=i+(j+1)t/s with 1<t/s<2 gives only t/s=3/2 or4/3.

Normalize integer scale (s,t)=(2,3) or (3,4). Scaled A polynomial F=9A has coefficients constant7, at s,t each6, at2s,3s each3, at t+2s monic9. The B degree is (k/2)(t+2s). For (k9,s2,t3), degree31.5 is not integral in the common monoid, contradiction. For each other choice use §17.165: scaled G=3^k B satisfies F G≡7v mod 3^(k+1) since actual H occupied positive coefficients all one. F constant7 is invertible, so at each integer refined exponent i,
```
G_i = (-7^(-1) sum_(j>0) F_j G_(i−j)) mod 3^(k+1)
```
with G0=v, least nonnegative residue and G_i<=3^k required. Exact failures:
```
k  s,t  required deg B   first invalid index i    forced G_i   cap
9  3,4       45                   8                 30501     19683
10 2,3       35                   6                116304     59049
10 3,4       50                   8                 98559     59049
```
The proof reconstructs from forced finite support and coefficients; no assumed larger B skeleton or truncated rejection. All active profiles thus excluded.

**Frontier.** Entire fourteen-zero L6 binary mode now gone at positive rank six, including pure and nonpure. Only binary L2,3,4,5 remain. Global necessary D>=20 still unchanged. The finite canonical-mass child-partition bound for odd-eight high constants and the missing-gap inverse replay are independently reusable.


## 29. Complete fourteen-zero L5 binary closure by real mass-price envelopes and finite three-side inverses (1 January 2027 UTC)

**Swarm / bounds synthesis and existing-idea audit at `fd45f686274c5e874875af74a6a5c0dab7f1b51e`.** Inspected all 761 accessible records, 20 project threads, 19 ordinary, zero supported sends. Checked THEORY.md, both topical indexes, §§1–28 here, saturated forest §§63–64,71,79–83, and state/feasibility §§32–36. Section 9 closes thirteen-zero L5 only; the following strict extension derives canonical odd-eight/even-nine envelopes by finite child-partition and carry-price convolution, closes pure and even-one scalar families, and excludes higher-even residuals through finite degree/monoid and exact three-side inverse reconstruction. No fixed target solving.

### 1. Canonical-mass convolution for higher active counts

For each child size i<=7 take its exact canonical mass/value upper menu from §§23–24,26, and for O7 use §9's joint raw/value menu interpreted at canonical masses<=raw cap, also intersecting each with the ordinary greedy digit cap. For any unit scalar in a child size>=2 include state (mass1,value1); this collapse is purely a scalar relaxation. For a root of budget z, enumerate every unordered child partition of at most z−1, and each tuple of child mass/cap states. Let T=1+product(child masses), V=product(child value caps), and e=number of children not collapsed to a unit. Actual parent canonical mass m<=T with same parity as T, and its product terms have raw minimum depth>=e. Carries in those terms are at most C=(T−m)/2. For e>=2 use state §35's depth price: greedily choose early digits d_j<=2 for j<e under costs (3^(e−j)−1)/2, and bound the entire later tail by3^(1−e); add outer primitive<=1/3. Intersect this bound with min(1,1/3+V) and take the maximum across all child partitions and cap choices. For e<=1 the trivial cap1 suffices. Completeness is from canonical expansion plus minimum-depth carry budget; the algorithm is an upper envelope, not an assertion all maxima realized. It does not enumerate actual huge numerator values or need their factorization.

Executed this for odd8, even8, even9, using the computed odd8/even8 envelopes as inputs to even9. Exact parent parity required. Here is the complete compressed table for the two used envelopes (entries are inclusive upper mass of a constant-value-cap run, odd or even as appropriate):
```
O8:
35,1; 37,717/729; 41,597/729; 43,2/3; 47,147/243;
51,429/729; 59,423/729; 63,417/729; 67,411/729;
69,12/27; 71,11/27; 73,31/81; 77,90/243;79,89/243;
81,88/243;85,261/729;87,259/729;91,258/729;93,257/729;
95,256/729;99,255/729;101,254/729;103,253/729;
109,252/729;111,251/729;113,250/729;117,249/729;
119,248/729;121,247/729;125,246/729;127,245/729;129,244/729
E9:
56,1;60,1998/2187;64,1980/2187;68,1962/2187;
70,63/81;72,60/81;74,174/243;78,513/729;80,510/729;
82,507/729;86,1512/2187;88,1506/2187;92,1503/2187;
94,1500/2187;96,1497/2187;100,1494/2187;102,1491/2187;
104,1488/2187;110,1485/2187;112,1482/2187;114,1479/2187;
118,1476/2187;120,1473/2187;122,1470/2187;
126,1467/2187;128,1464/2187;130,1461/2187
```
The smaller even8 intermediate menu was (38,1),(42,654/729),(50,210/243),(66,1650/2187); it is not actually needed for E9's even-parent child parity but is available. Odd8 root cap raw129; even9 cap130. In particular E9 value>=8/9 requires canonical mass<=68.

### 2. Pure L5 direct family

Active budget9. Pure alpha exceeds c>=2/27, so h=1 or2. If h1, then by §71's pure first/second row beta∈[2/3,7/9], hence b/(3^d)∈[20/27,7/9]. Canonical complement mass odd<=5 forces two first-thirds. At d>=5 no mass3 state fits this range; with mass5 the remaining three tokens must be two depth3 reciprocals and one deepest3^-d (a ninth would exceed upper complement bound; fewer than two depth3 gives b<20/27). Therefore
```
a=7*3^(d−3)−1, h=1, l=d−1.
```
If h2, strict beta<1 gives b/3^d>8/9, forcing two thirds, two ninths and a deepest token; a=3^(d−2)−1, l=d−2. Beta>=8/9, so use E9 mass<=68. Hence d<=67 for h1 and d<=36 for h2 by complement mass identity. For d<=4 enumerate canonical b directly. Apply exact E9 cap, first-sum, first and second rows:
```
h    cap/sum  first  second
1       38      38     35
2       27      27      2
```
Sixteen prior denominator rows and21 positive-cross lattice failures close all37. No gap/truncated states.

### 3. Even canonical mass2 direct census

Any even numerator with canonical mass2 is priced by a two-token root; alpha=(3^(h−j)+1)/3^h, j<=2 because alpha>c>=2/27. Even if supplied actual active topology is larger, use O8 envelope for its companion, a safe superset. At canonical raw product<=258, d<=131. Enumerate complements b of odd mass1,3,5, units nonzero, with exact canonical-mass product/first-sum product cap §20. For each compatible menu, try h1..d−2 and j<=min(2,h), require alpha>=1−cap, direct u|a and v=a/u odd, strict, gcd=1; test exact residual canonical mass/value, sum and two rows. No factoring:
```
complements  divisor tests  strict quotient  cap/depth  first  second
139672        5640128          94579           31203    27838   4884
```
Canonical screens 122 prior,2 equal,1 symmetric,4672 lattice failures,87 initially nonlattice. Refined overlap closes71 more by lattice contradiction. General arbitrary-support third row test excludes7 of remaining16. Nine final states:
```
h,k  u,v                first             second             s+t       lattice fail n,residual
6,10 244,58805         243,243            240,240            237,237      4,10668159
7,12 730,530711        729,729            726,726            723,723      5,52415397
8,14 2188,4780781      2187,2187          2184,2184          2181,2181    6,5117501322
5,17 82,127539359      81,1581282         75,6227436         69,10873590  4,8604548973
6,19 244,1157498099    243,4743846        225,75959838        207,147175830 3,223852718529
9,16 6562,43040159     6561,6561          6558,6558          6555,6555    5,255193539093
6,21 244,10417247675   243,42928866       237,170831910       231,298734954 3,2386806942213
10,18 19684,387400805  19683,19683        19680,19680        19677,19677   6,4649517072513
7,23 730,94014215567   729,128786598      711,2061114804      693,3993443010 3,63848017475001
```
All mandatory s,2s,t,s+t positive and overlap subunit, so partition3+4. Small A has LSM negative: A_s=A_t=1, A0<1 and A_(s+t)<1, hence cannot be three-node antichain or chain+isolate by §80. Thus B is three vertices, degB<=3s+t (first nonmultiple t>s). For the four nonsymmetric pairs ratio h/k<1/2 contradicts degA>s+t. The other five have k=2h−2,h6..10,u+v=3^k, rho=h/k<=3/5. Chain plus isolated leaf or antichain with repeat s gives degB<=2s+t, too short. Remaining antichain with roots s,t,2s gives degA=rho(3s+t)>s+t, hence t<2s and degA<3s. Monoid generated by s,t, only possible endpoint above s+t and below3s is2t. Then at2t product receives beta*A_lead+B_t*A_t = (3^k−u)/3^k +3^h/3^k >1 since u=3^(h−1)+1<3^h. Contradiction. This fully closes canonical even mass2 without any price-factorization guard.

### 4. Higher-even active census

After removing canonical even mass2, feasible active allocations E3/O6,E4/O5,E5/O4,E6/O3,E7/O2. Use canonical mass cap menus §§23–24,26,27; exact product interval and complement mass. Low d<=52 factor a even with odd part<=3^52/2<certified 13-base threshold. Allocate even first and odd second, both nonunit; skip even mass2. Exact depth and cap/first/second rows:
```
complements  bins  cap/depth  sum  first  second
198104       1994751 22016    20865 7498   2845
```
High d53..68 only E3/O6, E4/O5, E7/O2. E3 mass4 and O6 mass>=27 (cap<=30/81) forces even E3 at least 17/27, i.e. two thirds for its four canonical tokens. Enumerate (u=2*3^{h-1}+3^{h-i}+1), i>=2,h<=66. E4/O5 high state requires mass6 even4, mass17 odd5, hence even value >3/5. Use exact carry-free even4 shape F6 from §26 ((1/3+3^{-k}+3^{-r}(1+3^{-g})(1+3^{-l})), k<=4 or r2), depth<=51. E7/O2 requires even mass34 (cap19/27), O2>=8/27>7/27 forces first third, canonical depths(1,i,h), h<=51. Direct sparse pair reconstruction, last factor caps:
```
group     complements  divisor tests  strict quotient  residual cap  sum   first second
E3/O6       2744          4641458         644             43          35    11     4
E4/O5       1377         15664752         447             18          16     6     2
E7/O2       1529          2025925        1172            158         141    34     7
```
Lists2145,11376,1325 states. All exact BigInt direct division, no high prime dependence.

For combined 2858 second rows canonical screens: prior22, equal29, symmetric3, lattice2154, initially nonlattice650. Refined overlap forces502 more lattice failures, arbitrary third-row residual excludes100, leaving48. Apply §71 exact projected price with **smaller canonical mass factor tested first**, second restricted to remaining budget9−first price. All exact, no guard; memo rooted24154, forest23938, divisor-list20538. 33 reject,15 retain.

### 5. Remaining geometries

Normalize smaller depth first; the 15 profiles:
```
h,k   u,v                         first      second      overlap
4,5   80,163                       27,27      18,18       9,9
4,5   79,164                       27,27      18,18       9,9
5,6   242,487                      81,81      54,54      27,27
3,8   26,5131                       9,495      6,573      3,651
5,6   241,488                      81,81      54,54      27,27
4,7   55,2132                      27,27      26,26      25,25
4,7   55,1988                      18,423      9,333      0,243
3,8   14,5623                       9,603      6,645      3,687
6,7   728,1459                    243,243    162,162     81,81
4,10  80,46009                     27,4401    18,5121     9,5841
5,9   163,19520                    81,81      80,80      79,79
7,8   2186,4375                   729,729    486,486    243,243
8,9   6560,13123                 2187,2187  1458,1458   729,729
3,14  26,3740527                    5,936311   4,539998   3,143685
3,32  26,641430065371735            1,616759678242109 2,520924712853722 3,425089747465335
```
All lattice recurrences have positive-cross failure (indices 3..9; no gap). The two symmetric (4,5) pairs are already impossible by §17.148. All four pairs with depths h,h+1 (h5,6,7,8, numerators as above) have LSM test u*overlap−3*first² negative on BOTH factors with all mandatory rows positive/subunit where required; thus §80 excludes either placement of the three-node factor (also covers the nonsymmetric shorter241 at depth5). For (26,5131),(14,5623),(80,46009) the A-side LSM sign is negative, so B must size3; ratio <=2/5 implies degA<s+t given degB<=3s+t. For (55,2132),(163,19520), ratio4/7 or5/9, same LSM signs; only three-root B with third weight2s can meet degA>s+t, forcing s<t<2s and degA<3s. Then degA=2t. Here A_t=1, and beta+B_t>1 (rows 2132/2187+27/729 and19520/19683+81/6561 respectively), contradiction. Every step uses exact mandatory row values.

For missing-gap (55,1988), B-side LSM is negative, B has five positive slots, so A size3. As §81 it must be chain plus isolated root, chain labels s,t, isolate2s, degreeA=t+2s, monoid <s,t>. Lattice failure at4s implies some nonlattice cross at <=4s. Thus t/s=(n-i)/j>1 nonintegral with n<=4,j>=2,i>=0 integers; only3/2 or4/3. (At higher j or smaller numerator no >1 noninteger.) Normalize s,t=(2,3) or(3,4); degA=7 or10. Newton ratio k/h=7/4 gives noninteger degB in both cases, contradiction.

For the last two profiles (26,3740527),(26,641430065371735), B-side LSM is negative, so A size3. First, second, t and s+t are distinct positive nonunit slots here; A antichain or chain+isolate, hence supports exactly
```
{0,s,t,2s,s+t,2s+t}, or
{0,s,t,2s,3s,s+t,2s+t,3s+t}.
```
This follows from the same §80 three-node geometry: chain+isolate or repeated root s gives the first, antichain weights s,t,2s the second. Monoid generated by s,t. Lattice failure at n5 or3 requires a nonlattice cross at some integer <=n (otherwise the lattice recurrence up to n is forced). Both cross positions must be nonlattice, so t/s=(n'−i)/j>1 nonintegral, 2<=j<=n'<=n, i>=0. Thus at n5 possible ratios are3/2,4/3,5/2,5/3,5/4; at n3 only3/2. For each reduced integer s,t and each listed support shape test required B degree k/h times A degree, integer in refined lattice. Fix scaled F=3^h A, constant u, s,t coefficients3*firstA, 2s coefficient3*secondA, s+t coefficient3*overlapA, lead3^h. In the second shape only two entries (3s,2s+t) are unknown; enumerate all positive grid values3,6,...,3^h (here h3, so81 choices). Use exact inverse §17.165 mod3^(k+1):
```
G0=v, G_i=−u^(-1) sum_(j>0) F_j G_(i−j) mod3^(k+1)
```
least nonnegative, reject >3^k or nonmultiple3, absent monic at required degree, or nonunit exact product. Results:
```
u,v                  support/ratio systems   integer degrees   coefficient tests    failed
26,3740527                     10                    2                82                82
26,641430065371735              2                    1                81                81
```
All rejected by exact inverse bounds or degree/product checks. E.g. ratio3/2, second shape, unknown scaled entries3,3, first profile forces G6=11169489>3^14; second forces G6=5091868151508423>3^32. This is finite symbolic support completion, not a complexity check at those numeric arguments.

**Frontier.** All fourteen-zero L5 modes now closed at positive rank six. Combined with §28 and complete triple exclusion §26, the only remaining rank20 equality branches are binary outer lengths **2,3,4**. Global necessary D>=20 unchanged. The canonical-mass convolution envelope and finite three-side inverse test are reusable independently of this frontier.


## 30. Factorization-free four-length odd-two/odd-eight closure (1 January 2027 UTC)

**Bounds synthesis / overlap audit at `f8e1bc0d5f28b8405bb4eee476e06bef61c04af3`.** Read THEORY.md, both topical indexes, §§1–29 here and saturated forest §§71,80–81. The pure L4 restriction and twelve/thirteen-zero L4 scalar screens are prior; §29 supplies the canonical O8 cap convolution. The strict extension here excludes the entire allocation O2/O8 at fourteen zeros, positive collision rank six, outer length four, without factoring any potentially large complement or using a guarded primality test. No fixed exponent checks.

Let the two strict subunit reduced constants be alpha=u/3^h and beta=v/3^k, h+k=d, gcd(u,v)=1. O2 has canonical mass exactly3 and value at most7/9; O8 has mass m<=129 and §29's cap B(m). The complement b=3^d-uv has even canonical mass 2 or4, units nonzero, so s3(uv)=2d+1-s3(b)<=3m. Hence d<=195 and m>=ceil((2d-3)/3), rounded up to odd. Also b/3^d>=2/9 and alpha>2/9-3^-d, by maximal possible four-token complement (2/3+1/9+3^-d). Each nonunit odd factor has depth>=2.

The following disjoint depth intervals give **complete sparse digit lists**, not heuristic samples:
* d<=59: b of mass2 must be (1,d); mass4 has depths (i,j,l,d), sorted, i=1 or i=j=2. Indeed without a first-third, one ninth plus three lower tokens has value <=1/9+2/27+1/81<2/9. For alpha, mass3 and the lower bound force depths (1,t,h) or (2,2,h), since one ninth plus two lower tokens is at most5/27. Discard any carry-reduced state not of the indicated canonical mass.
* 60<=d<=72: m>=39, B<=597/729. Thus alpha>7/27 and has first-third, while b>=1-(7/9)(597/729)>1/3, so b must have mass4 and first-third (without it the greedy cap is 8/27). Enumerate (1,i,j,d), i<=j, with canonical mass4; alpha depths(1,t,h).
* 73<=d<=105: m>=49, B<=429/729. First-sum gives alpha>=1-B>11/27, forcing depths(1,t,h), t=1 or2 (if t>=3, maximum1/3+2/27=11/27). The complement b>=1-(7/9)B>1/2, so after first-third its second token must be first-third or ninth; canonical mass4, depths(1,i,j,d), i=1,2, j>=2. Keeping a superset with all such j is safe.
* 106<=d<=195: m>=71, B<=11/27, hence alpha>=16/27>5/9 and necessarily has two thirds, depths(1,1,h). Also b>=1-(7/9)B>2/3, so b has mass4 and two thirds, depths(1,1,j,d), j>=2.

All lists use 2<=h<=d-2 and exact integers. For each b generate a=3^d-b, each u from its allowed depth list, require u|a, v=a/u>1, v<3^k, gcd(u,v)=1 and exact odd O8 canonical mass cap. Check alpha+beta>=1, then the unique first and second coefficient rows L(R), L(R-3xy), where R=3^(d-1) and L(t)=(x,y) solves vx+uy=t with 0<=x<=3^(h-1),0<=y<=3^(k-1). First row strictly positive. At least one modulus exceeds its bound by first-sum, so modular inverse finds all rows without branching. Exact factorization-free integer replay:
```
depths     complement visits   divisor tests   strict quotients   residual cap   sum    first   second
3..52            26025           20674766          5900              2523        2509    974     361
53..59           11557           17864042          2516                80          79     24       7
60..72           28808           60874632          6229               148         145     39      11
73..105           5808            1010944          2245                 8           8      2       1
106..195         13455            2045355          2604                 5           5      1       0
```
Some high visits include extra carried states; the lists include all canonical candidates and any extra states are tested rather than used to reject. Each range's cap/depth checks are exact BigInt div/mod, no factorization. All 19 high second rows reject directly by empty nonlattice alternate L(R-6xy) then positive-cross lattice failure. For the 361 lower rows, canonical prior denominator screens close2, equal depths close1, lattice-only fails258, leaving100 with a nonlattice alternate. Section 8 refined overlap L(R-3C-3mxy) forces lattice failure for80. General arbitrary-support third-row test C=x*y2+y*x2, m>=0, L(R-3(C+mxy)) excludes15 of the remaining20. Exact remaining five:
```
h,k  u,v                           first         second        s+t
3,8  19,6215                       8,491         6,525         4,559
2,22 7,26897975173                 2,5763889783  1,4665980708  0,3568071633
2,27 7,6536169020075                2,1400636344973 1,1133829337864 0,867022330755
2,33 7,4764908884860707             2,1021051989992165 1,826565839264696 0,632079688537227
2,37 7,385957270497089201           2,82705310954116241 1,66951797350172206 0,51198283746228171
```
For the first pair both overlap entries positive, nonunit and LSM negative on A: 19*4-3*8^2=-116<0; by §80 B must have three vertices and degB<=3s+t. Since h/k=3/8<1/2, degA<s+t, paradox. For the four other pairs the alternate overlap has A zero, B positive nonunit. A has positive s,2s,t and separate monic endpoint (the first row A_s=A_t=2/3 and second A_(2s)=1/3), at least four occupied positive exponents, hence >=3 vertices. B has all four mandatory positive pretop slots and separate monic endpoint, hence >=3 vertices. At r=7 the split is 3+4. If B three then Newton ratio h/k<=1/11 and size-three bound degB<=3s+t contradict degA>=max(2s,t). So A must be three vertices. As missing gap §28, the only possible three-vertex support is a chain plus isolated root, weights s,t,2s and support {0,s,t,2s,3s,t+2s}. The common monoid is <s,t>. For each row the actual third lattice row must have A_(3s)>0, leaving only m=0 in the third residual test (m=1 has A=0). Hence A_(3s)=1/3 and B_(3s) as forced by m=0. The first positive-cross lattice failures occur at n=5,4,5,5 respectively (first pair n=5). The support monoid <s,t> forces the first departure from the lattice recurrence at some integer n′<=n by two nonlattice summands. Consequently t/s=(n′−i)/j>1 nonintegral, 2<=j<=n′, i>=0, so for n=4 only 3/2,4/3, and for n=5 additionally 5/2,5/3,5/4. For every such ratio in lowest terms, normalize integer s,t and impose degB=k(t+2s)/2. If noninteger then no support on the common refined lattice is possible. Otherwise take F=9A with constant7, coefficients6 at s,t,3 at2s,3s,9 at t+2s and zero elsewhere. Invert mod 3^(k+1) as in §28, with G0=v. Every integer-degree trial fails the positive-coefficient cap; exact (s,t,first invalid index,forced G_i,cap) table:

```
k=22, n=5
2,3,6,61834118316,31381059609
3,4,8,52423696863,31381059609
2,5,8,45769218714,31381059609
3,5,10,52423696863,31381059609
4,5,10,52423696863,31381059609
k=27, n=4
2,3,deg
3,4,8,12738929723613,7625597484987
k=33, n=5
2,3,deg
3,4,8,9286710382639125,5559060566555523
2,5,deg
3,5,deg
4,5,deg
k=37, n=5
2,3,deg
3,4,8,752223284455838301,450283905890997363
2,5,deg
3,5,deg
4,5,deg
```
Only integral degrees receive inverse tests; no primality or cost-cap assumption beyond O2/O8 was used. Thus all five residuals are impossible, and the complete L4 O2/O8 branch is closed at z14,d_+=6. The remaining L4 active allocations are O3/O7,O4/O6,O5/O5; L2 and L3 still open. Global D>=20 unchanged.


## 31. Exact anchored-residue joins and complete four-length odd-three/odd-seven closure (1 January 2027 UTC)

**Literature synthesis / existing-idea audit at `b5ad2bf5f8fcca1d104a6735e5d7da81cf7b4334`.** Checked THEORY.md, both topical indexes, §§1–30 here, saturated forest §§71,80–81, state/feasibility §§32–36 and ternary-digits-growth-shells-and-sparse-factors. [Altman, representing numbers of bounded defect](https://arxiv.org/abs/1603.06122) constructs finite low-defect polynomial coverings with exact defect truncation, for intrinsic complexity. [Lenstra, finding small degree factors of lacunary polynomials](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1999a/art.pdf) proves polynomial-time low-degree polynomial factoring in sparse representations over number fields. Neither is an evaluated integer divisibility sieve: e.g. X+1 does not divide X^2+3 over Q (remainder4), yet at X=3 their values are4 and12, respectively. Evaluated divisibility can therefore hold without polynomial divisibility. Section21's exact direct sparse reconstruction and §30's O2/O8 search are prior. The strict extension here is an anchored complement residue join reusing the same powers across all depths, plus complete O3/O7 L4 closure. No fixed integer or exponent target.

### Anchored-residue join lemma

For radix q>=2, positive divisor u, exponents in [0,D-1], and known anchor sum B (allowed to vary with d<=D), require complement b=B+sum_(i=1)^r q^(e_i), and u | q^d-b. Sort the unanchored e_i. Split at floor(r/2). Enumerate sorted exponent multisets in each half, store each first-half residue in buckets and its exact exponent vector. For each second-half vector compute wanted residue q^d-B-sum q^e mod u. Join all bucket entries, enforcing the ordering across the split and total per-exponent multiplicity at most q-1 including anchors. Each canonical completion occurs exactly once (the split of its sorted exponent list), and every retained pair gives the exact integer congruence. With bit arithmetic on O(D log q + log u)-bit integers, enumeration and lookup (deterministic sorted map or hash with checked equal keys) costs O(D^ceil(r/2) times polynomial bit factors, plus J times those factors), where J counts equal-residue candidate joins before final filtering. This is output-sensitive in the candidate join count, not an unqualified polynomial bound in sparse bit length or in the final accepted count. The meet-in-middle principle is standard; its value here is the forced anchor reduction, not a new generic subset-sum theorem.

In particular r=1 gives a single bucket lookup per depth, r=2 uses one lookup per last exponent. Build the power-residue table for each divisor once, reuse for every d; no integer or polynomial factorization. Canonical multiplicity, exact depth, parity, individual mass caps and coefficient rows are tested after congruence. Exact controls: 14,592 direct-versus-bucket comparisons across radices2..7, depths3..10, moduli2..70 except multiples of radix, three anchor choices and one/two unknown tokens; 11,558 matching exponent tuples, zero mismatches. For example for b=2*3^(d-1)+3^i+1 the lookup is 3^i≡3^(d-1)-1 mod u; for b=3^(d-1)+1+3^i+3^j it is 3^i≡2*3^(d-1)-1-3^j mod u.

### Four-length O3/O7

Active budget10. Canonical odd-three has mass3 or5; cap7/9 or17/27 respectively. O7's canonical mass/value upper caps (safe even without greedy tightening) are
```
m<=21:1; <=25:25/27; <=31:23/27; <=37:7/9;
<=41:137/243; <=49:43/81; <=65:307/729.
```
At mass3 the entire §30 proof applies unchanged: O7 caps are bounded pointwise by the O8 table at every m<=65, and §30 uses only the mass3 and cap7/9 hypotheses for the first factor, not its exact active topology. Thus restrict to carry-free O3 mass5, necessarily the two-child star
```
alpha=3^-j+3^-r(1+3^-g)(1+3^-l), j>=1,r>=2,0<=g<=l;
h=max(j,r+g+l).
```
This is the canonical §24 and state §34 raw-five classification; no other root partition can have five raw tokens. Its companion beta=v/3^k has mass m<=65. The complement b=3^d-uv (d=h+k) has even mass2 or4; s3(uv)=2d+1-s3(b)<=5m, giving d<=164. All factors are strict subunit, coprime, odd and nonunit; first-sum alpha+beta>=1.

Since alpha<=17/27, b/3^d>10/27. At d>=4 a canonical mass2 complement has at most1/3+3^-d<10/27; a mass4 complement without a first-third has at most8/27. So b always has mass4 and first-third. The general lower bound alpha>2/9-3^-d>=17/81 implies j<=2 or r=2 (if both >=3, max1/27+4/27=5/27).

**d<=94:** Let m0 be the smallest odd integer >=(2d-3)/5. Canonical m<=2k-1 implies k>=(m0+1)/2 and h<=75. Generate every star with h<=75 from the two intersecting families j=1,2, r>=2, g+l=h-r, and r=2,j>=3, g+l<=75-2. Deduplicate by (u,h); require reduced, mass5, 17/81<=alpha<=17/27. 42,332 states. For each state build complete power-residue buckets up to93. At each d from h+2 through94 with m0<=min(65,2k-1) and alpha+O7cap(m0)>=1, b=3^(d-1)+1+3^i+3^j, 0<=i<=j<d. Bucket join as above; skip i=j=0 and i=j=d-1 (threefold multiplicity at the anchor). Check strict quotient, gcd, canonical odd mass >=m0, residual cap, first-sum and two coefficient rows.
```
states             eligible depths      single-token lookups       congruence pairs
42332                1040597                78007987                    70074
strict quotient     residual cap/sum        first row              second row
1548                       234                 31                        9
```
No approximate arithmetic or factorization. Of nine second rows, eight fail the empty-alternate positive-cross lattice recurrence. The last (h,k;u,v)=(3,13;17,1406755), first(8,182051),second(4,256039), alternate(0,330027), fails refinement §8: minimum cross mass5416732 exceeds R/3 by633763, so the alternate nonlattice branch cannot occur. Forced lattice third-row residual6019359 has no bounded solution. Thus all d<=94 close.

**95<=d<=164:** m>=39 implies beta<=137/243 and alpha>=106/243. Then b/3^d>=1-(17/27)(137/243)>5/9+3^-95; two first-thirds forced, b=2*3^(d-1)+3^i+1, 0<=i<=d-2. For alpha the higher floor forces j=1,r=2: j>=2,r>=3 is too small; j>=2,r=2 requires both gaps zero to exceed 106/243 (one positive gap gives <=1/9+8/27=11/27), but both zero creates a carry; j=1,r>=3 likewise either both gaps zero (carry) or <=1/3+8/81=35/81<106/243. Thus h=2+g+l, enumerate h<=162,g<=l with exact canonical mass5 and floor/cap. 6,560 states. Build residues P_i mod u through162, and for all d>=max(95,h+2) through164 lookup P_i≡P_(d-1)-1 mod u. Test i<=d-2, exact division, strict coprime quotient, O7 mass and value cap and first-sum:
```
states       depths/lookups      congruence hits      strict quotient      cap/sum
6560            291550                 1123                1071                0
```
No remaining first-row state. This closes all O3/O7 including its canonical mass3 part via §30. Only O4/O6 and O5/O5 remain in L4, and L2/L3 remain as before. Necessary D>=20 unchanged. The anchored residue join is reusable for other arities and radices; it does not resolve unrestricted integer factorization or supply an intrinsic complexity bound.


## 32. Complete four-length odd-four/odd-six closure via raw-shape and anchored complement joins (1 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at `bacfdcf35c79087dab83177e2b606094e17295b4`.** Checked THEORY.md, both topical indexes, §§1–31 here, saturated forest §§71,80–81, state/feasibility §§32–36 and asymptotic §§17.140–148,159,165. The canonical O4/O6 mass caps and three-factor L4 census of §24 are prior. Section31's anchored residue joins are reused, not relabelled as new. The strict extension closes all binary O4/O6 allocations at fourteen zeros and positive rank six. No fixed numerical target solving.

As in §§30–31, either factor of canonical mass3 is already excluded by §30: every canonical odd mass3 has value<=7/9, and the companion O4/O6 menus are pointwise bounded by O8. Thus both masses>=5, both depths>=3. Use O4 canonical masses 5,7,9 with caps25/27,19/27,323/729; O6 table
```
m<=11:2173/2187; <=19:79/81; 21:59/81; 23:11/27;
25:31/81; 27,29:30/81; 31:29/81; 33:28/81.
```
These are prior §§23,27. For O4 mass M, d<=floor((33M+3)/2), with sharper restrictions below. At depth d, m0=max(5, smallest odd integer >=(2d-3)/M), require m0<=min(33,2k-1) where k=d-h. Always alpha+beta>=1 and alpha>c>=2/9-3^-d. For each selected u,h, set cap=O6cap(m0) and bmin=3^d-floor(u*3^k*cap).

### Raw-nine star (canonical mass7 or9)

Actual raw nine O4 has j outer primitive and three two-token factors, with normalized value 3^-j+3^-r prod(1+3^-g_i), r>=3, sorted gaps >=0. At canonical mass7 or9 this has at most one carry. State §§34–35 gives alpha<=323/729 including one carry, and the product alone <=80/729. First-sum therefore beta>=406/729, which forces O6 mass<=21. Hence d<=75 (M7) or96 (M9); k>=(m0+1)/2 forces h<=64 or85 respectively. Since d>=7 here, j>=2 would give alpha<=161/729<2/9-3^-d, impossible. Thus j=1. Also b/3^d>=1-323/729>5/9+3^-d and complement mass4 with two thirds forced. Use the exact single-token residue join b=2*3^(d-1)+3^i+1. With one carry raw deepest depth H<=h+1<=86. Enumerate r>=3,g<=l<=p, H=r+g+l+p<=86; compute exact u/H grid, reduce by 3 powers, retain mass7/9, depth and cap. Deduplicate. Exact replay:
```
shapes 397425; reduced unique selected states 374052 (M7 870, M9 373182);
eligible depths 7175467; congruence hits44; strict coprime quotients42;
residual cap4; first-sum4; positive first row1; second row0.
```

### Raw-seven, canonical mass7

The only other way to realize O4 mass7 is raw-seven, carry-free root with child partition(1,2). Its form (prior §24)
```
alpha=3^-j+3^-r(1+3^-g+3^-l)(1+3^-p), r>=2,0<=g<=l,p>=0.
```
No carry means product mass6 and digits<=2. If j>=2,r>=3, greedy product cap gives alpha<=1/9+2/27+2/81+2/243=53/243<2/9-3^-d; so j=1 or r=2. For d<=75, h<=64 by mass condition. At d>=76, m0>=23, beta<=11/27, alpha>=16/27; no-carry product cap at r2 is 26/81, so j>=2 impossible, and r>=3 also impossible. Thus j1,r2, h<=100, d<=117. Generate both complete low families plus high j1,r2, filter canonical mass7/value cap and deduplicate. For any such pair b/3^d>1-19/27=8/27; it must have a first third. If mass2, b=3^(d-1)+1, otherwise mass4 with first third (31's two-token join). When bmin>3^(d-1)+2*3^(d-2)+1, two first thirds forced, so use single-token join. Each surviving quotient must be coprime, strict subunit, actual odd mass>=m0 and cap, then first sum and coefficient rows.
```
shapes 3639201; unique reduced states970529; eligible depths13722061;
one-token lookups13525526; two-token last exponent lookups10212644;
candidate complement hits1384; strict quotients792; cap/sum67; first12; second4.
```
Four second rows (h,k;u,v): (4,14;53,4057669), (4,15;53,13807315), (4,17;53,109637281), (5,12;155,462487). Every alternate L(R-6xy) empty; every forced lattice recurrence has a positive-cross impossible row. No gap states.

### Remaining O4 mass5

For d<=54, h<=43. Since alpha>2/9-3^-d>=17/81, the selected canonical word of five tokens has either a first third or two ninths: if no first third and at most one ninth, greedy maximum is 1/9+2/27+2/81=17/81. Enumerate sorted depths (1,i,j,l,h) or(2,2,j,l,h). For d>=55, m0>=23 and alpha>=16/27. This requires either two thirds, depths(1,1,i,j,h), or one third, two ninths and at least one depth3 token (1,2,2,3,h); h<=67. These necessary lists are independent of any realizability or raw price assumptions. Generate and deduplicate, checking canonical mass5 and cap25/27. For b no first-third, b/3^d<=8/27, so alpha*beta>=19/27 and beta>=(19/27)/(25/27)=19/25. O6 mass<=19, hence d<=49. Thus allow no-first-third complement only for d<=49 and bmin<=8*3^(d-3); it is b=1+3^i (mass2), or 1+3^i+3^j+3^l, 0<=i<=j<=l<=d-2 and canonical multiplicities. The latter uses §31's two-token residue buckets and one last-token lookup, with sorted split and exact radix multiplicity. Other complements use the same anchored joins as raw-seven. Exact replay:
```
reduced states209605; eligible depths2749310; single-token lookups2538641;
two-token last exponent lookups9013429; no-first-third eligible depths12965;
three-token last exponent lookups466866; candidate hits8143; strict quotient7059;
cap/sum737; first235; second77.
```
Three equal-depth cases excluded by the common leading endpoint;54 empty-alternate lattice failures;20 initially nonlattice. Refined §8 overlap forces 15 more lattice failures. Arbitrary-support third-row residual test excludes3 of the remaining5, leaving exactly
```
h,k  u,v         first    second    s+t
3,14 25,4400069  9,137844 7,340978  5,544112
5,11 199,138869  72,21861 45,16974  18,12087
```
All four mandatory pretop s,2s,t,s+t slots are positive on both sides and overlap nonunit, hence each has >=3 positive vertices. At r=7 the partition is3+4. A-side scaled LSM u*gap-3*first^2 is respectively -118 and -11970, so A cannot be the three-vertex factor by §80. B has three vertices hence degB<=3s+t. Both ratios h/k<1/2 contradict degA>s+t and degA=(h/k)degB. All residuals close. None of the arithmetic tests requires factoring a large numerator or a guessed polynomial factorization.

**Frontier.** L4 O4/O6 completely gone (including O4 mass3 via §30), leaving only O5/O5 at L4. Binary L2,L3 still open; global D>=20 unchanged. The raw-nine/one-carry common residue sieve and high-depth raw-seven shape classification are reusable.


## 33. Four-length odd-five/odd-five high-mass closure (1 January 2027 UTC)

**Swarm / overlap audit at `6c737d03be88806ca98e84e4bf757582c4bf2f2d`.** Full accessible roster inspected: 761 records, 16 pages, 20 project threads (19 ordinary and one Work); zero supported sends, so independently proceeded. Checked THEORY.md, both topical indexes, §§1–32 here, saturated forest §§71,80–81, state/feasibility §§32–35. Section23's O5 cap and §31's anchored residue join are prior. The new strict extension excludes all high canonical mass (13,15,17) O5/O5 binary L4 allocations; no fixed target.

If either factor has canonical mass3 or5, prior §§30 and32 already exclude the pair: the greedy canonical value bounds are respectively7/9 and25/27, and the O5 companion cap at every canonical mass is bounded by O8 or O6 respectively. In §32 the mass5 route used no raw-shape hypothesis. Thus both masses>=7. Use O5 mass7 cap79/81, mass9 cap25/27, mass11 cap23/27, mass13 cap4/9, mass15 or17 cap65609/177147 (§23). If either mass M>=13, the other mass m<=11, since two caps <=4/9 violate first-sum. Thus h+k=d<=floor((11M+3)/2) =73,84,95 for M=13,15,17. Canonical m>=ceil((2d-3)/M), odd, and k>=(m+1)/2; h<=67,78,89 respectively. Since both odd masses>=7, d>=8.

Write alpha for high-mass factor and beta for companion. Then b/3^d>=1-(4/9)(79/81)=413/729>5/9+3^-d; consequently complement has canonical mass4, two thirds, and b=2*3^(d-1)+3^i+1 (0<=i<=d-2). By §23 the high factor is raw17 star (at most two carries), or at mass13 only, raw13 carry-free root on children sizes(2,1,1). By §35 or the no-carry depth floor, its product part is strictly below1/9. If outer primitive at depth>=2, alpha<2/9, hence as a 3^-h grid value alpha<=2/9-3^-h<2/9-3^-d, violating alpha>c. Therefore outer depth1. The complete shape families:
```
raw17: alpha=1/3+3^-r prod_(t=1)^4(1+3^-g_t),
       r>=4, sorted g_t>=0, raw deepest H=r+sum g_t <= h+2 <=91;
raw13: alpha=1/3+3^-r(1+3^-g+3^-l)(1+3^-p)(1+3^-q),
       r>=3, 0<=g<=l,0<=p<=q, h=r+l+p+q<=67.
```
The raw13 three-token child may be over-relaxed by all canonical gap pairs; exact carry-free mass13 still required. Enumerate every shape, compute exact numerator and reduced depth, retain only allowed canonical mass and value/depth cap, deduplicate by (u,h). For each u,h precompute power residues modulo u for all needed exponents, and for d from h+4 through its M-specific maximum, require m0=max(7, smallest odd >=(2d-3)/M) <=min(11,2k-1), and first-sum with canonical cap(m0). Query the residue bucket 3^i ≡ 3^(d-1)-1 mod u. For each matching i<=d-2 verify exact division a/u, nonunit strict companion, gcd1, actual canonical odd mass>=m0 and <=11, value cap, sum and first row. Two-row condition never reached in either route.

Exact BigInt counts:
```
family   raw shapes   unique selected   eligible depth lookups  congruence hits  strict quotients  cap/sum  first
raw17    2408140          2014026            31363974                   2              2            0      0
raw13    5828977          5440076            64622516                   7              7            1      0
```
Raw17 unique states by mass13,15,17:24761,12727,1976538 respectively. Raw13 list includes only mass13. No primality oracle, approximate floating screen, or unsupported factorization. The single-token join is exact and all matches are tested; raw-shape permutations are deduplicated only at the scalar/depth state, which does not lose necessary coefficient-row feasibility.

**Frontier.** All O5/O5 cases with either canonical mass>=13 or <=5 are gone. The remaining L4 binary active lane has both masses in {7,9,11}, so d<=62; at d>=52 only the (11,11) mass pair can supply the required digit mass. This is a strict finite reduction; L4 not yet closed. L2,L3 remain; D>=20 unchanged.


## 34. Complete fourteen-zero L4 binary closure and radix-grid carry clipping (1 January 2027 UTC)

**Weighted-to-literal synthesis / existing-idea audit at `c4cd853fe37eb0d962ddafc70e54e9dadf2dc2bf`.** Checked THEORY.md, both topical indexes, §§1–33 here, saturated forest §§71,80–81, state/feasibility §§32–36, weighted formula normal form and structural-divisibility/reconstruction. State §35 supplies exact minimum-depth carry prices; §31 supplies anchored residue joins; §§30–33 close all but the last low-mass O5/O5 lane. The strict extension is the following exact weighted grid-clipping specialization and the exhaustive final L4 closure, not an intrinsic general lower bound.

### Generic grid-clipping lemma for reciprocal roots

In radix B>=2, let A=B^-j+P>0 be a strict subunit reduced grid value u*B^-h, where the product summand P is supplied as T raw reciprocal tokens of depths>=e and its own canonical normalization uses <=C carries. Then its first canonical product digit has depth at least
```
e0=max(1,e-floor(log_B(1+(B-1)C))).
```
Indeed any earlier digit would cost (B^(e-r)-1)/(B-1) elementary carries by state §35. Its finite digit word therefore satisfies P<B^(1-e0). Suppose another constraint forces A>t-B^-D with D>h, where t>0 lies on the B^-h grid. If B^-J+B^(1-e0)<=t, then j<J: otherwise A<t and grid spacing gives A<=t-B^-h<t-B^-D. No asymptotic limit, float comparison, or clipping of unknown gaps is being assumed. The same conclusion holds when a sharper product-prefix bound replaces B^(1-e0). This is a strict specialization of the exact carry-price and finite-value constraints, and applies to declared weighted reciprocal trees; transferring it to other arithmetic cost models requires the displayed token/depth hypotheses. For the present ternary witness, t=2/9, D=d, h<d and A>c>=2/9-3^-d. If the product canonical minimum depth is at least3, any outer primitive of depth>=2 is excluded. This is exactly the missing raw-shape restriction used below.

### Last low-mass lane: d<=51

Both O5 factors have canonical masses in {7,9,11}, caps79/81,25/27,23/27 respectively; d<=62. For d<=51 use §20's exact product interval and the canonical complement mass2/4 identity. Enumerate whole pairwise coprime prime-power bins of a=3^d-b, sorted u<=v, all compatible mass menus and depth placements. At most one excess depth above the minimum required by its numerator can occur, because both excesses would make alpha+beta<1. Factorization is within the proved deterministic thirteen-base threshold (all a<3^51), products checked, no guards. Results:
```
complement visits30932; coprime bins210947; exact cap/depth293;
first-sum289; first80; second19.
```
One equal-depth and13 empty-alternate lattice cases close, five initially nonlattice. Refined overlap forces3 more lattice failures; arbitrary third-row residual test excludes (4,11;71,89821). The one remaining profile (4,7;79,1661), first(18,369),second(9,306), alternate(0,243), is impossible by §71 exact projected active price: mu(79,4)=5, mu(1661,7)>5 (rejected for every price0..5). Memo sizes rooted88, forest85, divisor lists49. Thus both price<=5 cannot hold. No unresolved guard.

### Last high-depth lane: d52..62

Only canonical mass11 on both sides can supply product digit mass >=101. Choose smaller reduced depth h<=31, k=d-h>=h. For O5 canonical mass11, raw token count can only be11,13,17. Indeed the positive child partitions of at most four active zeros have maxima 11 for(3,1),13 for(2,1,1),17 for(1,1,1,1); every other partition gives <=10. For an odd raw count>=11, the four singleton factors are all two-token (unit collapse lowers count below11); the other partitions must reach their stated maxima. Thus three exact raw-shape classes, each normalized by absorbing reciprocal scale into the displayed minimum depths:

1. Raw17 four two-token star, at most3 carries. Product raw min depth4; a canonical token at depth2 costs4 carries, so none can occur. Grid lemma forces outer j1. Enumerate H=r+sum_(i=1)^4 g_i<=34, r>=4 and sorted nonnegative gaps; compute scaled u=P[H-1]+sum of the16 raw terms, reduce to h<=31, filter mass11.
2. Raw13 product of one three-token factor and two two-token factors, at most1 carry. Shape 3^-j+3^-r(1+3^-g+3^-l)(1+3^-p)(1+3^-q), r>=3, 0<=g<=l,0<=p<=q, H=max(j,r+l+p+q)<=32. If r>=4 its at-most-one-carry product cannot reach depth2, so grid lemma forces j1. Enumerate j1 all r, or r3 all j.
3. Raw11 carry-free root on a two-token factor and a mass-five odd-three fork. Its complete shape after absorbing the outer product scale is
```
A=3^-j+3^-J(1+3^-p)
     +3^-R(1+3^-p)(1+3^-g)(1+3^-l),
J>=2,R>=3,j>=1,p>=0,0<=g<=l,
h=max(j,J+p,R+p+g+l)<=31.
```
The J term is the primitive of the odd-three factor multiplied by the two-token factor; R absorbs that factor's fork product minima. Allow J,R independently meeting their minima (a safe superset). All 11 raw terms must survive without carry, so if J>=3 both product parts lie entirely at depth>=3, total product <1/9, hence j1 by grid lemma. Enumerate j1 all J or J2 all j, with h bound. This classification uses raw origin, not a bound on canonical digit count alone.

All three families filtered by reduced mass11 and 7/27<=alpha<=23/27 (the lower value follows from c/(23/27)>7/27 at d>=52). Deduplicate across families by (u,h), not by an assumed feasible full polynomial. Exact counts:
```
raw17 20565 shapes, 338 initially unique selected;
raw13 824568 shapes, 8387 additional unique selected;
raw11 1040512 shapes, 371629 additional unique selected.
```
For each state build full residue powers modulo u through62. For d52..62 with k>=h, bmin=3^d-floor(u*3^k*23/27). Generate complement mass2 and mass4 by §31's anchored joins, as in §32: if bmin>3^(d-1)+2*3^(d-2)+1, two thirds forced; otherwise first-third anchored case; also allow no-first-third joins whenever bmin<=8*3^(d-3), enumerating remaining powers with exact canonical multiplicities. The latter condition never happens on these states; kept the branch to make completeness transparent. Verify strict subunit coprime companion, canonical mass11 and cap23/27, first-sum and first/second row. Exact results:
```
selected380354; eligible depths2648870; one-token lookups2632259;
two-token last exponent lookups956197; no-first-third eligible depths0;
complement hits43; strict coprime quotient24; residual mass/cap/sum0.
```
No high numerator factorization or primality claims. All d52..62 close before coefficient rows.

**Frontier.** The entire L4 binary mode at (z,d_+)=(14,6) is now excluded: pure L4 was already closed, §§30–32 exclude O2/O8,O3/O7,O4/O6, §33 handles O5/O5 outside both masses7,9,11, and this section finishes the rest. Combined with §§26–29, **only binary outer lengths L=2 and3 remain** at actual collision rank20. No global increase in D>=20 yet. The grid lemma and raw-origin shape classification transfer the exact weighted carry budget to the normalized literal-one model under explicitly stated assumptions.


## 35. Length-three low-canonical-mass closure by anchored divisibility and finite inverse completion (1 January 2027 UTC)

**Exact-state synthesis / overlap audit at `3157a78b5e71fb4a9ee88ae739ac142d3adfcb51`.** Checked THEORY.md, both topical indexes, §§1–34 here, saturated forest §§71–72,80–82, state/feasibility §§32–36, and asymptotic §§17.140–148,159,165. Prior §11 finishes thirteen zeros, whereas §34 leaves the fourteen-zero L3 binary lane with total active budget11. The strict extension here excludes pure and even canonical mass2, odd canonical mass3 at any even budget<=9, O3/E8, and even canonical mass4 at any odd budget<=8. All tests are general normalized witness structure, not a fixed numerical target.

### Pure/even mass2

Pure L3 is already excluded by §72 independently of budget. The even-mass2 order argument of §72 forces alpha=2/3 (depth1), opposing odd numerator (3^k-1)/2, k odd, except the already excluded small cases. At z14,L3 total raw cap2*(1+2^9)=1026 gives d<=514,k<=513. Replay exact first and second rows and nonlattice alternate, for all odd k17..513. All 249 have a unique positive first, valid second, empty alternate and positive-cross lattice failure (no gaps/truncations):
```
failure index 4:125; 5:31; 6:62; 7:7; 8:16; 9:2; 10:4; 11:1; 14:1.
```
No large factorization needed. Thus discard even mass2 regardless of supplied topology.

### Odd canonical mass3, even budget at most nine

Canonical odd mass3 implies alpha<=7/9, depth h>=2. Use E9 mass/value cap table §29, even mass4..130. Complement b=3^d-a has odd canonical mass1 or3, units nonzero, c=a/3^d>=1/3-3^-d. Thus alpha>c and grid spacing force alpha>=1/3 and at least one first third (without it mass3 max7/27). Also b must contain a first third: if none then c>=7/9-3^-d, but alpha*beta<=(7/9)(1-3^-k)<7/9-3^-d because (7/9)3^h>1. Mass1 b=1 is impossible here; hence b=3^(d-1)+3^i+1,0<=i<=d-1. Necessary s3(a)=2d-2<=3m, m even>=4, d<=196. Select all u=3^(h-1)+3^(h-t)+1,1<=t<=h,h<=194; filter mass3, cap7/9. For d>=h+2 compute minimum even m0=max(4,ceil((2d-2)/3) rounded up to even), require m0<=min(130,2k), first-sum with E9cap(m0), then exact anchored lookup 3^i≡2*3^(d-1)-1 mod u. Check all matching residue exponents, strict coprime even quotient, actual cap/mass, first-sum, and both coefficient rows.
```
selected18914; eligible depths568290; congruence hits17546; strict quotients4220;
cap/sum599; first284; second143.
```
Prior depth3, symmetric small class1, empty-alternate lattice failures92;47 initially nonlattice. Refined overlap closes19. Of the remaining28,25 are the symmetric h,h+1 class (even u=3^h-1, odd v=2*3^h+1), h4..28, excluded by §17.148 and §82. The other three have odd numerator7, h2 and even depths34,58,67. General third-row residual excludes depth67. The remaining profiles have even numerators14294727171141836 and4037253028386652403702627036, A first2/3, second1/3, missing gap A_(s+t)=0; B has positive s,2s,t,s+t and distinct unit endpoint. B's LSM signs are strictly negative, respectively -1042547065816362923870352423519 and -83160833350819919898627731487880554111626688841955919. Thus B cannot be size3 and A must be size3 (both have >=3 vertices). Missing gap geometry (§28,30) forces chain plus isolate support {0,s,t,2s,3s,t+2s}, A_(3s)=1/3 (only m0 of two third-row possibilities has positive A entry). Lattice failures n5 and4 require t/s=(n′-i)/j, n′<=n, j>=2, nonintegral >1. Invert F=9A mod3^(k+1), same fixed coefficients as §30. All possible (s,t) in lowest terms and first invalid forced B coefficient / cap:
```
k34: (2,3) index6 32861202257859897/16677181699666569;
     (3,4) index8 27860131527430635/16677181699666569;
     (2,5) index8 24323660082341793/16677181699666569;
     (3,5) index10 27860131527430635/16677181699666569;
     (4,5) index10 27860131527430635/16677181699666569.
k58: (2,3) index6 9280974064064676012546823497/4710128697246244834921603689;
     (3,4) index8 7868523930234244349271354315/4710128697246244834921603689.
```
Every forced coefficient exceeds cap. Thus complete odd canonical mass3 closure; no guarded prices or primality tests.

### O3/E8 canonical odd mass5

The complementary case to O3 mass3 is carry-free raw-five star. Alpha>c forces alpha>1/3 (by grid spacing and mass5). Write alpha=3^-j+3^-r(1+3^-g)(1+3^-l), r>=2,0<=g<=l. If j>=3, maximum product8/27 plus1/27 is<=1/3; if j2,r>=3, value<=1/9+8/81<1/3. Hence j1 arbitrary r or j2,r2. Since alpha<=17/27<7/9, b must contain a first third; b=3^(d-1)+3^i+1. E8 canonical cap table §29, mass<=66, d<=166 and h<=133 from k>=m/2, m>=ceil((2d-2)/5). Generate all indicated shapes, reduce and filter canonical mass5/cap/alpha>1/3. Use the same one-token join and E8 mass/depth caps:
```
shapes202673; unique198121; eligible depths8261013; congruence hits4147;
strict quotient168; cap/sum81; first10; second3.
```
Second survivor depths (5,136),(21,55),(37,54) all have empty alternate and positive-cross forced lattice impossibility. Thus O3/E8 closed completely.

### Even canonical mass4 (all supplied even budgets)

Canonical even mass4 has alpha<=8/9 (greedy), alpha>c implies alpha>=1/3 by grid spacing and hence at least a first third (without it max8/27). Companion odd mass3 already closed; use O8 caps and m>=5. Product digit capacity yields d<=259, h<=194 from k>=(m+1)/2. If b has no first third, c>=7/9-3^-d. Then alpha>=7/9 by the h-grid argument, and beta>=(7/9-3^-d)/(8/9)>597/729, giving O8 mass<=37 and d<=75. For b with a first third, use the above one-token residue lookup; for no first-third and only d<=75,alpha>=7/9, mass3 complement b=1+3^i+3^j,0<=i<=j<=d-2 and canonical units (exclude i=j=0) is the two-token residue join §31. Mass1 impossible by cap8/9.

Generate u=3^(h-1)+3^(h-i)+3^(h-j)+1,1<=i<=j<=h, mass4 and alpha in[1/3,8/9]. At each h let dmin be the first d>=h+3 for which m0=max(5,least odd integer >=(2d-2)/4)<=2(d-h)-1. This permits skipping all u that fail first-sum already at dmin because O8 canonical cap decreases with m0, and stopping at later first-sum failure. Reuse residue table for each u across all eligible d. Check actual strict coprime odd quotient, mass/value cap, sum, first/second rows.
```
selected67396; eligible depths2766093; one-token lookups2766093;
no-first-third two-token last exponent lookups100944; congruence hits47321;
strict quotient8615; cap/sum471; first166; second64.
```
48 empty-alternate lattice failures, 16 initially nonlattice; refined overlap closes13 by forced lattice failure. Remaining even u8 at h2, odd depths43,59,79. All three fail general arbitrary-support third-row residual with every m>=0 tested. Hence every even canonical mass4 case is closed without factorization, including E3/O8.

**Frontier.** At actual D20, L3 pure and all even canonical masses<=4, all odd canonical mass3, and O3/E8 entirely gone. Remaining maximal groups E4/O7,E5/O6,E6/O5,E7/O4, with even canonical mass>=6 and odd mass>=5 (plus any dominated shapes within these bounds). L2 remains. Global D>=20 unchanged. The exact first/third-row and inverse support certificates extend prior scalar screens to higher depths without guarded factorizations.


## 36. Complete low-depth L3 closure and recursively sharpened canonical-mass envelopes through active budget seven (1 January 2027 UTC)

**Swarm / overlap audit at `c72d87d0df92d9944fd21894b2c52d010a2d2aaa`.** Inspected 761 accessible records, 16 pages, 20 project threads (19 ordinary, one Work), zero supported sends. Checked THEORY.md, both topical indexes, §§1–35 here, saturated forest §§71,80–82, state/feasibility §§32–36. Prior §29 applied the child-partition depth-price convolution to O8/E8/E9 but used looser lower-budget menus. Strict extension: recursively intersect each smaller menu with the convolution at that active budget before passing to larger budgets. This reduces the four remaining L3 maximal groups substantially and resolves their complete low-depth census. No fixed endpoint.

### Nested carry-price envelopes

For each budget n=3..7 in increasing order and parity, take its existing canonical mass cap menu. For every unordered positive child budget partition summing to <=n-1, take tuples of known refined child mass/value caps (including collapsed unit (1,1) when a supplied child can be reduced to unit; treating a pure reciprocal as unit is a safe value and depth relaxation). Even size2 is dominated by even-one plus unused resource, and may use the same menu. For child masses m_i and caps V_i, parent raw relaxed count T=1+prod m_i, product-value cap prod V_i, product raw minimum depth e=#nonunit children. Each nonunit strict subunit fractional child has minimum canonical depth>=1; multiplying canonical words incurs no more than floor((T-M)/2) carries before parent canonical mass M when T-M is nonnegative even. Use the §29/state §35 early-digit carry price with e and C=(T-M)/2: pack at most two digits at j<e under costs (3^(e-j)-1)/2; bound later tail by 3^(1-e), add outer primitive<=1/3. For e<=1 use cap1. Intersect with min(1,1/3+prod V_i), maximize across viable child partitions/tuples, then intersect with old parent canonical cap at each M. Induction proves all actual states survive. This is an upper envelope, not a realizability assertion. The extra induction is significant: crude child mass/value caps can inflate both product value and early token placement at subsequent roots.

Exact rational tables, compressed equal values across parity-compatible masses, entries inclusive upper mass and cap:
```
O4: 5,25/27; 7,2/3; 9,323/729
O5: 7,79/81; 9,183/243; 11,2/3; 13,4/9; 17,65609/177147
O6: 11,2173/2187; 13,21/27; 15,6/9; 19,4125/6561; 21,12/27; 23,11/27; 25,31/81; 29,30/81; 31,29/81; 33,28/81
O7: 3,7/9; 5,25/27; 7,79/81; 9,241/243; 11,727/729; 13,2185/2187; 15,6559/6561; 17,19681/19683; 19,59047/59049; 21,21/27; 23,2/3; 27,1443/2187; 35,925095/1594323; 37,12/27; 39,11/27; 41,31/81; 45,90/243; 47,89/243; 49,88/243; 53,87/243; 55,86/243; 57,85/243; 61,84/243; 63,83/243; 65,82/243
E4: 2,2/3; 4,8/9; 6,26/27
E5: 2,2/3; 4,8/9; 6,26/27; 8,80/81; 10,566/729
E6: 2,2/3; 4,8/9; 6,26/27; 8,80/81; 10,242/243; 12,728/729; 14,600/729; 18,124658/177147
E7: 2,2/3; 4,8/9; 6,26/27; 8,80/81; 10,242/243; 12,728/729; 14,2186/2187; 16,6560/6561; 20,18936/19683; 22,63/81; 24,60/81; 26,174/243; 30,19/27; 32,168/243; 34,165/243
```
For example O7 at mass37 now <=4/9 (old joint cap7/9), at mass41 <=31/81 (old137/243); O5 mass11 <=2/3 (old23/27). These are structural scalar bounds arising from the normalized reciprocal grammar, not pointwise intrinsic complexity bounds.

### Four remaining L3 groups: low-depth census

Use groups g0 E4/O7, g1 E5/O6, g2 E6/O5, g3 E7/O4, with even mass>=6 and odd mass>=5 by §35. For each compatible exact canonical-mass pair, use §20's product interval, first-sum, and canonical mass product constraint. Generate complement b=1 (mass1) or 1+3^i+3^j (mass3, 0<=i<=j<d, not i=j=0). At d<=52 use the old, looser menus (safe superset); a even, odd cofactor<=3^52/2 below the independently proved thirteen-base threshold. Exact factorization and coprime prime-power allocation, at most one excess depth and individual cap/mass, first-sum then bounded coefficient rows:
```
complements4002; coprime nonunit bins56998; cap/depth/sum897;
positive first246; second85.
```
One equal-depth and65 empty-alternate lattice cases closed;19 initially nonlattice. Refined overlap forces12 more lattice failures, arbitrary support third-row criterion rejects2 of remaining7. Exact projected §71 prices on remaining five with budget11 (even<=8, odd residual budget):
```
u,v               projected (even, odd)
5828,547                     (8, >3)
2724476,79                   (8, >3)
1363886,5113                 (8, >3)
80,7017153607                (5,5)
990074606,1247731            (7, >4)
```
All guarded divisor calls completed (rooted11279, forest11329, divisor lists8383). The sole retained profile (4,21;80,7017153607) already known §11: mandatory positive first, second and overlap and negative scaled LSM on both factors, so rank split3+4 impossible by §80. Thus entire residual d<=52 closed with old menus, independently of new tightening.

### High-depth state reduction

Use new recursively intersected tables in the exact complement prepass over d53..196. Results (group-specific visits may overlap):
```
group       old high visits      tightened visits   two-third family  one-third other  no first third
E4/O7           7254                  1239               120              750               369
E5/O6           6500                   326                81              245                 0
E6/O5           1962                   756                51              705                 0
E7/O4           3747                   627                68              559                 0
```
Unique high complements reduced from8226 to1248; largest remaining d172. None of these is counted as excluded merely on computational difficulty. Remaining high groups need exact sparse reconstruction/direct factorization and coefficient rows. The nested mass-conditioned convolution and the complete low-depth closure are established. Both L3 high and L2 remain at D20.


## 37. Length-three E4/O7 and E7/O4 complete high-depth exclusions by order-indexed sparse reconstruction (1 January 2027 UTC)

**Bounds synthesis / overlap audit at `40f213d3dd5154f331054e8814776268b641c498`.** Checked THEORY.md, both topical indexes, §§1–36 here, saturated forest §§71,80–82, and state/feasibility §§32–36. Prior §36 closes all d<=52 and gives the refined cap prepass of 1,248 high complements. This new strict extension closes the first and fourth remaining high groups, using order-indexed direct reconstruction and full canonical raw-shape catalogues without any high primality assumption. No fixed numerical target.

For a two-first-third complement b=2*3^(d-1)+1, a=3^(d-1)-1. Given selected reduced u, gcd(u,3)=1, the divisibility u|a is equivalent to ord_u(3)|(d-1). In general for radix B and gcd(B,u)=1, if the candidate exponent bound is N, repeat multiplication modulo u through N; the first return to1 is the least order, and if there is none then no exponent<=N can work. This is exact for the entire exponent **interval**, not a primality assertion, does not require factoring u or phi(u), and replaces all target-divisor tests by one modular orbit. For other L3 complements use §31’s anchored residue join. At u/3^h<5/9, the h-grid spacing excludes every complement with only one first-third: c>=5/9-3^-d and h<d. Hence low-value states require the two-third family, so only the order test is needed. This combines already-known multiplicative-order facts and the recent grid/anchored caps in an exact state algorithm.

### E4/O7: canonical even mass6

At E4 after §35, even canonical mass6 must be full raw6 (root over raw-five odd3 fork). Its shape, absorbing pure scale, is
```
alpha=3^-j+3^-l+3^-r(1+3^-g)(1+3^-p),
1<=j<=l, r>=2,0<=g<=p, h=max(l,r+g+p).
```
No carries; product value<=8/27 at r2 and <=8/81 at r>=3. From alpha>c>=1/3-3^-d, grid spacing and mass6 give alpha>1/3. Thus j=1 or r=2 (if j>=2,r>=3, alpha<=2/9+8/81<1/3).

**Non-two-third complements:** §36 prepass gives 750 one-third-other states at d53..106, 369 no-first-third states at d53..58. In both types alpha>5/9 by h-grid spacing and mass6. Necessarily j=1, and either l=1 or r=2: j>=2 gives at most2/9+8/27=14/27; j1,l>=2,r>=3 gives at most1/3+1/9+8/81=44/81<5/9. The six-token product capacity requires h<=88 for d<=106. Generate all j1,l1 (r arbitrary) and j1,r2 (l arbitrary) shapes; exact mass6/cap26/27 and value>=5/9. For each u,h reuse complete residue map through106. For b with first-third other, query 3^i≡2*3^(d-1)-1 mod u, i<=d-2. For no first-third, alpha>=7/9 required by grid, d<=58 via prepass; use two-token join for b=1+3^i+3^j, i<=j<=d-2. Retain only prepass complement, actual strict coprime odd quotient, canonical O7 caps, first-sum and rows.
```
shapes226181; selected66779; eligible depths1719315; one-token lookups1719315;
no-first-third last exponent lookups169512; eligible congruence hits496;
strict quotients113; cap/sum4; first3; second1.
```
The sole second profile (3,55;26,120689696315426448673644553) has empty alternate and positive-cross lattice impossibility.

**Two-third family:** exactly d53..172, hence h<=143 by m0=least odd >=(2d-2)/6 and k>=(m0+1)/2. If both j,l>=2, r=2 and alpha<=14/27; at d>=107, m0>=37, O7cap<=4/9, so first-sum requires alpha>=5/9, contradiction. Therefore the j>=2 branch has d<=106,h<=88. Enumerate j1 with l through143 and arbitrary r,g,p; j>=2,r2 with h<=88. For each h the eligible depth list consists of all d in53..172 with k>=3 and m0<=2k-1. Compute lower alpha L_h=max(1-B,c/B) at the earliest such d using B=refined O7cap(m0). It is nondecreasing in h because eligible lists shrink, c increases with d, and B is nonincreasing. In each shape loop increasing the final primitive depth decreases alpha and cannot decrease L_h (h is nondecreasing), so stop below L_h. Deduplicate valid canonical six-token u,h. For each u test the multiplicative order of3 through171 and only depths with order dividing d-1. Check all matches as above.
```
shape visits327817; above lower bound327817; unique selected313342;
orders <=171:644; depth matches1551; strict quotient106;
cap/sum37; first8; second3.
```
Second profiles even (u,h)=(26,3), opposing depths61,157,163. Two fail empty-alternate lattice recurrence. Depth157 alternate is nonempty but §8 minimum overlap cross3311010722429034821730905327632282070707276919063074652548461465896022842710 exceeds allowed R/3 by883516272113566752371943493966700388199826907406102221347036582711252581021; forced lattice third residual 3432827410252102802908340713231567633063420006812360592712301745081785665355, no bounded row. Thus E4/O7 completely closed.

### E7/O4: all odd masses5,7,9

§36 gives only first-third complements, d53..120. Select odd factor A, h, with every possible O4 canonical mass>=5; even E7 mass>=6. For unanchored mass5, h<=69 from d<=86. A>1/3 by grid spacing, so at least one first-third (maximum without it is2/9+2/27+1/81<1/3). Enumerate reduced canonical depths (1,i,j,l,h), sorted, mass5, cap25/27.

For mass7 raw-seven realization, use §32 shape 3^-j+3^-r(1+3^-g+3^-l)(1+3^-p), r>=2,g<=l, h<=103 from d<=120. Since j>=2,r>=3 gives <=53/243<1/3, require j1 or r2. For mass7 from raw9 one carry, or mass9 raw9 carry-free, product cap80/729 and alpha<=323/729. If j>=2 then alpha<1/3, impossible; so j1. Moreover beta>=(1/3-3^-53)/(323/729)>60/81, so even mass<=22 by new E7 table. Therefore d<=78/100 and h<=67/89 respectively, with raw depth H<=h+1. Enumerate three-gap raw-nine star r>=3 and exact reduction. For every h,M compute eligible d list with k>=3 and m0=max(6,least even >=(2d-2)/M)<=min(34,2k); first d gives monotone lower alpha from cap(E7), used to clip increasing primitive depths, as above. Deduplicate scalar states across shapes. For alpha<5/9, use order through119; otherwise anchored single-token join; require complement in actual group prepass and strict even coprime quotient, actual canonical caps and rows.
```
shape visits6264470; lower-bound passes315681; unique selected304993
(canonical5 72132, raw7 184595, raw9 48266);
low-value orders <=119:59; eligible depth checks1437470;
congruence hits1618; eligible complement hits443; strict quotient292;
cap/sum28; first5; second0.
```
Every high profile gone without high factorization. Thus E7/O4 completely closed.

**Frontier.** Combining §36 low closure and this section, only E5/O6 and E6/O5 high-depth groups remain at L3. Their respective high complement visits are326 and756, overlapping; L2 remains. D>=20 unchanged.


## 38. Complete L3 binary exclusion with independently verified high factor certificates (1 January 2027 UTC)

**Literature synthesis / existing-idea audit at `dcaf27afa070550bd3f3b9a96470b00b3d385d97`.** Checked THEORY.md, both topical indexes, §§1–37 here, saturated forest §§71–72,80–82, state/feasibility §§32–36, and the newly committed [factor and Pocklington replay data](../code/rank20-l3-high-factor-certificates.json). Prior §36 proves low d<=52 and recursively refined high mass envelopes; §37 excludes E4/O7 and E7/O4. Only E5/O6 and E6/O5 at high d remained. The strict extension finishes both with every prime factor independently certified, rather than a bounded factorization failure being treated as a rejection. This is general symbolic witness enumeration, not a dyadic or fixed exponent verification.

### High complement census and certified decomposition

Apply the exact §36 product interval, raw/canonical capacity and first-sum prepass, including its recursively refined O/E mass envelopes. The union of remaining high E5/O6 and E6/O5 groups consists of **796 distinct complement numerators**, including overlaps. Each d, b, a=3^d-b, compatible canonical-mass/group types, and complete prime factorization is in the accompanying JSON. It also records the exact refined menus and small-prime threshold.

Factor candidate hints for the pure two-third complement family were derived from [Cunningham Project November 29, 2026 main tables](https://homes.cerias.purdue.edu/~ssw/cun/pmain1126a.txt), 3-minus and 3-plus tables; additionally trial division, gcd against proper exponent-divisor differences for 3^(d-1)-1, and bounded Pollard rho found exact factors. Every division was checked and all factors multiply back to a. No table prime label or probable-prime test above its proved threshold was accepted as certification. [Sorenson and Webster, Strong pseudoprimes to twelve prime bases](https://arxiv.org/abs/1509.00864) establish the first-thirteen-base threshold 3317044064679887385961981. For larger factors use Pocklington with fully factored F | n-1, F^2>n. For each distinct prime q|F the JSON supplies witness a_q with
```
a_q^(n-1) ≡ 1 mod n,
gcd(a_q^((n-1)/q)-1,n)=1.
```
Indeed for any prime p|n these imply q-adic valuation of the multiplicative order of a_q mod p is the whole valuation of n-1 at q, so F divides p-1. Since p>F>sqrt(n), n cannot be composite. The q certificates are recursively smaller, terminating with the proved small-prime threshold. An independent full replay verified every product, all certificate dependencies, F | n-1, F^2>n and both modular conditions for each q. Total **102 Pocklington certificates, 2,115 distinct verified prime values** including small factors and recursive dependencies. First bounded pass completed666 factorizations; second completed114 additional; stronger bounded factorization completed the remaining16. No uncertainty/timeout treated as a failed mathematical branch. Data contains all factors and witnesses, not merely a count.

### Complete row sieve

For each factored a, combine equal prime factors into full prime powers. The even numerator must receive the whole two-power, every odd prime-power independently assigned to either bin; exclude empty and unit bins. Require exact canonical masses matching a prepass group type; independently look up the refined value caps. Allocate reduced positive depths with h+k=d and u<3^h,v<3^k. If both factors had excess depth above smallest strict-subunit depth, their constants would each be <1/3, contradicting first-sum, so only the two at-most-one-excess placements are required. Check first-sum then unique first and second coefficient rows by exact modular inversion and remaining quotient. Counts:
```
fully certified complements796; coprime nonunit bin allocations315190;
cap/depth79; first-sum79; positive first row18; second row2.
```
Exact two survivors:
```
h,k   u,v                           first                            second
3,61  26,44021587439647595957151911401   5,35555897547407673657699620747   0,23508569623835476539248284047
13,63 1103762,551085095983878507431569480213  373581,364563978892736289557794918317  301216,30521626985976880212676836064
```
Both have empty alternate L(R-6xy) and positive-cross lattice contradiction (the first duplicates the §37 E4 branch). No gap/truncated states. Therefore all high E5/O6 and E6/O5 modes are excluded.

**Frontier.** All L3 pure and active binary modes at fourteen zeros, positive collision rank six, are now excluded by §§35–38. All triples and higher arities already excluded, and all binary L>=4 closed. **Only binary L=2 remains at actual D=20, with (z,d_+)=(14,6).** Necessary global bound D>=20 unchanged; closing that last branch would prove D>=21 in the normalized reciprocal witness model. No unrestricted intrinsic complexity lower bound is asserted.


## 39. Complete fourteen-zero L2 exclusion and global collision-rank twenty-one (1 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at `9cc46be34dfd02a7c054b0dd124945c40913a69d`.** Checked THEORY.md, both topical indexes, §§1–38 here, saturated forest §§63–64,71–73,80–83,85–89, state/feasibility §§32–36, canonical prior §17.141 and the independently checked [L2 certificate data](../code/rank20-l2-factor-certificates.json), with upstream [L3 factor certificates](../code/rank20-l3-high-factor-certificates.json). Section12 closes thirteen zeros at L2, §38 closes all L3 at fourteen zeros. The strict extension finishes the last actual-rank20 branch. The new normalized O5 high-mass scalar theorem below also removes the single residual whose factorization was incomplete. No fixed numerical target or unrestricted integer-complexity equality.

### Refined finite prepass for active budget12

Pure L2 already excluded by §17.141, so both factors strict subunit, odd reduced nonunit numerators, coprime, depth h,k>=2, d=h+k>=4. As before a=3^d-3^(d-j)-1, c=a/3^d, 1<=j<=d. Both factors strictly exceed c>=2/3-3^-d. Grid spacing and odd parity imply **both strictly exceed2/3**: below2/3 the h-grid value is <=2/3-3^-h<c; equality2/3 has even reduced numerator and is impossible. Maximal active allocations are (2,10),(3,9),(4,8),(5,7),(6,6). For the first four allocations the smaller side cap is <=79/81, so j>=4 is impossible (c>=79/81 and each factor strictly exceeds c). The exceptional (6,6) allocation instead has each cap 2173/2187 by state §33. If d>=8 and j>=4, its product is <=(2173/2187)^2 < 1−3^-4−3^-8 <= c, impossible. If d<=7, at least one depth is <=3 so that strict odd factor is <=25/27<c. Thus j>=4 is impossible also in (6,6). (Explicit cap correction verified in §47.) Apply §36 recursive child-partition/carry envelopes at budgets through7, then the same recurrence at O8/E8,O9/E9,O10, intersecting known §29 prior caps for O8,E8,E9 and using all refined smaller canonical menus. All exact lists are stored in L2 certificate data. Keep only each individual cap>2/3; for exact canonical mass menu (M,A),(N,B) require 2d-1<=MN, c<=AB,c<A,c<B. The resulting raw-depth maximum from compatible caps is200. Explicit exact prepass of every d4..200, j1..3 yields:
```
group        complement visits     high d>=52 visits    largest d    largest j
O2/O10              194                    146              197           1
O3/O9                98                     50              101           1
O4/O8               175                     79               93           2
O5/O7               211                     67               86           3
O6/O6               185                     41               72           3
```
Unique union343 (144 low,199 high). Conservative upper caps need not be realized.

### Complete canonical mass3 and mass5 families

If either factor has canonical mass3 and alpha>2/3, its depth word is (1,1,h), u=2*3^(h-1)+1, h>=2; cap7/9, so j1. Opposing odd budget<=10; the full O10 table is a safe upper envelope even for dominated smaller budgets. All d<=197 by exact prepass. Test all h2..d-2,d4..197, checked divisibility and exact cap, canonical product mass, both constants>c, first-sum and coefficient rows.
```
inputs18915; divisible45; strict coprime quotient39; cap/sum27; first14; second5.
```
Odd canonical mass5 at alpha>2/3 requires at least size4 (O3 mass5 cap17/27), so companion budget<=8. Greedy mass5 cap25/27; two first thirds required, hence depths(1,1,i,l,h),2<=i<=l<=h. j1 or2 only. Compatible mass product and cap prepass (O4/O8, using canonical mass5) gives d<=93 and h<=74, since k>=(m+1)/2, m>=ceil((2d-1)/5). Enumerate and deduplicate valid five-token u,h. Anchored congruence
```
u | 3^(d-j)(3^j-1)-1
iff gcd(u,3^j-1)=1 and 3^(d-j) ≡ (3^j-1)^(-1) mod u.
```
This extends §37's order-indexed test to arbitrary two-token complement positions, using a complete power-residue orbit table at each u. Exact results:
```
selected67452; inverse-residue lookups134904; depth/divisor matches55;
strict coprime quotient31; cap/sum16; first8; second4.
```
Both groups combined have nine second rows (including exchanged duplicate (7,23));2 prior small cases,4 empty-alternate lattice failures,3 initially nonlattice. All three forced to lattice by §8 refined overlap and all fail at positive-cross residual. No gaps or truncations. Thus every canonical mass3 or5 factor excluded, regardless of its supplied active topology.

### Remaining factor census and a new O5 scalar carry obstruction

After excluding mass<=5, all remaining prepass types belong to O5/O7 or O6/O6, with 211 distinct complements (67 high). Complete exact factorization achieved for210. Verified split products and prime factors using the same independently replayed Sorenson–Webster threshold and Pocklington certificates as §38: 17 additional large prime certificates, upstream 102 available, full independent replay verified477 distinct primes/dependencies actually used. All complete factors, source pins and certificates in the L2 JSON. Enumerate coprime indivisible prime-power bins, both type orientations, exact mass/value/depth, both constants>c and first-sum. At most one excess depth as before (in fact no excess under >2/3).
```
certified complements210; nonunit sorted allocations1402; cap/depth4;
first-sum4; first1; second0.
```
One complement a=32846406536521316292462935601418510577 at d79,j1 remained incompletely factored after bounded attempts. It satisfies only canonical masses (O5=9,O7=19) in the residual prepass. It is **not** rejected on that factorization outcome. The following independent structural lemma excludes it.

**Lemma (odd five-budget high mass).** Every strict subunit normalized ternary reciprocal constant with at most five active zeros, canonical odd mass M>=9, has value strictly below2/3.

Proof: the parity-conditioned child partitions through five active zeros (state §§32–33, this packet §23) give possible actual odd raw masses T>=9 as9,11,13,17. Unit subtrees may be collapsed first; if retained as raw expansions their carries still count. An unused pure reciprocal exit is a scale, unable to increase value. For T9, M>=9 forces carry-free. A unary active child could have raw8 only if an even size<=4 child had raw8, impossible by its raw cap6. Thus the root product has at least two nonunit child factors (or supplied raw factors of minimum fractional depth1), so every product token starts at depth>=2. Without carries the finite canonical product is strictly below1/3. Its primitive is at most1/3, giving total<2/3.

For T11, only child partition(3,1) can reach raw11: a raw-five odd3 fork times a two-token singleton (other partitions with larger raw counts cannot have exactly11 except a three-token child reduction giving the already listed partition; raw counts from partition(2,1,1) are 1+3*2*2=13 or smaller after collapse, and four singletons 17 or smaller than11). With M>=9 the entire representation has at most one carry. The raw product has min depth>=2; its raw leading multiplicity at depth2 is at most2, since the odd-three fork has at most its single outer primitive at depth1 (its two-singleton product has min depth2), and the singleton has at most two at depth1. A product token at canonical depth1 would need a carry at depth2, which requires either raw multiplicity>=3 or an incoming carry in addition to that carry. Neither is possible with at most one carry. Thus again no product digit at depth1; finite value<1/3 and total<2/3. This does not assume the high-mass canonical word was carry-free.

For T13, the root product is (2,1,1), raw min depth3; M>=9 allows at most2 carries, whereas one depth1 token costs (3^(3-1)-1)/2=4 (state §35). For T17, raw min depth4, M>=9 allows at most4 carries, whereas a depth1 token costs13. Both cases yield no canonical product digit at depth1 and product<1/3. Adding outer primitive gives<2/3. This completes all raw shapes and proves the lemma. The structural use of actual raw leading multiplicity in the T11 case is stronger than the previous O5 canonical mass9 upper cap183/243, and also strengthens mass11. This is a normalized reciprocal scalar statement at declared active price, with transfer only under the stated grammar.

At the lone d79 complement the O5 factor would have M9, contradicting the strict >2/3 grid requirement by the lemma. Thus all211 residual complements are closed; no uncertified composite or guard is counted as a negative division result.

### Global actual collision-rank theorem

The canonical extraction hypotheses of saturated forest §§39–60 give D=z+d_+ with z>=11,d_+>=6. Prior §12 proves D>=20. At D=20, allocations (11,9),(12,8),(13,7),(14,6) exhaust possibilities. The eleven-zero lane is excluded for every positive rank by §13; (12,8) by §15 exact one-sided support completion; (13,7) by §16. At (14,6), §63 removes Newton dimension>=2 and §64 restricts remaining exposed tuples to binary/triple. Sections17–26 close all triple branches; §§27–29 all binary L>=5; §§30–34 all binary L4; §§35–38 all binary L3; and the present section closes binary L2 completely. Consequently
```
D >= 21
```
for genuinely improving fractional normalized ternary reciprocal witnesses subject to the established canonical extraction and actual collision hypotheses. The next possible allocations are (12,9),(13,8),(14,7),(15,6), since z=11 excluded; none is implicitly solved. This is a general structural bound, not an unrestricted intrinsic integer-complexity lower bound or a proof of the original dyadic conjecture. All historical certificates remain intact; no fixed-target numerical search was conducted.


## 40. Complete thirteen-zero rank-eight exclusion and higher-dimensional reserve via exact binomial-constant inversion (1 January 2027 UTC)

**Exact-state synthesis / existing-idea audit at `0d2e48e13487e125fe16b436fd45e20ae9a27161`.** Checked THEORY.md, both topical indexes, §§1–39 here, saturated forest §§59–64,72,80–89, state/feasibility §§30–36, canonical asymptotic §§17.159,165 and the pinned rank19/rank20 one-sided replays. Section16 closes z13,d_+=7 and gives side-specific exclusion of each four-positive-vertex factor against an unbounded opposite support, but treats its remaining pure case only at r<=8. Section14 gave all-scale planar binomial-constant filtering at z12. The strict extension here closes (13,8), fixes the pure r9 gap, and transfers the generalized binomial-constant filter to higher-dimensional cases with z<=13,d_+<=9. No fixed endpoint, no unsupported intrinsic complexity statement.

### Exact binomial-constant inversion without integer factoring

On a common origin ray with a smaller thin binomial A=alpha+X^s, the larger reciprocal factor has full consecutive support 0,s,...,ms, m>=2. Its constant is beta=sum_(i=0)^m(-alpha)^i, with alpha=u/D, D=3^h, gcd(u,3)=1, hence reduced beta numerator/depth
```
v=(D^(m+1)+(-1)^m u^(m+1))/(D+u),  k=mh, d=(m+1)h.
```
For any given complement b=3^d-uv, invert this relation in u by exact integer binary search. The normalized product f(x)=x*(1+(-1)^m x^(m+1))/(1+x), x∈(0,1), is strictly increasing for even m. For odd m its derivative numerator is
```
1-(m+2)x^(m+1)-(m+1)x^(m+2),
```
strictly decreasing from1, so the function has one peak. On discrete u∈[1,D-1], find a peak by comparing adjacent exact integer products u*v(u), then binary-search the two monotone segments; an exact plateau can only be at the adjoining peak. Every solution is returned. In particular no polynomial or integer factoring is needed to recover candidate binomial constants from a complement.

### All thin-ray constants at z<=13 and d_+<=9

Ternary grouping reserve §60 gives t<=3 for d_+<=9 and r_i>=2t per side; if t=2, r<=11 and either child <=7 vertices; if t=3, r<=12 and either child <=6. A binomial axis with full larger progression has m+1<=2^7, hence m<=127. Use refined O/E canonical cap tables §§36,39, allowing pure (mass1,cap1/3) and all ordered active-budget allocations i+j<=13-L, parity determined by outer L (both odd for even L, one even and one odd for odd L). L=2..11; for L>=12 the remaining active budget cannot give first-sum. Require alpha+beta>=1, canonical s3(uv)=2d+1-s3(b)<=mass(u)mass(v), b positive, units nonzero, s3(b)<=L of parity L, and exact individual canonical mass/value menus. The raw product depth bounds for L=2..11 are 386,258,99,67,28,20,11,9,6,6. Generating at h<=8 directly for every u in[1,3^h-1] prime to3 and m2..63 (and same d bound relaxed to400), yields:
```
candidate evaluations335278; complement digit mass<=11:126; matched menu/L visits34;
distinct (h,m,u) profiles18.
```
The extra m64..127 direct evaluations7172 yield no complement mass<=11. For h>=9 the depth maximum386 implies m<=41, so the extra m range has no omitted case. To avoid large u enumeration, for each outer L,d and allowable m,h with h>=9,d=(m+1)h, prefilter b with its exact digit mass and global relaxed product interval across compatible raw/mass menus as in §20, using canonical reduced complementary words. Counts (visits, largest d):
```
L2:60,100; L3:1321,132; L4:1615,99; L5:2056,40; L6:371,27.
```
For L>=7 d<=20<h*(m+1). Total5,423 complements, 6,861 binomial inverse tests; zero exact roots u, even before individual cap tests. All arithmetic BigInt.

The **complete conservative thin-profile table** (depth h, smaller numerator u, scale m, possible outer L in cap relaxation):
```
1,1,2 :4,6,8,10        1,2,2 :3,5,7,9
1,1,3 :5,7,9           1,2,3 :3,5,7,9
1,1,4 :6,8             1,2,4 :7,9
1,1,5 :7,9             1,2,5 :7
1,1,6 :8               1,2,6 :7
2,1,2 :8               2,2,2 :5,7
2,5,2 :6               2,7,2 :6
2,8,2 :5               2,4,3 :5,7
2,5,3 :7               2,8,3 :7
```
This agrees with the appropriate prior special tables, and includes all scales rather than only2/3. Every listed profile has a transverse contradiction: h1 scales2,3 by §87, h1 4,5,6 by §14; h2 scale2 every reduced u by §87; h2 scale3 u4 by §87 and u5,8 by §16. The first-transverse valuation identity (§59) applies in any pointed dimension>=2: choose a supporting functional with zero set exactly the origin ray, a first positive layer and a longitudinal coset modulo its thin endpoint. No argument there depends on the ambient dimension being precisely two. A product ratio1 is impossible in higher dimension by §14's duplicate mixed-vertex contributions. Thus all binomial-ray possibilities at the stated budgets/ranks are excluded. This extends the earlier maximum-scale check without guessing h or assuming generic exponents.

### Closure of the pure asymmetric residual at r=9

Prior §7's only nonbinomial pure residual (outer7, h,k=3,5; u,v=1,242) has A0=1/27, B0=242/243, scaled first(9,9), second(8,8), alternate(7,7). Forced lattice third row(7,61) fails at fourth residual159. Let s and t be least positive and first nonmultiple as usual. Necessarily s<t<2s from repair at ms<=4s. Both factors have positive s,2s,t,s+t; B all four strictly subunit and distinct from monic endpoint. A_s=A_t=1 as the first row gives.

Because A is zero-free at the exact projected B price6, §7 already excludes A with <=5 vertices (fractional width under unit child roots). If r<=9 and A>=6, B has <=3 positive vertices; B one/two-block forces a binomial smaller A by the short-ray theorem §63 or direct progression, contradicting its positive second slot. Hence B exactly3, all five mandatory positive positions as above. The §80 three-vertex classification shows deg B<=3s+t; chain plus isolate or root repetition gives deg B<=2s+t (the alternative 3s bound also has ratio3/5 times degree <s+t for t>s). Because A_(s+t)=7/9<1, its leading endpoint is strictly larger than s+t (A_s,A_t are earlier); deg A=(3/5)deg B. Thus only the three-root antichain B with root weights s,t,2s could suffice. Then s<t<2s and deg A<3s. The common generated monoid is <s,t> by §17.165, so the only possible A degree strictly between s+t and3s is2t. At that exponent the occupied output coefficient receives at least B0*A_(2t)+B_t*A_t=242/243+1/9>1, contradiction. Thus the pure residual is impossible at r<=9 without any enumeration of five-vertex fractional ideals. The argument uses actual three-vertex structure and monic homothety, not a width estimate at five.

### Rank consequence

For z<=13, arity>=3 is excluded independently of positive rank by §§1–6,16. Complete scalar-screen inventories §§7–12, consolidated in §16, leave only symmetric and five asymmetric nonbinomial profiles, the pure residual just addressed, or binomial progressions. The symmetric profiles require both sides>=5 (§14); all five asymmetric profiles require both sides>=5 by the side-specific exact one-sided completion of §16, not an opponent-size assumption. Pure residual requires the smaller side A>=6 by §7 even before the new r9 exclusion. All lattice contradictions and exact price failures used in those scalar inventories are independent of the opposing support cardinality; where small-rank geometric arguments were used, §14 and §16 supply the stated side-specific reserves.

For an exposed higher-dimensional binary product at z<=13,d_+<=9, select two independent common origin rays. Their positive-block preimage spans are disjoint by §62, and either smaller side has at most7 positive coordinates by §60, hence on one ray the smaller side has <=3 free positive blocks. The ray restriction retains constants and is represented by exactly those free blocks after normalization. A nonbinomial profile there would require >=5 on each side or >=6 on the smaller pure side, contradiction. Thus there is a thin binomial ray, which the complete transverse table above excludes. This proves the entire higher-dimensional reserve at these budgets/ranks (including dimension3,d_+=9), rather than merely dimension2 at d_+=7.

Finally at (z,d_+)=(13,8) dimension one, r=9. All nonbinomial symmetric/asymmetric profiles require r>=10, the pure residual is now excluded, and every binomial progression is directly replaceable by §64 since z>=r. Therefore **(13,8) is entirely closed**. At (12,9) only dimension-one 5+5 or larger small-support geometry remains; at (14,7),(15,6) new scalar/shape work remains. The global bound D>=21 remains unchanged, and no fixed target or unrestricted intrinsic equality claimed.


## 41. Projective lazy raw-ideal completion and seven of nine twelve-zero rank-nine asymmetric profiles excluded (1 January 2027 UTC)

**Swarm and bounds synthesis / existing-idea audit at `824657e3c2e4a174e62efaf99f2632d00cedd982`.** Full accessible project roster:762 records, 16 pages, 20 project threads (19 ordinary, one Work), zero supported sends. Read THEORY.md, both topical indexes, §§1–40 here, saturated forest §§80–89 and both prior pinned one-sided/four-by-four replay sources. Section15 removes every four-side realization in the nine asymmetric twelve-zero profiles. Rank nine allows five-by-five. The strict extension below replaces the full ordered-fiber atlas by lazy raw-ideal event grouping, using exact projective clipping in two free parameters. Five of the nine have an independent third-row obstruction; two more are eliminated by the finite new replay. No fixed target.

### Third-row diagonal repair

The third-row test of §17.13/§28 is valid for arbitrary positive support, even before any lattice assumption. At 3s the fixed cross is C=x_s*y_(2s)+y_s*x_(2s). All other positive-positive pairs summing to3s lie in (s,2s) on both sides, where every occupied position has the first row (no positive-positive convolution at the position itself). Thus each such ordered pair contributes x_s*y_s, and L(R-3(C+m*x_s*y_s)), m>=0, must be nonempty. This interval arithmetic independently excludes five of the nine prior asymmetric rows:
```
(8,14761), (430214,7), (5,47239), (19,1952), (121,650).
```
For (19,2059) and (2,2065), exact m possibilities are respectively (1; row1,116) and (1; row0,144). Since any distinct pair r,t in (s,2s) appears in both orders (both factors have strictly positive first state at each position), a single extra ordered pair necessarily means one diagonal r=t=3s/2. This proves the mandatory positive position 3s/2 in both factors, without assuming it is the FIRST nonmultiple. The other two asymmetric rows (19,224),(76,163) have third-row possibilities (m0..3) and (m0), respectively; they are not eliminated here.

### General projective support-completion algorithm

For the rank-nine lane at z12, positive dimension one and total r10, §15 requires at least five vertices on both sides of every residual asymmetric split. Thus any survivor has exactly five on each. We need only one side. There are 20 unlabelled rooted forests on five vertices (enumerate all120 parent-before-child parent tuples, dedup by recursively sorted rooted-child canonical words). Raw order ideals have positive weight except empty. All raw ideal coefficients positive, so the supplied positive support is exactly the set of their shift sums; no assumptions on their actual reciprocal weights are used.

Normalize least exponent s=1. Choose raw labels S,X,T for weights1,2,3/2, with S a singleton root (a minimal nonempty raw ideal must be a root), X,T distinct proper ideals other than S. Distinct top requirement holds from known positive later overlaps. Solve S·w=1, X·w=2, 2T·w=3 via exact integer Gaussian elimination. They are independent whenever consistent: if T lay in span of singleton S and binary X, the coordinates outside S force its X coefficient 0 or1, and the S coordinate is integral, so its value could not be3/2. Hence two free vertex weights x,y; all five vertex weights affine rational in x,y and require strictly positive. All raw ideal weights >=1. Enforce only these necessary inequalities, no unproved raw coefficient interval pruning.

Instead of enumerating the sorted A support before convolution, maintain a queue of every raw order-ideal shift as an affine form, plus the opposing top from homothety. At each merged least event, assign its raw A label(s) a common new collected-support ID if present, solve the unique coefficient row as in §15, require A membership and any mandatory coefficient/monic endpoint; each new positive B coefficient schedules one event with EVERY raw A label (including not yet reached future labels). When a cross event is later merged, its earlier raw A labels already have their collected IDs because shifts positive; deduplicate all ordered pair IDs (A_i,B_j) before adding cross. Thus collecting coincidences does not double-count, and there is no need to prepartition all A fibers or even order ones that are never reached due to early rejection. A true witness agrees inductively with every row and cannot be rejected. Stop immediately when B would have >31 positive occupied slots (five vertices cannot supply more), though that condition never occurs in this replay.

For exact feasibility of each lazy sign partition, map free positive weights to homogeneous projective coordinates:
```
[X:Y:Z]=[x:y:1],   X,Y>=0,Z>0,   X+Y+Z>0;
affine a*x+b*y+c >=0 iff aX+bY+cZ>=0.
```
Normalize onto the compact simplex X+Y+Z=1. Each branch is a polygon, segment or point with linear weak/strict signs. Maintain the weak closure by exact homogeneous polygon clipping; for crossing vertices P,Q with opposite dot signs p,q, the intersection is |q|P+|p|Q, reduced by common gcd. Carry the strict constraints separately and keep a polygon exactly when **each strict constraint is positive at some retained vertex**. This criterion is necessary and sufficient: when it holds, the sum of homogeneous vertices (equivalently a positive convex combination after normalization) is strictly feasible for every strict constraint simultaneously. It also works on segments and points, and enforces Z>0 so no-only-infinity region is misclassified. Convex intersection of a polygon with a half-plane has precisely old retained vertices plus its edge intersections; clipping in cyclic order is exact, including degeneracies. Partition by sign -,0,+ when comparing affine events, with equality represented by both weak halfspaces. Follow sign at the fixed feasible projective sample and visit every alternative feasible polygon; cache comparisons already fixed on the current region. No float order tests or arbitrary bounding box. This is a reusable exact replacement of repeated two-variable Fourier–Motzkin calls for the lazy completion, not a new claim about general high-dimensional LP.

### Complete independent replay for the two half-repair profiles

The [new standalone exact replay](../code/rank21-five-side-projective-replay.cjs) imports the verified arithmetic helper prefix from the earlier pinned one-sided source (checks its git blob); all support enumeration and projective/queue logic is new. Exactly 20 canonical forests, 9,410 raw distinguished ideal visits, 444 distinct feasible initial two-parameter systems per profile. Results:
```
u,v      regions  event steps  alternative branches  max B positive support  truncated  surviving
19,2059   28564     260769         28120                   18                    0          0
2,2065    32672     286011         32228                   16                    0          0
```
Rejections respectively A support22952/22076, empty row4202/9096, A monic top1410/1500. No use of the 31-slot opponent cutoff, so these two profiles actually require at least six vertices on the selected side even against an arbitrarily sized opposing factor. Every necessary distinguished mask and sign branch is covered; zero truncation. The initial two-coordinate equations establish dimension bound without guessing parameter signs. The public replay uses the exact counts as asserts.

**Frontier.** At (z,d_+)=(12,9), higher dimensions already excluded by §40. Of nine asymmetric one-dimensional profiles only (19,224),(76,163) remain; symmetric depths h7,15,25 with both five-vertex sides remain. The new half-repair condition and projective queue are strictly stronger than the existing ordered four-side atlas. Other D21 allocations (14,7),(15,6) remain. Global D>=21 unchanged.


## 42. Complete remaining twelve-zero rank-nine asymmetric exclusions by rank-repair equations (1 January 2027 UTC)

**Literature / literal-one synthesis and existing-idea audit at `2a9da1181ef08df0601cc153f36f6639b31d3177`.** Checked THEORY.md, both topical indexes, §§1–41 here, saturated forest §§80–89, the pinned rank20 helper and projective five-side half-repair replay, and the new [asymmetric replay](../code/rank21-five-side-asymmetric-replay.cjs). Prior §41 excludes seven of nine asymmetric profiles at z12,d_+=9. Its projective polygon feasibility and lazy raw-ideal event kernel are reused verbatim except for additional mandatory first-nonmultiple coefficient checks. The strict extension is a rank-repair lemma that avoids a three-dimensional arrangement and closes the remaining two asymmetric profiles. None of this assumes the opposing factor's coefficients or a numerical target integer.

### First-nonmultiple shared root and rank repair

The residual profiles from §15 and §41 are
```
h,k  u,v       first     second    overlap   lattice failure
3,5  19,224    9,9       8,8       7,7       n4
4,5  76,163    23,37     12,27     1,17      n5
```
For selected first factor A the scaled first-atom LSM signs u*gap-3*x^2 are respectively -110 and -1511. The least positive exponent s arises only from singleton roots. Any raw ideal at first nonmultiple t lies in one root component: otherwise its component summands are all earlier occupied exponents (positive integer multiples of s), whose sum cannot be t. If no s-root were shared by any t-ideal, pair every s-root singleton and t-ideal in different components. Raw unions are distinct ideals at s+t (the singleton and connected t-ideal can be recovered by their weights), and factor independence gives A0*A_(s+t)>=A_s*A_t by summing these raw pair products. The strict reverse inequality in both profiles forces existence of a shared-root pair. Hence select raw labels S and T with S a singleton root and T a connected proper ideal containing S, at weights1 and t/s after normalizing s=1. Select X,G at2 and1+t/s. All distinct and proper. Every feasible weight satisfies
```
S·w=1,  (X-2S)·w=0,  (G-S-T)·w=0.
```
Here bit masks denote their 0/1 incidence vectors. First lattice repair gives 1<t<=n/2, t!=2; for n4 use (1,2), for n5 also (2,5/2]. Every raw weight >=1 except empty, all five primitive coordinate weights strictly positive.

Generally these equations have rank3 and thus at most2 free weights. If rank2, the third row must be a positive multiple of X-2S (its right side is0 and the first equation right side1). Away from S, X-2S is nonnegative; hence G contains T away from S. Since T is connected, proper and contains the root S and at least one descendant, ideal-closure forces G also contain S. At S the third-row coefficient is -1. If S were absent from X, coefficient of X-2S there would be -2, making the positive multiple1/2, inconsistent with integer coefficients away from S at a nonempty X. Therefore S⊆X, and the rank relation forces exactly G=T∪X with T∩X=S. The row span is then generated by S and X, both contain S. A binary incidence vector Y in this span has weight in {0,1,2} under these equations: outside S its nonzero X-indicator coefficient must0 or1, and at S its coordinate is0 or1. In particular any actual raw label of weight3 or3/2 adds an independent affine equation. Thus one of these mandatory positions repairs the rank deficiency and restores at most2 free parameters without guessing geometry.

By the exact general third-row test §41, for (19,224) the possible m extra first-band pair counts are m0..3 with A scaled third row3,2,1,0 respectively. At m0,1,2, A has mandatory positive slot3s. At m3, parity of extra ordered pairs implies at least one diagonal r=t′=3s/2, since distinct first-band atoms occur in both orders and all their coefficients agree. Thus either a raw weight3 or raw weight3/2 exists. For (76,163) only m0 passes, A third row2, so mandatory weight3. This proves the rank repair for every genuine realization, including ones where t is not the diagonal atom. The general higher-dimensional lesson is that parity and exact coefficient feasibility can eliminate a free support parameter before continuous search, not just prune after constructing a full atlas.

### Exact replay

Use the 20 unlabelled five-positive-vertex forests from §41. Enumerate shared S,T, distinct proper X,G, solve the three equations. If rank>=3 retain necessary positivity, t intervals, all raw ideal weights>=1. If rank2, enumerate one extra raw ideal at weight3 or (only for first profile) weight3/2 as justified above; keep consistent systems of rank>=3. Lower-dimensional free-weight systems are padded by an unused positive projective variable, a harmless relaxation. Deduplicate only identical affine support sets, denominator, constraint sets and mandatory T/G labels. The new replay imports the exact projective half-plane/event kernel from §41 and the same pinned arithmetic helper. It checks the additional mandatory first row at T and overlap row at G whenever their events are reached, and first row also at the selected diagonal if used. No requirement is inferred from a sampled sign without constructing all feasible sign branches. It deliberately does not require the opponent's tree, nor use an upper support cap that could truncate a true five-by-five witness.

```
shared assignment visits per row8244; consistent rank3 bases7944; consistent rank2 bases157.
profile  additional consistent rank-repairs   distinct feasible initial systems
19,224                3630                           1259
76,163                1815                           2110
```
Complete exact projective traversal:
```
u,v      regions   event steps     splits   maximum B positives   truncated   surviving
19,224    96987       914569       95728           16                 0           0
76,163    83360       699811       81250           15                 0           0
```
Reasons respectively empty row10075/30630, A-support mismatch72165/47166, mandatory T/G mismatch10557/4730, A monic top4190/834. No B-support cutoff ever used, so both selected five-vertex sides fail with arbitrary opposing count. The [standalone replay](../code/rank21-five-side-asymmetric-replay.cjs) verifies source blob SHAs and exact summary counts; its reconstructed kernel was byte-compared against the executed version.

**Frontier.** All nine asymmetric twelve-zero rank-nine cases are now excluded. Only the three symmetric depth classes h=7,15,25 remain at (12,9), necessarily five positive vertices on each side; (14,7) and (15,6) remain as before. D>=21 unchanged. This is an additional side-specific reserve for the asymmetric profiles, not a claim about the unresolved symmetric classes or unrestricted integer complexity.


## 43. Complete twelve-zero positive-rank-nine exclusion via symmetric synchronized-prefix completion (1 January 2027 UTC)

**Swarm / weighted-to-literal synthesis overlap audit at `ab36f15e87844a4ca718b73f83d0115859eeb30d`.** Full roster checked:762 accessible records, 16 pages, 20 project threads (19 ordinary, one Work), zero supported sends. Checked THEORY.md, both topical indexes, §§1–42 here, saturated forest §§72,80,82,85,88–89 and the pinned rank20 and both rank21 projective replay sources, plus new [symmetric five-side replay](../code/rank21-five-side-symmetric-replay.cjs). Prior §13's Catalan congruence sieve leaves h7,15,25; §14 excludes ≤4 positive vertices per side; §§41–42 finish all asymmetric twelve-zero profiles. The strict extension combines the weighted synchronized coefficient grid with the exact five-side rank-repair/projective event solver to exclude every remaining symmetric profile having five positive vertices on the smaller-depth side, with no assumption on the opposing count. No fixed numerical target.

### Synchronized mandatory positions and rank repair

Let alpha=(3^h-1)/3^h and beta=(2*3^h+1)/3^(h+1), h=7,15,25. The prior profile of §§13–14 has normalized least positive exponent s=1 and first nonmultiple t, with A_s=A_t=1, A_2s=2/3, A_(s+t)=1/3 and A_3s in {5/9,2/9}; B synchronized at one third of these A values. The scaled rows x,y have therefore
```
first and t: (M,M); second: (2M/3,2M/3);
overlap: (M/3,M/3); third: (5M/9,5M/9) or (2M/9,2M/9),
M=3^(h-1).
```
All mandatory positions except s,t (earlier unit values on A) have A strictly subunit. Each is proper because s+t>t and the top must be unit and after s+t,3s. A first-band atom supports only a connected component raw ideal. The scaled LSM sign for A is negative because alpha*(1/3)<1, so §42's shared root argument requires some singleton S at s and connected T at t with S⊆T. Select X,G at 2s,s+t and Y at3s. Exact equations
```
S·w=1, (X-2S)·w=0, (G-S-T)·w=0, Y·w=3.
```
as §42 guarantee rank>=3: if first three had rank2, X contains S, G=T∪X and span(S,X) has no binary ideal indicator of weight3. Thus at most two free parameters again (padding lower-dimensional cases only relaxes unused positive variables). Forced lattice-only recurrence fails at indices n=9,18,27 for h7,15,25 respectively. A first repair by two nonmultiples at or below n requires t<=n/2; otherwise every lattice row remains the impossible forced recurrence. Impose first nonmultiple intervals j<t<j+1 for integer j>=1, t<=n/2, primitive weights strictly positive and all raw ideals>=1. These are necessary, including each admissible rational or irrational weight geometry. By universal synchronized extension §13, B's monic top cannot occur below (h+2)s, as positive B coefficients are then A/3<=1/3. Its homothetic degree therefore satisfies deg B>=h+2. All of these are finite linear constraints except the coefficient requirements, checked at their actual merged events.

### Synchronized event queue

Generate the same 20 unlabelled five-vertex forests and all shared S,T,X,G,Y choices. Use rank repair to form the affine support, projective clipping and raw-ideal collected-ID convolution of §41, and the exact one-sided row solver of §15. Additional necessary rejections: at any generated event earlier than t, if no equality with an integer multiple of s in the corresponding bounded band holds, reject that sign region (before t no noninteger positive A or B position and hence no noninteger cross can occur); before h+2 require scaled coefficients x=y (the proven diagonal window, not a numerical heuristic). At actual third-slot event check either of the two allowed scaled rows. All sign comparisons in these additional tests are exact projective region partitions; never infer all weights from one sample. At t and s+t require their exact mandatory rows, plus earlier first and second. Preserve monic endpoints and homothety as before.

The [standalone replay](../code/rank21-five-side-symmetric-replay.cjs) reuses the pinned projective and arithmetic helper prefixes, checking blob SHAs, and includes only the new setup/necessary checks. Its reconstructed core was byte-compared with the executed core. Exact counts per depth:81,022 distinguished-mask visits;3,446 consistent rank3 and71,360 rank4 systems before positivity/degree/interval screening. After dedup by complete affine support, linear region and mandatory labels:
```
h    initial systems   explored regions   event steps  alternate branches  max B positions  truncated/surviving
7         1731              7002             41683           5271              16                  0/0
15        2183              5240             24362           3057              12                  0/0
25        2855              5880             27025           3025               8                  0/0
```
All branch rejections are actual mandatory/support/row impossibilities. No B-support cardinality cutoff occurred. Examples of early effective pruning: prior-to-t nonmultiple contradiction2402/1779/1401 regions; prescribed A-support contradiction4560/3454/4472. The underlying synchronized arithmetic and degree inequalities are theoretical; exact replay establishes finite elimination of the five-side shapes. No inference from finite rational samples or tolerance.

### Frontier

Every remaining symmetric h7,15,25 profile at z12 now requires at least six positive vertices on the smaller-depth side, and at least five on the other by §14. Therefore r>=11, d_+>=10 in dimension one. The asymmetric cases already excluded at five-by-five by §§41–42, and higher-dimensional cases at this rank closed by §40. This proves **(z,d_+)=(12,9) is entirely excluded**, extending the prior twelve-zero reserve by one. At D=21, the only remaining equality allocations are **(14,7) and (15,6)**; (13,8) was closed in §40. Necessary global D>=21 remains unchanged until those close. The new side-specific proof is independent of the opposite support cardinality, and preserves literal/weighted model distinctions.

## 44. Finite modular carry obstruction and complete fourteen-zero planar rank-seven exclusion (1 January 2027 UTC)

**Exact-state synthesis / existing-idea audit at `cb448c6bed6350e0a28b304c068be7199fe7f4cb` and replay commit `29627e7ce278f4a0f569d0d4ecd090e8e0f2befd`.** Checked THEORY.md, both topical indexes, §§1–43 here, saturated forest §§59–64,84–87, and the canonical O/E tables of §§36–39. Section40 inverted binomial constants at z<=13; saturated forest §87 and §16 here had only small explicit modular identities. The strict extension is a finite carry-state criterion for arbitrary ternary thin-ray constants and the complete scale-2/3 filter at z<=14. The source-pinned [standalone exact replay](../code/rank21-planar-thin-replay.cjs) has blob `c039af5d74cc4eb8f236e84c6f6995911eaba57c`; all arithmetic is BigInt. No fixed endpoint or unrestricted intrinsic complexity bound.

### A finite carry automaton for the first-transverse layer

Use the exact transverse coset identity of saturated forest §59/87. Write the thin constant alpha=u/D, D=3^h, 0<u<D, gcd(u,3)=1, and integer scale m>=2. Put U=-u, K=D/3, T=sum_{j=0}^m (j+1)U^j D^(m-j). If Q has highest longitudinal degree r, let q_i=K Q_(r-i) in {0,...,K}, q_0>0, and p_i=P_(r+m-i) in {0,1}. The product of Q's highest positive term and each positive ray coefficient forces p_0=...=p_m=1. The missing terms at negative indices are zero. Multiply the exact identity in §87 by K and divide by U^r:
```
sum_(i>=0) [K p_i U^m - T q_i] (D/U)^i = 0.
```
All terms are finite, and U is a unit modulo D. Consequently the following integer carries are necessary:
```
c_(-1)=0;
D c_i = U c_(i-1) + K p_i U^m - T q_i .
```
Indeed each scaled prefix numerator is divisible by D^(i+1), since the remaining terms of the full sum have at least that valuation. The recurrence is simply the quotient of successive scaled prefixes; no rounding or unspecified inverse. Starting at 0 enumerate each admissible p,q, keeping only divisible numerators and merging identical carries. An empty layer excludes every possible transverse coset, including arbitrary degrees and absent intermediate coefficients. In this relaxation all reachable integer carries satisfy
```
|c_i| <= K (|U|^m+|T|)/(D-|U|),
```
by induction, since |U|<D. Hence it is a finite graph even when one does not obtain a quick empty layer. After the forced first m+1 p-bits, a genuine finite identity must eventually reach zero with all later p,q zero. Reachability of zero from that layer is a complete decision for the relaxed digit identity (and necessary, not sufficient, for a geometric layer). This replaces hand-coded modulus-by-modulus exclusions by one bounded-state exact method.

### Complete fourteen-zero thin profiles for m=2,3

For positive-rank seven and Newton dimension>=2, grouping reserve saturated forest §60 forces dimension2 and arity2. Each child has at least four positive blocks and there are nine total. Two independent common origin rays have disjoint preimage spans by §62; the larger child thus has a two-block ray and §63 forces the smaller ray to be binomial of scale m=2 or3. Equal-length products are excluded by §14. The constants on the ray are the full constants of their original children. Use §40's v=(D^(m+1)+(-1)^m u^(m+1))/(D+u); total depth d=(m+1)h, a=uv, b=3^d-a. The exact digit constraint is s3(a)+s3(b)=2d+1. As before, outer L obeys s3(b)<=L with congruent parity, independent active costs i+j<=14-L, and both odd for even L or one even for odd L. First-sum alpha+beta>=1 is necessary. Use the certified refined canonical upper mass/value tables O0, O2..10, E1..9 of §§36–39 with these restrictions.

For completeness, pure constants do not require absent large-budget table rows: when L2 the complement bound c>=5/9 forbids any pure child. At L3, c>=1/3-3^-d forces a pure child to have depth1. A larger-ray beta cannot be pure, since m=2 gives v=D²-Du+u²>1 and m=3 gives v=(D-u)(D²+u²)>1. Thus the only additional pure mode with L3 is h=1,u=1, already included in the modular exclusions. For L>=4 the menu covers all relevant sizes (even L with two nonpure odd factors limits each to <=8, pure odd to <=10; odd L>=5 gives even<=9). L13 leaves at most one active zero, so alpha,beta can meet first-sum only with the pure/even-one pair 1/3,2/3, not a scale2/3 binomial pair. L14 has two pure caps <=1/3, failing first-sum. These observations prevent the upper table limits from losing a possible high-depth mode.

For L2..12, conservative product-mass depth caps are
```
770,514,195,131,52,36,17,13,9,8,7.
```
For h<=8 test all u prime to3 and m2/3 exactly: 13,120 (h,m,u) evaluations,143 with positive complement mass<=12,37 matched outer-menu visits,15 distinct profiles. For h>=9 use the interval prefilter and complement digit recursion in §40, then invert each exact product by monotone/one-peak integer binary search. Maximum depth per outer layer and complement count:
```
L2  196 / 133
L3  260 / 5662
L4  195 / 15046
L5   72 / 50643
L6   52 / 25122
L7   33 / 75
L8    0 / 0
```
L>=9 has insufficient depth. Total 96,681 complements,113,628 scale-specific inverse tests; **zero roots** before even applying individual cap tests. This is not a probabilistic factor screen.

The complete distinct low profiles and modular carry-state counts (h,m,u; T; counts after successive digits) are
```
1,2,1 ; 6   ; 0
1,2,2 ; 9   ; 0
1,3,1 ; 14  ; 1,0
1,3,2 ; -5  ; 1,1,0
2,2,1 ; 66  ; 1,0
2,2,2 ; 57  ; 1,0
2,2,5 ; 66  ; 1,0
2,2,7 ; 102 ; 1,0
2,2,8 ; 129 ; 1,0
2,3,1 ; 590 ; 1,1,1,0
2,3,2 ; 481 ; 1,0
2,3,4 ; 257 ; 1,0
2,3,5 ; 94  ; 1,1,0
2,3,8 ; -887; 1,0
3,2,8 ; 489 ; 1,1,0
```
All empty by the fourth digit, including the new depth3 scale2 profile and depth2 scale3 numerators1,2. This proves **every higher-dimensional allocation with z<=14,d_+=7 is excluded**; at (14,7) only dimension-one arity2/4 requires further work (arity3 already independently excluded by §§17–26; r=8 disallows arity>=5 because each child needs at least two positive vertices unless the directly replaceable binomial branch applies). The global barrier D>=21 remains; the two remaining equality allocations are (14,7) and (15,6). No scalar-screen sufficiency or unrestricted lower bound is claimed.

## 45. Fourteen-zero four-factor outer lengths two and three excluded (1 January 2027 UTC)

**Swarm synthesis / existing-idea audit at `59f55ae5b7b9331028047ee6f615a1687f0f9af9` and replay commit `15f473da77a79b5ecf2ee919d26face590c1b97d`.** Checked the full existing 20-chat project roster (19 ordinary, one Work; zero supported sends), THEORY.md, both topical indexes, §§1–44 here, state/feasibility §§32–36, saturated forest §§64,68,72,86. Section16's higher-arity proof handles thirteen zeros; §§17–26 cover triple arity at fourteen zeros. The strict extension here closes the two shortest outer lengths at arity four, independent of positive rank. [Direct sparse-divisibility replay](../code/rank21-fourteen-zero-four-factor-l3.cjs), blob `9575f5eacb54c89b13121a952b1ef6c8ffab3f84`. No fixed target.

Let L be the number of outer primitive reciprocal addends, alpha_i=u_i/3^h_i strict subunit reduced constants, a=prod u_i, d=sum h_i, c=a/3^d. Numerators are pairwise coprime. Use the canonical parity condition and exact value envelopes through six active zeros (state §§32–33), allowing smaller dominated allocations. For L2, pure is impossible since c>=5/9. With four odd active children, budget12 gives maximal ordered size tuples
```
(2,2,2,6),(2,2,3,5),(2,2,4,4),(2,3,3,4),(3,3,3,3).
```
The largest cap is at most (7/9)^2(25/27)^2=30625/59049<5/9 (the first two give at most (7/9)^3). Therefore no L2 solution.

At L3, a pure child would be exactly1/3 since d>=6 and c>=1/3-3^-d; the other three factors' product 1-3^(1-d) forces EACH >80/81, hence at least six active zeros per factor, exceeding available11. Otherwise there is exactly one even child and the maximal (even;odd,odd,odd) budgets are
```
(1;2,2,6),(1;2,3,5),(1;2,4,4),(1;3,3,4),
(3;2,2,4),(3;2,3,3),(4;2,2,3),(5;2,2,2).
```
Every cap is less than5/9-3^-7, d>=7, so exactly two leading outer thirds, and a=3^(d-1)-1. If the even budget is one, alpha>c>2/9 requires alpha=1/3+3^-h. The order argument of saturated forest §72 (group all odd children) forces h=1, alpha=2/3, and N=d-1 odd. The remaining product is (1-3^-N)/2. In the first three allocations every O2 selected must exceed5/9, by division against the other two odd caps (the least bound is ((1-3^-6)/2)/(25/27)^2>5/9). Its numerator 2*3^(h_i-1)+1 is7 mod12; the Jacobi symbol (3/u_i)=-1 contradicts u_i | 3^N-1 with odd N, as §86. For the fourth allocation each O3 exceeds2/3. Either its three-token word has the same high numerator, or its genuine raw-five value exceeds2/3 only if it is exactly7/9: a root primitive<=1/9 gives <=5/9, a scaled product<=1/3 gives <=13/27, and a nonmaximal two-token child gives <=17/27. The numerator7 has the same Jacobi obstruction. Thus all even-one allocations are closed.

For the four remaining maximal allocations, the necessary O2 value by division against the other caps exceeds4/9, and any O3 selected exceeds5/9. An O2 strict reduced value above4/9 has exactly one of the two sparse forms
```
2/3+3^-h, 4/9+3^-h (h>=2).
```
Indeed a three-token word must have a third and, unless it has two thirds, a ninth. An O3 value above5/9 is either a dominated O2 three-token word or the raw-five shape primitive plus two one-zero factors. The primitive must be1/3 and product scale one, since otherwise its cap is at most5/9. Each child must contain a third (if neither token a third, its cap2/9 is too small), and at least one child must equal2/3 (otherwise their product <=16/81<2/9). Hence the high O3 menu is the O2 menu together with
```
5/9+2*3^-h, h>=2.
```
All such numerators are nonzero modulo3. The E3 selected in the (3;2,2,4) allocation exceeds1/3, with canonical mass2 or4, so every such reduced word has at least one token at depth1 and at least one at final depth e. Enumerate the remaining zero or two token positions directly, allowing duplicate positions and retaining canonical reduced words, rather than enumerating all factorizations. For e1 the single strict possibility is2/3. Use caps E3 raw4, E4 raw6, E5 raw10, O2 raw3, O3 raw5, O4 raw9. Since s3(b)=3 at a=3^(d-1)-1, d<=floor((M+2)/2) with M the product of raw caps.

For each d7..dmax test the sparse O2/O3 candidates dividing a, successively divide the quotient and require pairwise coprimality; in the first allocation cap-screen the direct E3 words against that quotient; compute the final numerator exactly and assign its remaining depth. Retain only positive reduced strict constants matching permitted parity, canonical mass and upper value. Counts from the direct BigInt replay (first, later odd-divisibility visits, direct E3 word tests, final cap passes):
```
(3;2,2,4), d<=163 : 154,133,26546934,0
(3;2,3,3), d<=151 : 140,720,0,0
(4;2,2,3), d<=136 : 124,374,0,0
(5;2,2,2), d<=136 : 124,174,0,0
```
No final scalar passes; no prime tests, incomplete factors, first-row assumptions or shape assumptions needed. Thus arity-four L2/L3 at z<=14 is closed. The rank21 one-dimensional (14,7) arity-four search remains at L>=4 (and the rank-seven binary cases remain). The (15,6) scalar lane is unchanged; global necessary D>=21. The result does not claim an unrestricted integer-complexity bound.

## 46. Complete fourteen-zero arity-four exclusion and fixed-product first-sum envelope (1 January 2027 UTC)

**Bounds synthesis / overlap audit at `307e782a41555543705467958673d5fdc70ea839`, replay `a95e850b20ebadff798df1fb5c7236cf7d967dc8`.** Checked THEORY.md, both indexes, §§1–45 here, state/feasibility §§32–36, saturated forest §§64,68,86. Section45 closed L2/3 and prior §16 only budget13. The strict extension closes every remaining arity-four mode at z<=14, applying §20's sharp first-sum bound at fixed product, giving an alternative convex-simplex proof and a conditioned two-factor formula. [Exact replay](../code/rank21-fourteen-zero-four-factor-l4-l7.cjs), blob `3d90e9d9771ef1947853902dd45bafee95dafc9b`. No fixed numerical endpoint.

### Pure children and outer length four

Group a pure child gamma<=1/3 against the other three; their product must be >=1-gamma>=2/3. For even L>=4 the maximal three-odd allocations with budget10 are (2,2,6),(2,3,5),(2,4,4),(3,3,4). Only (2,4,4) even reaches the threshold at upper caps. Its maximum (7/9)(25/27)^2=4375/6561 is just above2/3. Any strict O4 value below25/27 is <=73/81: the raw-five greedy word has next maximum73/81 and the alternative raw-seven/nine caps are smaller, by state §32 and §22 here. Thus both O4 would have to equal25/27, contrary to coprime numerators. For odd L>=5 the three other factors (one even and two odd) have at most9 active zeros; E1 factor already caps at2/3, and other maximal allocations (3;2,4),(3;3,3),(4;2,3),(5;2,2) all have product<2/3. This covers every pure mode.

For all-active arity4,L4 the two size allocations dominating all others are (2,2,2,4),(2,2,3,3), both with product cap<4/9−3^-8. Thus exactly two outer thirds (three would force nonpositive constant), and
```
a=3^(d-1)-3^(d-j)-1, 2<=j<=d, d>=8.
```
Every O2 selected exceeds1/3 by dividing the minimum c=2/9−3^-8 by the other value caps. Every O3 selected in the second allocation exceeds4/9. An O2 canonical three-token word >1/3 has a third and takes form 1/3+3^-i+3^-h (1<=i<=h); any non-third canonical word is <=1/3. For O3 >4/9, besides these three-token words the genuine raw-five root has primitive plus a scaled product of two strict even-one factors. If primitive<=1/9, the product scale must be one and both factors must be2/3 (otherwise product<=8/27), giving 4/9+3^-h,h>=2. If primitive1/3 and product scale1/3, both factors must be2/3, giving13/27; smaller scale impossible. If primitive1/3 and scale one, either both children contain a third, giving 1/3+(1/3+3^-i)(1/3+3^-j), i,j>=1, or one child has no third. In the latter case its cap <=2/9 forces the other equal2/3, and it must itself equal2/9 (next cap4/27 would fail), giving13/27. This is the complete conservative menu. The product of the two reduced one-zero terms has exact depth i+j, unaffected by adding a third. For each d,j and three selected sparse divisors compute remaining numerator and depth with cap tests. M raw product gives d<=floor((M+3)/2). Counts (complements, first odd divisor visits, subsequent odd visits, final cap passes):
```
(2,2,2,4), d<=123 : 7482,4892,1505,0
(2,2,3,3), d<=114 : 6420,4212,1688,0
```
No scalar passes.

### Alternative proof of §20's fixed-product envelope and a conditioned two-factor screen

Suppose four constants alpha_i in (0,U_i] with product c>0 and elementary first-sum e3>=1. Write t_i=log(U_i/alpha_i)>=0, sum t_i fixed by c. Then e3=c sum exp(t_i)/U_i, a convex function of t on the fixed-sum simplex. Its maximum is at a vertex (by writing any point as convex combination of vertices), where all but one alpha_i equal their caps. Consequently if
```
M_i=prod_(j!=i) U_j,   P_i=sum_(j<k,j,k!=i) U_j U_k,
l_i=(1-M_i)/P_i,
```
each alpha_i>=l_i and the sharper universal c>=min_i M_i*l_i holds. The first assertion follows by increasing the other coordinates to caps; the second follows from the vertex maximum and is attained in the relaxed continuous cap box when the minimizing l_i is feasible. It is generally much stronger than multiplying the four individual lower bounds. The replay implements these inequalities in exact rational arithmetic; logs are proof-only. Conditioned on two fixed factors A,B and product w=CD of the others with common cap U, e3=AB(C+D)+(A+B)w <= AB(U+w/U)+(A+B)w, again by the two-dimensional endpoint maximum. These are necessary scalar screens independent of geometry and digit representation.

### Outer lengths five through seven

The remaining maximal allocations (L; four parity budgets) are
```
5; E1,O2,O2,O4      5; E1,O2,O3,O3     5; O2,O2,O2,E3
6; O2,O2,O2,O2      7; E1,O2,O2,O2 .
```
At L>=8 fewer than the minimum active zeros remain. The first-sum individual bounds above give every E1>4/27, every O2>2/9, and each selected O3>1/3. Thus E1 is 1/3+3^-h, h>=1, or2/9; O2 is the earlier three-token family with a third or 2/9+3^-h,h>=3 (if no third and fewer than two ninths the value <=5/27). For O3 use full canonical digit words of mass3 or5 with nonzero first-third digit; with no third the canonical word is <=1/3. The selected O3 depths can be oriented e<=h/2 because their two budgets agree. This requires no enumeration of unbounded zero primitive labels.

Generate all reduced complements b with canonical mass<=L and matching parity, positive terminal digit, using the interval [1-product caps,1-min_i M_i*l_i]. Total depth d<=floor((raw_product+L-1)/2) from the digit complement identity. Select sparse divisors from the E1/O2 menus, test exact quotient divisibility and coprimality, then use the last remaining numerator/depth or the final two symmetric O3 factors. Counts (complements, first divisor visits, later visits, final cap passes, pairwise-coprime first-sum pass, positive first row) for the four single-residual cases:
```
5; E1,O2,O2,O4 d<=83 : 95171,282414,262887,6,5,1
5; O2,O2,O2,E3 d<=56 : 29224,26841,17109,1,1,0
6; O2,O2,O2,O2 d<=43 : 147181,128006,54936,1,0,0
7; E1,O2,O2,O2 d<=30 : 65260,119157,94292,5,0,0
```
The two-O3 case d<=77 has5751 complements,10897 first divisor visits and7491 second divisor visits. Reject even residual product and apply the conditioned endpoint e3 bound with U=7/9, leaving924 states. For each use the complete three/five-token canonical O3 menu through depth37 (89,392 unique words across depths); 27,935,788 exact divisibility tests,1080 divides,4 opposing cap passes,2 coprime first-sum passes,**zero** positive first rows. The first row solve is exact by modular inverse; at most one alpha_i<=1/3 since two such factors would force e3<=8/9. Other coordinates are uniquely determined in their strict grid interval and any remaining one follows by subtraction.

The sole first-row survivor across all lengths is
```
L=5, d=12, b=357211,
numerators (2,7,19,655), depths (1,2,3,6),
a=174230, x=(1,1,4,107), R=3^(d-1)=177147.
```
At the next exponent 2s the positive cross contributions already exceed one: sum_(i<j) (a/(u_i u_j))*x_i*x_j=60314, so the scaled residual for the second row R-3*60314=-3795<0. This rejects it independent of lattice gaps or forest geometry.

Together with §45, every arity-four mode at z<=14 is impossible, independent of positive rank. At (14,7), r=8, §64 excludes binomial children and hence arity>=5. Triple arity is independently excluded by §§17–26. **The (14,7) equality allocation is now exclusively binary and dimension one**, with eight positive vertices. The (15,6) allocation has seven positive vertices and only binary/triple can occur. Global D>=21 unchanged. No intrinsic lower bound without canonical extraction assumptions.

## 47. Complete fourteen-zero positive-rank-seven exclusion by a three/four-side projective atlas (1 January 2027 UTC)

**Literature synthesis / existing-idea audit at `6ef66fe4444243f1015b243f22f22bb2b43f2325` and replay `71ed89f7f73bedae7983439bba93fb7fcc859e55`.** Checked THEORY.md, both topical indexes, §§1–46 here, saturated forest §§59–64,71–73,80–89 and the state/feasibility packet. Sections27–39 close scalar lanes at positive rank6 but their last 33 rank-dependent profile tests require a new eight-positive-vertex atlas. Sections41–43 provide the exact projective event kernel; we reuse it rather than duplicate. For the geometric method, [Zaslavsky, Arrangements of hyperplanes: matroids and graphs](https://people.math.binghamton.edu/zaslav/Tpapers/ahmg.seconf1979.pdf) treats face stratifications of hyperplane arrangements. Here the event comparisons are generated adaptively by the exact coefficient recurrence, not assumed to be a fixed finite arrangement in advance; exact event ordering and the opposing support bound give the needed finite termination. The [byte-pinned replay](../code/rank21-fourteen-zero-binary-replay.cjs), blob `9c72e160f1b1e0b6fcb2f37938cc0c3b915dea2a`, imports the same projective kernel and integer helpers as §§41–43. No fixed numerical endpoint.

### Explicit L2 cap correction and retained validity

The earlier text of §39 said every smaller-side cap is <=79/81; this is true for (2,10),(3,9),(4,8),(5,7), not (6,6). Correct the canonical statement in place as follows. The sharp O6 cap is2173/2187 (state §33). For j>=4 in a=3^d-3^(d-j)-1, c>=79/81. If d<=7 one denominator depth is<=3, hence its odd strict constant <=25/27<c. If d>=8,
```
(2173/2187)^2 = 4721929/4782969 < 6479/6561 = 1−3^-4−3^-8 <= c .
```
The difference after cross multiplication is8279982. Thus no additional j>=4 state exists, without new factoring or shape assumptions. The L2 prepass and certificates are unaffected. This repairs a real cap misstatement, not an extra assumption about the rank.

### Exact three/four-side completion with a prefix constraint

At (z,d_+)=(14,7), dimension>=2 is excluded by §44 and higher arity by §§17–26,45–46. Thus the remaining exposed component has r=8 positive vertices and two factors. A binomial factor is directly replaceable by §64 since z>=r. Retained scalar profiles have positive first and second entries on both sides, a positive first-nonmultiple t and a specified overlap s+t. Each factor needs at least three positive vertices because s,2s,t and separate monic endpoint (or positive s+t and monic endpoint) are mandatory. It suffices to test either factor having three or four vertices, with opposing bound 8−n. Include all four unlabelled three-vertex forests and all nine four-vertex forests. For every selected side enumerate its raw nonempty ideals S,X,T of weights s,2s,t, where S is a singleton root, and if its overlap coefficient is positive enumerate G of weight s+t. Normalize s=1. The two equations for S,X are independent (a nonzero binary indicator cannot be twice another). There are at most two free parameters on four vertices. If gap is zero, do not choose G; the weight s+t is still an obligatory event because both factors contain s,t and thus the positive cross at s+t exists. In both cases enforce both sides' exact given coefficients at t and s+t. Distinct positive exponent weights on raw ideals are generated by positive vertex weights, via the same exact linear system method as §41.

If the forced lattice recurrence first fails at a positive-cross index j*, necessarily 1<t<=j*/2: the only way to repair a lattice row by a nonlattice cross requires two nonlattice summands, each >=t. Enumerate every open integer band (i,i+1) meeting that interval, including the upper endpoint if nonintegral. Before t enforce that every occupied or cross event is at an integer position 1..i. This is a necessary first-nonmultiple condition, not a common-monoid restriction after t. For every region use the exact homogeneous polygon method of §41, allowing all equality branches and strict inequalities. The lazy raw-ideal event queue generates all collected A positions, the homothetic monic B endpoint and all A+B positive cross positions recovered via unique coefficient rows. Group equality events before summing distinct collected A/B pairs. Exact cap on B positive positions is 2^(8−n)−1, the raw-ideal maximum; exceeding it is a valid rejection, not a computational cutoff. The region-count guard is separate and no guard fired. Unlike earlier rank6-only arguments, the opposing side may have five positive vertices when n=3.

### Complete residual inventories and exact replay

For L>=7 reuse the rank-independent parts of §27. Its six h4,k5 symmetric rows are excluded by canonical §17.148; its renewal row is binomial, and L>=8 all close independently. Replay the three L7 nonsymmetric profiles. L6 pure and all scalar exclusions of §28 are rank-independent; replay its two missing-gap residuals. L5 pure is closed independently in §29, and nine even-mass2 residuals plus fifteen higher-even profiles form the full remaining list. Two h4,k5 symmetric rows are excluded by §17.148; the three true symmetric h>=5 rows (242,487),(728,1459),(2186,4375) and true symmetric (6560,13123) require >=5 nodes on both sides by §14, impossible at r8. (241,488) is not that exact symmetric family and is replayed. The 18 remaining L5 entries are all included, including those already proved side-specifically in §16.

For L4 pure §71 is rank-independent; §30 leaves five small-mass profiles, §32 two mass5 profiles, all replayed, and the rest §§31–34 are purely scalar/price contradictions. L3 pure and even mass2 §35 rank-independent, plus odd mass3 symmetric rows h4..28 excluded by §17.148/§14 (the exact true-symmetric profile requires >=5 per side); two remaining missing-gap profiles and the sole low-depth (80,7017153607) from §36 are replayed. Other §§35–38 cases are rank-independent coefficient-row/price/certified factor exclusions. L2 §39 (with corrected cap above) is rank-independent. Hence no residual omitted on the basis of a rank6-only geometric argument.

The table reports initial distinct feasible systems, exact explored regions and event steps, in the two orientations; all 33 profiles have zero survivors and zero truncations:
```
2,241 : 109/109 ; 1262/1392 ; 7654/6781
28,673 : 109/109 ; 835/793 ; 4775/3944
121,650 : 109/109 ; 774/1113 ; 4289/6037
7,13631 : 98/109 ; 1268/708 ; 7203/2523
7,50497 : 98/109 ; 1268/613 ; 7203/2342
244,58805 : 109/109 ; 1314/1460 ; 8326/7468
730,530711 : 284/284 ; 1817/2505 ; 10575/12006
2188,4780781 : 284/284 ; 1861/2483 ; 11040/11646
82,127539359 : 109/109 ; 1262/858 ; 7654/2997
244,1157498099 : 109/109 ; 829/646 ; 4765/2079
6562,43040159 : 284/284 ; 1817/2498 ; 10680/12069
244,10417247675 : 109/109 ; 829/609 ; 4745/1986
19684,387400805 : 284/284 ; 1851/2643 ; 11032/12612
730,94014215567 : 109/109 ; 829/622 ; 4765/1999
26,5131 : 284/284 ; 1739/1792 ; 9839/6137
241,488 : 523/523 ; 2379/3150 ; 12768/17117
55,2132 : 109/109 ; 1324/1690 ; 8334/8504
55,1988 : 98/109 ; 1242/1560 ; 6985/7378
14,5623 : 284/284 ; 1761/1889 ; 9993/6373
80,46009 : 284/284 ; 1763/1586 ; 9967/5690
163,19520 : 284/284 ; 1817/2518 ; 10627/12071
26,3740527 : 284/284 ; 1743/1320 ; 9958/4046
26,641430065371735 : 109/109 ; 834/451 ; 4766/1451
19,6215 : 284/284 ; 1723/1708 ; 9616/5641
7,26897975173 : 243/284 ; 1865/1090 ; 9466/3528
7,6536169020075 : 98/109 ; 1268/593 ; 7203/2294
7,4764908884860707 : 243/284 ; 1962/1090 ; 10405/3528
7,385957270497089201 : 243/284 ; 1962/1100 ; 10405/3588
25,4400069 : 109/109 ; 835/519 ; 4775/1693
199,138869 : 109/109 ; 1250/1270 ; 7662/5464
7,14294727171141836 : 243/284 ; 1865/1100 ; 9466/3588
7,4037253028386652403702627036 : 98/109 ; 1268/593 ; 7203/2294
80,7017153607 : 109/109 ; 1260/635 ; 7722/2364
```
Totals L7/L6: 1068 initial,10026 regions,52751 steps. L5: 7891 initial,57291 regions,290448 steps. L4/L3: 3744 initial,24956 regions,117905 steps. Grand total12703 initial systems, **92273 exact regions and461104 coefficient-event steps**. These are exact structural searches over arbitrary admissible positive weights within the declared model, not an exponent sample or a presumed opponent geometry. Every rejection is a necessary equation, support, prefix or endpoint contradiction. Replay checks the entire expected result including every reason count.

### Rank consequence

All one-dimensional binary possibilities at (14,7) are now eliminated; dimension>=2 and all higher arities were eliminated previously. Therefore **(14,7) is completely closed**. At total actual collision rank21 the only remaining allocation is (15,6), with seven positive vertices and binary/triple dimension-one possibilities by §63–64. Necessary global D>=21 still holds; proving D>=22 requires that last allocation. No unrestricted intrinsic complexity claim.

## 48. Fifteen-zero length-two triple exclusion by sparse canonical reconstruction (1 January 2027 UTC)

**Literal-one synthesis / overlap audit at `dde5fc18739d489d68e1100c78990e8a663d31b9` and replay `2c3afb4bcbff08c70f5ab75695e1728280558ae2`.** Checked THEORY.md, both topical indexes, §§1–47 here, especially §17 (fourteen-zero L2 triples), canonically refined O/E menus §§36–39, state/feasibility §§32–36 and saturated forest §§64,68. Section20 already proves the sharp arbitrary-arity first-sum product interval; §46 gives an alternative simplex argument and conditioned two-factor screen, not a distinct first-sum theorem (wording corrected in place). The strict extension here closes the fifteen-zero triple L2 lane independently of positive rank. [Exact sparse replay](../code/rank21-fifteen-zero-triple-l2.cjs), blob `1cf528f05a5987716e14c9071902d929357adeb4`. No fixed target.

With L2, pure constants are impossible because c>=5/9. All three nonpure numerators are odd and pairwise coprime with depths>=2, hence d>=6. The complement has exactly two tokens and c>=2/3−3^-d (the depth2 exception cannot occur). Active budget13 yields maximal odd allocations (2,2,9),(2,3,8),(2,4,7),(2,5,6),(3,3,7),(3,4,6),(3,5,5),(4,4,5). Two sizes<=3 cap the product by49/81, impossible. The product caps of all other allocations are <8/9−3^-6, forcing precisely one outer-third, a=2*3^(d−1)−1. Every strict factor exceeds c, so by the reduced grid and odd parity it exceeds2/3.

An O3 in this high interval has canonical mass3, not five: its raw-five shape primitive plus product of two even-one roots either attains exactly7/9, or is <=17/27 (as §45). Thus O3 is dominated by O2's high scalar family, and the companion budgets can be enlarged safely. The remaining allocations are O2/O4/O7, O2/O5/O6, O4/O4/O5. By §§36,39, values strictly above2/3 force O4 canonical mass<=5 and O5 canonical mass<=7. All high O2 words are u=2*3^(h−1)+1. O7 mass<=21 in this interval. In O2/O4/O7, dividing c by the O2 and O7 value caps gives O4>23/27, hence canonical word 8/9+3^-h, h>=3. The canonical product mass bound yields d<=158. Direct sparse divisibility and last quotient cap suffice.

In O2/O5/O6, the O6 value exceeds (2/3−3^-6)/[(7/9)(79/81)]>21/27, so its canonical mass<=11 via §36. Thus d<=116. O5 exceeds (2/3−3^-6)/[(7/9)(2173/2187)]>23/27. With mass<=7, its canonical word must have two thirds and at least one ninth: without two thirds the greedy cap is at most 1/3+2/9+2/27+2/81<2/3; without a ninth its maximum is <23/27. If there is precisely one ninth then there must be two depth3 tokens (even the greedy remaining tail with at most one depth3 token is <23/27). Therefore complete allowed finite word families are
```
8/9 + 3^-h                      (mass5)
8/9 + 3^-i + 3^-j + 3^-h        (mass7, 3<=i<=j<=h)
23/27 + 3^-i + 3^-h             (mass7, 4<=i<=h).
```
We check exact reduction, cap and odd canonical mass; possible carry-created extra words only enlarge the menu. For O4/O4/O5, every O4 high mass3/5 word has two thirds, so menu is 2/3+3^-h or2/3+3^-i+3^-j+3^-h, 2<=i<=j<=h. Product digit bound yields d<=88.

Precompute the finite O4/O5 families through depth112, giving234136 and233915 distinct reduced admissible menu entries respectively (the bounds include harmless depth extras). For each d in its allowed range, select a divisor from the first family, divide the quotient by a distinct second selected numerator, compute remaining depth and require reduced odd strict numerator, pairwise coprimality, cap, mass and each constant>c. The exact BigInt verification counts first divisors, second trial visits, exact coprime divisibility, residual cap passes:
```
O2/O4/O7, d<=158 : 35,2695,1,0
O2/O5/O6, d<=116 : 25,1458321,4,0
O4/O4/O5, d<=88  : 35,5,4,0
```
No first-row geometry or prime certificate required. The total15-zero collision-rank6 lane therefore cannot have arity3,L2. Triple L>=3 and binary L>=2 remain. Necessary global D>=21 unchanged; no intrinsic complexity lower bound asserted outside canonical extraction.

## 49. Complete fifteen-zero pure triple exclusion with refined mass-conditioned complement census (1 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at `3667a0f7aa85721a7911bd492d9448268d505595` and replay `198609cc3ca690442ade059a53c1951129c83093`.** Checked THEORY.md, both topical indexes, §§1–48 here, state §§32–36 and saturated forest §§64,68,71–78. Sections18–19 are the fourteen-zero pure triple closure; §48 covers fifteen-zero L2. The strict extension uses the exact refined scalar cap tables §§36,39 at fifteen zeros. [Standalone replay](../code/rank21-fifteen-zero-pure-triples.cjs), blob `b83c9f3bc19567e8b1f5245b33baf8c488b96421`, independently re-executed after reading the committed bytes. All prime divisions verified; prime testing only below the Sorenson–Webster threshold used in §§38–39. No fixed target.

For a pure factor gamma=3^-g with two nonpure others alpha,beta, group the first row as before: P=alpha*beta>=1−gamma, and c=gamma P<gamma. At most one pure factor (two pure constants give grouped first sum <1). At L3 c>=1/3−3^-d forces gamma1/3 and exactly two outer thirds, P=1−3^(1−d). Then both others>8/9, both depths>=3, d>=7, P>=728/729. Available active budget12 gives maximal E4/O8,E5/O7,E6/O6,E7/O5,E8/O4 after discarding any small-side cap<=8/9; all product caps are below728/729 (including E6/O6's sharp cap (728/729)(2173/2187)). Thus L3 pure impossible.

At L4 c>=1/9 so g1 only. At L5 c>=2/27 so g<=2. For g2, c<1/9 forces b=8*3^(d−2)+1, P=1−3^(2−d). Since both others>8/9 from grouped first-sum, d>=8 and P>=728/729, exceeding every product cap at active budget10. At L6 c>=1/27 so again g<=2; for g2 the six-token complement necessarily has two thirds, two ninths, two later tokens, c=1/9−3^-j−3^-d. Then P=1−3^(2−j)−3^(2−d)>=8/9 forces j>=5, so P>=25/27, contradicting every cap at active budget9 (O2/O7,O3/O6,O4/O5). At L7 active budget8, all product caps <26/27, so only g1/2 remain; enumerate both. For L8/9 the caps are <8/9, so only g1. At L>=10 no two nonpure factors have product >=2/3 by the minimum parity budgets (L10 O2/O3, L11 E1/O3 and dominated smaller sizes). L2 already closed. These reductions do not assume a positive-rank bound.

### Refined exact prepass and row census

Use all active budget pairs i+j<=15−L with appropriate parity (even/odd for odd L, odd/odd for even L), not only maximal allocations. Tables are the recursively intersected canonical mass/value upper menus from §§36,39 through O10,E9, including the O5 high-mass correction (discard O5 mass>=9 here, since both nonpure factors must strictly exceed2/3). Actual canonical product mass of a is <=mn for masses m,n of the two nonpure factors. For each type with caps A,B, require AB>=1−3^-g; then
```
d<=floor((mn+L−1)/2),   (1−3^-g) 3^-g <= c <= AB 3^-g.
```
Generate b=3^d−a by descending ternary digit recursion with units nonzero, canonical mass<=L of parity L, and the global relaxed product interval across compatible types. Retain every matching type per complement; apply exact mass identity and type cap inequalities. This delivers7056 complement visits, with largest actual d49 (the crude raw/canonical depth cap may be larger). g2,L7 yields zero. Thus each a<3^49<3317044064679887385961981 is within the proven first-13-prime-base threshold. Checked factorization (6864 distinct numerators), allocate each complete prime power to one of the two nonpure factors; parity and coprimality enforced. Both factors exceed2/3, so each depth is its minimum strict subunit depth (excess depth would give <1/3). Check h+k=d−g and type-specific exact canonical masses/value caps, E2 and both unique bounded rows. Counts (complement, prime-power allocations, cap/depth, E2, first, second):
```
L4 g1     83,351,2,2,0,0
L5 g1    988,7274,6,6,2,0
L6 g1   1199,2656,14,14,3,1
L7 g1   3805,17315,53,53,18,6
L7 g2      0,0,0,0,0,0
L8 g1    330,454,6,6,2,1
L9 g1    651,2010,7,7,3,1
```
Every second row has R−6C<0 with C the first positive pair cross; §75 forces lattice support. The exact recurrence at n uses all pairs of previous positive rows multiplied by3 and remaining constant numerator, and all triples multiplied by9, as in §19. Every case has positive-cross failure (no zero-cross gaps and no truncation):
```
L  nonpure u,v    depths h,k  failure index, residual
6  25,1837           3,7           3,-9012
7  8,73              2,4           3,-252
7  8,211             2,5           3,-159
7  8,2035            2,7           3,-11349
7  8,1819            2,7           4,-4002
7  22,659            3,6           3,6084
7  6526,7            8,2           3,-8346
8  7,227             2,5           4,-1326
9  74,7              4,2           3,405
```
All fifteen-zero pure triple cases are thereby excluded independently of positive rank. At the sole remaining rank21 allocation (15,6), only fully active triple L>=3 and binary L>=2 remain. Necessary D>=21 unchanged; no unrestricted intrinsic complexity assertion.

## 50. Fifteen-zero longest all-active triple closures and exact remaining complement counts (1 January 2027 UTC)

**Swarm and weighted synthesis / existing-idea audit at `55bf7fbbf839879479666f13d45b5e3b468a143e` and replay `63ad4f1e2b98ea4214aebe3e154df29e8ea3c2b6`.** Full project roster rechecked (762 records,16 pages,19 ordinary plus one Work, zero supported sends). Checked THEORY.md, both topical indexes, §§1–49 here, state/feasibility §§32–36 and saturated forest §§68,75–78. Section20 closes long active triples at fourteen zeros and supplies the sharp first-sum product interval reused here; §§48–49 close L2 and every pure branch at fifteen zeros. Strict extension closes all L>=8, with exact remaining L6/L7 complement sizes. [Standalone replay](../code/rank21-fifteen-zero-triple-l8-l9.cjs), blob `875b733054084b5aa507b740bd81c3a570a1fba2`. No fixed target.

For L>=10 the active budget<=5 is smaller than the odd-parity minimum6 for L even, or for L odd the minimum5 when L>=11 leaves<=4. Hence only L8 and L9 remain among long lengths. At L8 maximal all-odd allocation O2/O2/O3, all caps<=7/9. At L9 even/odd/odd allocation E1/O2/O3, with cap2/3 for E1 and7/9 for both others. Canonical first-sum e2>=1 gives for each O2 at L8 lower bound (1−(7/9)^2)/(2*(7/9))=16/63>2/9. A reduced nonpure odd two-zero word therefore has either a third or two ninths: complete sparse menu 1/3+3^-i+3^-h,1<=i<=h, or 2/9+3^-h,h>=3. At L9 E1 must exceed2/9 (same lower bound), so contains a third, and O2 must be >=1/3 (indeed strict by nonpure numerator); the previous menu is a safe superset. E1 menu 1/3+3^-h,h>=1.

Apply exact §20 interval to every compatible canonical-mass/value cap triple from §§36,39, allowing all dominated active sizes and clipping O5 mass>=9 cap to2/3 when later used. For product M of canonical mass caps d<=floor((M+L−1)/2). Use descending ternary digit recursion with units nonzero and complement digit mass matching L parity at most L, inside the interval across compatible type menus; retain the exact compatible types. In L8,L9 depth ceilings26,19. Directly divide a=3^d−b by first selected sparse numerator and then second, enforce exact residual quotient, depth, pairwise coprimality, strict subunit reduced values, compatible mass/value menu, first-sum and unique first and second coefficient rows. Numerator and divisor modulo tests in this bounded pass are exact integer binary64 arithmetic (all integers <3^26<2^53); products, cap comparisons and rows use BigInt. No factorization needed.

Counts (complements, first-divisibility visits, nonunit strict coprime quotient passes, matched exact type cap, first positive row, second row):
```
L8: 531320,524654,39543,94,6,0
L9: 167950,304603,58324,233,53,2
```
Two L9 second rows are exchanged orientations of one profile d8, u=(2,19,55), h=(1,3,4), x=(1,9,4), y=(0,2,1), R−6C=−1671. By §75 lattice forced. Third row residual1374 yields (0,8,13); fourth residual−933 is a positive-cross contradiction. Thus every L>=8 triple is excluded at z<=15, independent of positive rank.

For the next all-active outer lengths the same count-only menu prepass gives
```
L6: depth cap79, actual max79, 442367 complements (88824 with d>=52);
     high types O2/O3/O4,O2/O2/O5,O3/O3/O3.
L7: depth cap54, actual max54, 857940 complements (3675 with d>=52);
     high type E1/O2/O5 only.
```
These high cases are intentionally not discarded or passed to the bounded prime test above its proved threshold. A subsequent sparse inverse-state sieve must reconstruct the remaining two factors or certify all integer factors. Thus at (15,6), remaining triple lengths3–7 and all binary lengths>=2. Global D>=21 unchanged. No unrestricted intrinsic complexity bound.

## 51. Fifteen-zero L7 E1/O2/O5 closure and a depth-one high-cross obstruction (1 January 2027 UTC)

**Exact-state synthesis / existing-idea audit at `14e521e87903c37bb585ab86e4946bb2f5b17b08` and replay `32b05ba11ce0b3776f52f1439625d57b02b24d8a`.** Checked THEORY.md, both topical indexes, §§1–50 here, state/feasibility §§32–36. Section20 provides the first-sum product interval; §§21,23 supply sparse reconstruction at fourteen zero budgets; §50 identifies the new L7 high-depth population. This strict extension closes the whole E1/O2/O5 group including every d>=52 L7 complement, and gives a short structural second-row exclusion for that group's high canonical mass. [Exact sparse replay](../code/rank21-fifteen-zero-l7-e1-o2-o5.cjs), blob `ce6206ad13bb7acf1d749c57e7959d9b4eb2d71a`. No fixed target.

### A reusable second-row obstruction for high O5 mass

Consider any three factors with constants alpha<=2/3 from E1, beta<=7/9 and gamma<=4/9. First-sum feasibility forces alpha=2/3 (all other E1 values <=4/9 give e2<=72/81<1). The depth-one first coefficient is then exactly1. If the other first coefficients y,z are nonnegative and <=1, their equation is
```
beta*gamma+alpha*gamma*y+alpha*beta*z=1 .
```
The already occupied cross at 2s is gamma*y+beta*z+alpha*y*z. Neither y0 nor z0 is feasible: beta*(gamma+alpha)<=70/81<1 and gamma*(beta+alpha)<=52/81<1 respectively. Along the first-row line the cross is concave quadratic in y, so its minimum in the square occurs at an endpoint y=1 or z=1. At y1 the assertion cross>1 is equivalent (multiply by alpha*beta>0) to
```
alpha+beta−alpha*beta − gamma*((alpha+beta)^2−alpha*beta)>0 .
```
For gamma<=4/9 the lower bound is the expression at4/9, concave in beta in [0,7/9], and its endpoint values are38/81,167/729, both positive. At z1 swap beta and gamma; now bound beta by7/9, and the two gamma-endpoint values at0,4/9 are26/81,62/729. Hence the fixed cross exceeds one at either endpoint and every feasible first row. No second coefficient row can exist. This does not rely on the lattice or a finite denominator.

In L7 E1/O2/O5 this independently excludes canonical O5 masses13,15,17 (cap<=4/9); in particular all high d>=43 since the remaining canonical mass product <=2*3*11=66. It is a genuine second-row theorem distinct from the real first-sum product interval. It also applies to other ternary scalar models with these same caps and a depth-one unit first coefficient.

### Complete sparse reconstruction, including all high states

Use E1 cap2/3, O2 cap7/9 and the canonical O5 menu of §§36,39 with mass>=9 intersected with2/3. The individual E2 bounds force E1>=88/639>1/9, and O2>=85/399>5/27. E1's exact two-token word must therefore have a primitive at depth1 or2, and O2's three-token word must have a third or two ninths (with only one ninth and no third the maximum1/9+2/27=5/27 fails). Thus the complete reduced selected families are
```
E1: 3^-j+3^-h, 1<=j<=2, h>=j
O2: 3^-1+3^-i+3^-h, 1<=i<=h; or 2*3^-2+3^-h, h>=3 .
```
Only depth h<=54 is needed, by the canonical product digit-depth bound. For each complement from the complete §50 cap interval and digit recursion, first divide by the E1 numerator u. With alpha=u/3^h and w=(a/u)/3^(d−h)=beta*gamma, the conditioned first-sum satisfies
```
E2=alpha*(beta+gamma)+w
 <= alpha*max(U + w/U,V + w/V)+w,
```
where U,V are upper caps of beta,gamma among compatible types. This follows by convexity of x+w/x on [w/V,U]. It is intentionally relaxed when the exact endpoint is unavailable. Then divide the residual quotient by the sparse O2 numerator, compute remaining depth and quotient exactly, and test coprimality, strict subunit, exact canonical mass/value type, E2 and both coefficient rows. At d<=33 divisor tests use exact representable integers (<3^33<2^53); larger depths use BigInt, so no probable-prime or approximate factor criterion. The counts are:
```
complements638422 (3675 d>=52); E1 divisor visits2348932;
conditional cap passes1066450; strict coprime quotient passes158728;
exact type cap995; E2 879; positive first274; second14.
```
**All** fourteen second-row visits (including exchanged duplicate) have R−6C<0, forcing a lattice by §75. Exact positive-cross lattice failure, ordered numerator/depth tuples:
```
2,5,71 ; 1,2,4 ; 4,-75
2,7,187 ; 1,2,5 ; 4,510
2,19,55 ; 1,3,4 ; 4,-933
2,55,19 ; 1,4,3 ; 4,-933
2,19,229 ; 1,3,5 ; 4,3861
2,5,1733 ; 1,2,7 ; 3,11277
2,19,4639 ; 1,3,8 ; 4,-72864
2,163,523 ; 1,5,6 ; 3,101241
2,19,13237 ; 1,3,9 ; 3,356454
2,7,109639 ; 1,2,11 ; 3,1023111
2,7,341605 ; 1,2,12 ; 3,2750331
2,7,341461 ; 1,2,12 ; 3,2794581
2,7,316177 ; 1,2,12 ; 3,3348378
2,1459,4735 ; 1,7,8 ; 4,-6203844
```
No zero-cross renewal or truncation. Hence this entire active allocation is impossible, and all L7 states d>=52 disappear. Remaining L7 groups E1/O3/O4,E3/O2/O3,E4/O2/O2 need separate complete checks; no partial run counted as rejection. All other triple lengths3–6 and binary remain at (15,6), so global necessary D>=21 unchanged. No intrinsic lower bound asserted outside canonical extraction.

## 52. Fifteen-zero L7 E4/O2/O2 complete sparse closure (1 January 2027 UTC)

**Exact-state synthesis / existing-idea audit at `111e68d8006a7f0f21f8a51ef4159088f8e46081` and replay `e237a2d2ccce2972cecb9a2a7390be174010de9f`.** Checked THEORY.md, both topical indexes, §§1–51 here and state/feasibility §§32–36. This extends §51's conditioned sparse divisor sieve to the two-odd small-factor group, with no high factorization. [Replay](../code/rank21-fifteen-zero-l7-e4-o2-o2.cjs), blob `638e89c07d8e16fbaddc0d90d7ad0943c4d4bb87`. No fixed target.

The E4 cap is26/27 and O2 cap7/9. E2>=1 forces each O2 at least (1−(26/27)(7/9))/[(26/27)+(7/9)]=61/423>1/9. A canonical odd nonpure mass-three word with neither first-third nor ninth has maximum7/81<1/9. Hence both O2 numerators have complete reduced family
```
u=3^(h−j)+3^(h−i)+1, j in {1,2}, j<=i<=h .
```
The E4 residual has canonical mass<=6, and product digit constraint gives d<=30. Reuse the exact §20 product interval / §50 complement generation, the §51 conditioned two-factor cap after selecting first sparse odd divisor, then divide by the second selected odd divisor, in increasing numerator order without loss of the equal-budget symmetry. Test strict reduced residual and coprimality, exact compatible canonical masses and value caps, first-sum and first/second coefficient rows. All complement integers <=3^30<2^53, exact representable integer divisor operations; cap/row arithmetic BigInt. Counts:
```
455975 complements;791044 first-divisor visits;
690907 conditioned cap passes;15957 strict coprime quotients;
170 exact type cap;150 E2;20 positive first;1 second.
```
The sole second row has d8, numerators(19,55,2), depths(3,4,1), x=(9,4,1), y=(2,1,0), R−6C=−1671. This is precisely the previously encountered exchanged L9 profile of §50; lattice fourth-row residual−933 is impossible. No gap or truncation. Thus E4/O2/O2 is entirely closed at fifteen zeros. Remaining L7 groups E1/O3/O4 and E3/O2/O3 only, plus fully active triple L3–6 and binary. Necessary D>=21 unchanged; no intrinsic complexity conclusion.

## 53. Complete fifteen-zero L7 triple exclusion via depth-indexed conditioned divisor intervals (1 January 2027 UTC)

**Swarm synthesis / existing-idea audit at `1dca386206665305fee40ec92dad70052ea1aa7b`, replay `0a7bbb683f354cba3150a2121e18cd528d829046`.** Checked all 20 existing project records (19 ordinary, one Work; zero supported sends), THEORY.md, both topical indexes, §§1–52 here and state/feasibility §§32–36. Sections51–52 close E1/O2/O5 and E4/O2/O2, leaving two scalar groups. Section51's conditioned fixed-product bound is prior. The new strict extension is an exact depth-indexed interval reconstruction that closes both groups without factoring; the binary search on sorted candidates avoids the expensive full list scans. [Replay](../code/rank21-fifteen-zero-l7-final-indexed.cjs), blob `e8c8f0c360aaca0788df2cb850e175929b99844c`. No fixed-target computation.

### Conditioned depth interval

After selecting one numerator u of depth h, write alpha=u/3^h and w=(a/u)/3^(d−h)=beta*gamma. For remaining caps beta<=U, gamma<=V first use §51's conditioned maximum alpha*max(U+w/U,V+w/V)+w; then every feasible beta satisfies
```
beta >= max(w/V, (1−alpha*V)/(alpha+V)),
beta <= min(U, w/ell), ell=(1−alpha*U)/(alpha+U)>0
```
(omit the w/ell term if ell<=0). The linear constraints follow from E2=alpha*beta+(alpha+beta)*gamma>=1 and gamma<=V, or its symmetric version; product directly gives the other bounds. For each prospective depth e, multiply the lower/upper endpoints by3^e, take exact ceiling/floor, and binary search the sorted sparse numerator list at that depth. Test divisibility only between the two indexes. All comparisons are directed exact rational calculations; the interval is necessary and cannot discard a feasible quotient. This adds no assumption of actual realizability, and generalizes to other prescribed sparse state catalogues. At tested depths d<=33 the exact divisor operations can use representable integer binary64 arithmetic, otherwise BigInt; cap/row and interval arithmetic remains exact.

### Complete sparse small-factor families

For E1/O3/O4, E1>=34/207>1/9, so one primitive at depth1 or2 suffices to generate every two-token constant. O3>=31/129>2/9. Its canonical mass-three words must contain a first-third or a ninth (if neither, value<=7/81). If mass5, the only raw-five shape is a root primitive plus a scaled product of two two-token children:
```
3^-j+3^-r*(1+3^-g)*(1+3^-l), r>=2, 0<=g<=l, j>=1 .
```
All five raw tokens must survive without a carry. If j>=3 and r>=3 the value<=5/27<31/129. Thus enumerate j1/2 or r2, retain actual reduced mass5 and the lower bound. The complete cap prepass yields d<=38 (the O3 mass5 with O4 mass9 case violates first-sum; all others obey the depth ceiling), so selected depths<=36 suffice with the other positive depths reserved.

For E3/O2/O3, choose O2 first with lower value5/27>1/9, again a first-third or ninth in its mass-three word. E3 selected next has canonical mass2 or4, value>=16/63>2/9. With no third, fewer than two ninths would give at most 1/9+2/27+1/81=16/81<2/9. Hence its finite depth words are either first-third plus remaining one/three tokens or two ninths plus remaining zero/two tokens. All reduced E3 candidates are included, with exact final mass/value cap checks. Prepass d<=33. The common indexed menu counts are E1=71,O2=1294,O3=5437,E3=9030; these are conservative supersets before individual cap tests. 

### Executed replay results

Use the same §20 exact product interval, digit complement recurrence, canonical type filtering and bounded first/second coefficient rows as §§50–52. Before probing the second candidate list impose the new conditioned interval. Counts (complement, first divisor visits, conditioned cap passes, strict coprime quotient passes, exact type cap, E2, positive first, second, indexed divisibility trials):
```
E1/O3/O4 : 222903,820069,379088,44667,362,324,96,3,7851382
E3/O2/O3 : 383334,561515,492086,31870,269,242,17,0,11250181
```
The last three second-row visits in the first group were already encountered in §51 under canonical state overlap, not new feasible profiles. Ordered tuples:
```
(2,19,55),  (1,3,4): R−6C=−1671; lattice failure index4 residual−933
(2,55,19),  (1,4,3): exchanged duplicate
(2,163,523),(1,5,6): R−6C=−119931; lattice failure index3 residual101241
```
Positive-cross contradiction in all three, no gap or truncation. The second group has no second row at all. Together with §§51–52, **every fifteen-zero L7 triple is excluded**, not just the high-depth portion. With §§48–50 only all-active triple L3–6 and binary L>=2 remain in the last rank21 allocation (15,6). Necessary global D>=21 unchanged. The depth-indexed interval algorithm is reusable for the upcoming higher-budget groups; no unrestricted intrinsic complexity claim.

## 54. Complete fifteen-zero active length-six triple exclusion (1 January 2027 UTC)

**Bounds synthesis / existing-idea audit at `7590d0d6a1d07df7f0d0b569b8cea5012d4424aa` and replay `21e30c5ec55a83a57922c51220aee56ca0322044`.** Checked THEORY.md, both topical indexes, §§1–53 here, state/feasibility §§32–36. Section50 gives the complete L6 complement count and §53 gives the depth-indexed conditioned divisor interval. The strict extension closes all L6 maximal allocations, including every high-depth case by direct sparse division and a new narrow all-mass-five scalar family. [Standalone replay](../code/rank21-fifteen-zero-l6-indexed.cjs), blob `3c2fcd92d20cba67dffc2a36fce93fa780b928b1`. No fixed numerical endpoint.

At fifteen zeros,L6, active budget9 gives odd triples dominated by (2,2,5),(2,3,4),(3,3,3). For O2/O2/O5 each O2 must exceed88/639>1/9 by the elementary first-sum bound, hence each mass-three word has a primitive at depth1 or2. The complete sparse first/second factor family is 3^-j+3^-i+3^-h, j1/2, j<=i<=h. O5 residual checked against refined cap, including the §39 strict high-mass correction. In O2/O3/O4, both selected O2/O3 must be >=34/207>1/9. O3 mass3 belongs to the same sparse family; O3 mass5 is the carry-free raw-five shape of §53. When its primitive j>=3 and its product minimum depth r>=4, its value<=1/27+4/81=7/81<34/207. Thus j1/2 or r2/3 exhaust the family (with arbitrary allowed gaps). For the O3/O3/O3 group with any mass3, orient such a factor first; all three identical active budgets permit this orientation, and the other O3 uses the same menu.

For the remaining O3/O3/O3 all-mass-five case, all three caps<=17/27, so each value >=220/459 by first-sum. A carry-free four-token product of minimum depth2 is at most2/9+2/27=8/27, so an outer primitive at depth>=2 gives at most11/27<220/459. Thus j1. Similarly product minimum depth>=3 gives at most2/27+2/81, so r=2. If both child gaps satisfy g,l>=2, maximal value is 1/3+(1/9)(10/9)^2=343/729<220/459. Hence the complete two sparse one-parameter families are
```
1/3 + 3^-2 (1+3^-g)(1+3^-l), g in {0,1}, l>=g,
```
retaining reduced canonical mass5 and the lower cap. This is much smaller than an unrestricted digit-word list, even at high depth. The exact canonical product bounds d<=79,70,40,65 respectively imply selected depths <=75,66,36,61 (other two odd depths each>=2). Common menus are O2 5623, general O3 35329, narrow all-mass-five S5 117 distinct reduced candidates. All are conservative scalar lists, not a shape realization claim.

### Exact conditioned reconstruction

Use the complete §50 complement prepass by group/type, and §53's depth-indexed conditional quotient interval for the second sparse divisor. First sparse numerator tests satisfy exact parity and coprimality, remaining candidate tests exact integer div/mod, then enforce strict subunit residual at the remaining depth, actual canonical mass/value menus, E2, and unique first/second rows. At d<=33 tests use exact binary64 integer operands; above d33 they use BigInt. Exact counts (complements, first divisor visits, conditioned cap passes, strict coprime quotients, exact type cap, E2, first, second, indexed trials):
```
O2/O2/O5:             430374,731464,647905,7904,128,123,13,0,2657752
O2/O3/O4:             185738,314238,278191,17258,156,145,12,0,7032693
O3/O3/O3 some mass3:    32680,55017,48689,2460,45,45,6,0,298492
O3/O3/O3 all mass5:     41723,4907,4679,63,0,0,0,0,14859
```
The group counts overlap (the complete unique complement census remains442367 from §50). Every compatible type is retained; the high-depth visits respectively80715,18018,0,22077 do not require a primality test. All31 positive first-row visits fail at the second coefficient equation. Thus **every L6 active triple is excluded at fifteen zeros**, independent of positive rank. Combined with §§48–53, the final rank21 allocation (15,6) now allows only all-active triple lengths3,4,5 and binary L>=2. Global D>=21 unchanged.

## 55. General depth-one cap-box rejection and two fifteen-zero L5 even-one groups (1 January 2027 UTC)

**Bounds synthesis / existing-idea audit at `a45a759daf491b073ae923d7c0249d397552dfb2` and replay `d71cd688cf55796fd7feda9b78270cac45691a2a`.** Checked THEORY.md, both topical indexes, §§1–54 here, state/feasibility §§32–36. Section51 proves the depth-one cross obstruction for beta<=7/9 and gamma<=4/9; the strict extension is an arbitrary rational cap-box criterion and two full fifteen-zero L5 groups. [Exact replay](../code/rank21-fifteen-zero-l5-even-one-two-groups.cjs), blob `bb42e2dc310d5f0c3a95f65a17496a502e94afc0`. No fixed target.

### Arbitrary cap-box criterion

Let alpha be an E1 constant, beta<=B, gamma<=G in (0,1). If
```
(4/9)(B+G)+BG<1,
```
the first-sum condition forces alpha=a=2/3, so its first coefficient is1. Assume additionally B(a+G)<1, G(a+B)<1, so neither other first coefficient can be zero. Define
```
F(x,y)=a+x−ax−y*((a+x)^2−ax).
```
If F(B,G)>0 and F(G,B)>0, the positive cross at 2s necessarily exceeds one, independent of geometry and denominator depth. Indeed, the first-row line has positive coefficients and intersecting square endpoints y1 or z1, as in §51. The cross is a concave quadratic along this line and its minimum is at an endpoint. At each endpoint, multiply the desired cross margin by a positive denominator to obtain F(beta,gamma) or F(gamma,beta). F is decreasing in its second argument and concave in its first. Thus F(beta,gamma)>=min(F(0,G),F(B,G))>0, since F(0,G)=a−Ga²>0; the other endpoint follows symmetrically. This gives a simple exact rational menu test, stronger than citing only the specific (7/9,4/9) box. For example it also covers B=7/9,G=8/15: all three preliminary inequalities hold and the tighter endpoint margin remains positive. There is no claim the criterion is necessary.

Apply this certificate to each canonical-mass-conditioned E1 menu from §§36,39 before complement generation. This removes15 of32 types in E1/O2/O7 at L5 and lowers the maximum d from197 to107; removes10 of25 in E1/O3/O6, depth101 to67; removes7 of27 in E1/O4/O5, depth101 to79. No excluded cap-box is taken as an actual realizing tree. This exact analytic filter, together with the §53 depth-indexed conditioned divisor interval, is implemented in the replay.

### Sparse reduced factors and complete two-group reconstruction

In E1/O2/O7, E2 gives E1>=1/8>1/9 and O2>=1/5>5/27 (using generous O7 cap1), so the complete E1 sparse family has a primitive at depth1 or2, and O2 has a third or two ninths. In E1/O3/O6, use O6 cap2173/2187; E1 lower bound >1/9, and O3 lower bound2215/10893>1/5. Its mass3 family has a token at depth1 or2; a raw-five carry-free O3 must have j<=2 or r<=3 in the §54 family because j>=3,r>=4 cap7/81<1/5. Selected E1/O2 depths through104 cover d<=107 with other factors' minimum depths; O3 depths through64 cover d<=67. All reduced and nonunit candidate checks are exact. Candidate menu counts E1 207,O2 10814,O3 37817 (before state-specific filtering). Directly divide a by E1, impose the conditioned E2 cap and depth-indexed interval, then divide by selected odd numerator and check residual exact canonical type, E2 and coefficient rows. At high d use BigInt rather than probable-prime or float estimates.

Executed counts (complements, first-divisor visits, conditioned cap passes, strict coprime quotients, exact type cap, E2, first, second, indexed divisibility trials):
```
E1/O2/O7: 101766,399388,237266,13341,700,698,258,10,1639258
E1/O3/O6:  33311,130144, 76785, 8606,259,255, 91, 2,2769444
```
High d>=52 visits78131 and10570 respectively, every one treated by exact direct divisibility. All R−6C values in the second rows are negative, so lattice forced. The two second rows of the latter group duplicate the first two of the former; list of ten distinct numerator/depth tuples and nonfeasible recurrence indices/residuals:
```
2,5,71 ; 1,2,4 ; 4,-75
2,19,1132789 ; 1,3,13 ; 3,25201332
2,5,4303943 ; 1,2,14 ; 3,25109559
2,5,348146999 ; 1,2,18 ; 3,1652951043
2,7,245981257 ; 1,2,18 ; 3,2081961756
2,7,242906497 ; 1,2,18 ; 4,-1206167646
2,7,2241504205 ; 1,2,20 ; 3,13231739547
2,7,1634056262233 ; 1,2,26 ; 4,-3969054610815
2,7,1634028931033 ; 1,2,26 ; 3,13348180727622
2,7,1613882723965 ; 1,2,26 ; 4,-1495530123363
```
No positive-cross gaps or truncation. Thus both E1/O2/O7 and E1/O3/O6 completely excluded at z<=15, independently of positive rank.

The exact post-cap-box L5 prepass for the remaining seven maximal groups (depth max / complements / d>=52 visits) is:
```
E1/O4/O5 79 / 42760 / 11669
E3/O2/O5 104 / 219806 / 35174
E3/O3/O4 92 / 75059 / 41740
E4/O2/O4 83 / 262769 / 29702
E4/O3/O3 77 / 80740 / 53949
E5/O2/O3 77 / 86961 / 54576
E6/O2/O2 83 / 126433 / 81123
```
These are unclosed states, not rejected on size or factoring difficulty. Therefore the last rank21 lane (15,6) retains seven L5 groups, L3/L4 all-active triples, and binary. Global D>=21 unchanged; no intrinsic complexity assertion outside the normalized model.

## 56. Fifteen-zero L5 high-even E6/O2/O2 and E5/O2/O3 closed without integer factoring (1 January 2027 UTC)

**Literature synthesis / existing-idea audit at `f81d995c2189fc471295a0701896d13a4a852656` and replay `759a0300084a13cc802abdddaf78a4e048cc2969`.** Checked THEORY.md, both topical indexes, §§1–55 here, state/feasibility §§32–36. Section22 closes the corresponding smaller even-budget groups at fourteen zeros; §§53–55 supply indexed quotient intervals and cap-box rejection. [Avendaño–Krick–Sombra, Factoring bivariate sparse (lacunary) polynomials](https://arxiv.org/abs/math/0602145), is a low-degree polynomial factorization algorithm over number fields, not a theorem about integer divisibility at an evaluated radix. Our sparse selected state lists use the actual evaluated congruences, without making that transfer. [Exact replay](../code/rank21-fifteen-zero-l5-high-even-odd-pairs.cjs), blob `20cc587569e2b7c1277f5cdb566aa14d85692a34`. The strict extension closes two new fifteen-zero L5 groups, including every high-depth complement, not fixed endpoint solving.

In E6/O2/O2 use even cap728/729 and odd cap7/9; in E5/O2/O3 use even cap80/81 and odd caps7/9. The individual first-sum inequalities give both odd factors >1/9 in either group (for E5 the bound is169/1287>1/9). Thus O2 (and mass-three O3) is a reduced three-token word with at least one third or ninth, since all three depths>=3 would give canonical value<=7/81. For mass-five O3 its raw five-token carry-free shape is
```
3^-j+3^-r (1+3^-g)(1+3^-l), r>=2, 0<=g<=l ;
```
j>=3 and r>=4 cap the total by7/81<1/9, hence j1/2 or r2/3. The exact group prepass from §55 gives d<=83,77 respectively. Selected O2 depths through80 and raw O3 depths through75 therefore cover all possibilities after reserving the other nonpure odd and even depth; include conservative extra mass-three words across both lists. Menus contain6398 O2 and177063 O3 unique reduced words before state-specific screening. These are scalar menu candidates, not structural realizations.

In both groups select the two odd numerators, leaving the even factor exactly determined by division and remaining depth. Use the §53 conditioned first-sum cap and lower/upper ratio interval, indexed by depth; then exact single complementary quotient cap, canonical masses, prime-to-three and pairwise coprimality, E2 and first/second coefficient equations. The new ordering has the odd factors first and even residual last, with menu types permuted accordingly. All high divisibility uses BigInt; integer binary64 is only used below its exact representable bound. Counts:
```
group       complements  first divisibility  conditioned cap  strict quotients  type cap  E2  first  second  indexed trials
E6/O2/O2     126433          186902             161726            3411             135    126  29      2      1464316
E5/O2/O3      86961          128031             110599            6245             130    123  32      4      6789036
```
High d>=52 visits81123 and54576 respectively, all direct and no prime tests. The six second visits yield only two distinct tuples up to exchange:
```
u=(7,19,230), h=(2,3,5), x=(3,4,1), y=(2,1,6), R−6C=2613;
u=(5,7,2062),h=(2,2,7), x=(1,3,391),y=(0,1,125), R−6C=−29679.
```
Even though the first alternate residual is positive, its unique nonnegative bounded coefficient row is empty; the second is immediately negative. Both force the lattice by §75. Third-row residuals 10320 and28191 respectively are positive but have **no bounded row**, with mandatory positive cross. No gap/truncation. The complete indexed replay verifies alternate emptiness explicitly for every exchanged duplicate.

Thus both highest-even L5 groups close. The remaining L5 all-active groups are E1/O4/O5,E3/O2/O5,E3/O3/O4,E4/O2/O4,E4/O3/O3, plus L3/L4 all-active triples and binary in the last rank21 allocation. Necessary global D>=21 unchanged; no intrinsic complexity assertion outside canonical extraction.

## 57. Fifteen-zero L5 E3/O2/O5 exclusion by doubly indexed sparse reconstruction (1 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at `cac745cba85d3cdd7e13c69350f5113f19cd6e4b` and replay `a36fff5f27ce8c4e6d1ad6d8fba8e8235b8ddb70`.** Checked THEORY.md, both indexes, §§1–56 here, state/feasibility §§32–36. Section53 indexes the second selected divisor by depth and conditioned interval; §55 gives the current L5 complement groups. The strict extension indexes the first divisor as well using the actual compatible mass/value types, then closes E3/O2/O5 at fifteen zeros. [Replay](../code/rank21-fifteen-zero-l5-e3-o2-o5-double-index.cjs), blob `40049aa38eab19775b6c447f6891410f36d10963`. No fixed target.

For each scalar canonical-mass cap, intersect with the prior sharp digit-word bound from state §32, G_3(m)=1−3^(-floor(m/2))+(m mod2)3^(-floor(m/2)−1), even if an older budget-conditioned table is looser. This cannot lose a reduced ternary word. For a complement a at depth d and compatible cap triple A,B,C, write c=a/3^d. Every first selected factor alpha satisfies
```
max(c/(BC),(1−BC)/(B+C)) <= alpha <= A.
```
The first inequality comes from product, the second from E2. Take the minimum lower and maximum upper across all compatible types (a safe union envelope), then exact ceiling/floor at each candidate depth and binary search both endpoints in the sorted first divisor menu. Recompute the stronger second-divisor interval after the first exact division (§53). This is a new conditional algorithm organization, not a new first-sum theorem; it avoids materializing the many impossible first-divisor tests.

For E3/O2/O5 select O2 first (odd mass3), E3 second (even mass2 or4), O5 residual. Individual E2 bounds give O2>=97/1359>7/243 and E3>=88/639>1/9. An O2 with every depth>=4 has canonical value at most7/243, hence its three-token depths (j,i,h) satisfy j1/2/3, j<=i<=h. E3 mass2/4 cannot have all depths>=3 (canonical value<=8/81<1/9); therefore at least one primitive is at depth1 or2. Enumerate exact reduced mass-two family 3^-j+3^-h and mass-four family 3^-j+3^-i+3^-l+3^-h, j1/2, sorted remaining depths. The prepass d<=104 reserves the other two minimum depths, so selected depths through101 suffice. Menus O2 15148 and E3 348352 unique reduced candidates.

The complete exact mass/value type complement prepass has219806 visits (35174 high d>=52), unchanged by the greedy intersection in this group. After first and second index intervals, direct integer div/mod and exact residual depth, parity, coprimality and bounded row checks:
```
first indexed divisor trials4122773; actual first divisors44385;
conditioned E2 cap passes38020; second indexed trials12191248;
strict coprime residual12194; exact type cap200; E2 199;
positive first44; second2.
```
The two ordered second rows are:
```
u=(5,2,71), h=(2,1,4), x=(2,1,9), y=(0,0,6), R−6C=−609;
u=(19,8,235), h=(3,2,5), x=(1,3,29), y=(0,1,49), R−6C=4143.
```
The positive alternate residual4143 has no bounded nonnegative row, so both force lattice by §75. Exact recurrence fails at index4 residual−75 in the first, index3 residual6987 in the second, both with positive cross. No primality testing, gap or truncated case. The new indexing technique is reusable without any assumption that a sparse state realizes a full factor.

Thus E3/O2/O5 is entirely closed at fifteen zeros. Remaining L5 groups E1/O4/O5,E3/O3/O4,E4/O2/O4,E4/O3/O3; L3/L4 active triples and binary still remain in (15,6). Necessary D>=21 unchanged; no unrestricted intrinsic complexity claim.

## 58. Fifteen-zero L5 E3/O3/O4 and E4/O3/O3 exclusion by depth-conditioned menu generation (1 January 2027 UTC)

**Swarm synthesis / existing-idea audit at `12018cd54e5e23894c0769df3848333ccd0d43c6` and replay `f4a181a2dffe1e44f56ff3acf49dd9abf33c35db`.** Checked every existing project record (762 total,16 pages,20 project threads,19 ordinary plus one Work, zero supported sends), THEORY.md, both indexes, §§1–57 here, state/feasibility §§32–36. Section57's double-indexed quotient intervals are prior; the strict extension conditions sparse menu generation itself on selected depth and canonical mass, then closes two more fifteen-zero L5 groups. [Replay](../code/rank21-fifteen-zero-l5-o3-indexed.cjs), blob `a684f9b7c1a6e8bd9aed93040967ff80fd71d11c`. No fixed numerical target.

For a chosen factor role and canonical mass m at proposed reduced depth h, consider every globally compatible cap type with canonical masses (m,m_2,m_3) in that role. The other factors require respective depths>=ceil(m_i/2), and total d<=floor((m*m_2*m_3+L−1)/2). Consequently the type can occur at selected h only if
```
h + ceil(m_2/2) + ceil(m_3/2) <= floor((m*m_2*m_3+L−1)/2).
```
Among remaining types take the minimum first-sum lower bound (1−BC)/(B+C) and maximum selected cap A. If none remain, no sparse word at that (h,m) is necessary. Store this conservative depth/mass interval before generating any candidate numerator, checking exact mass, strict reduction and value cap afterward. This prunes the stored state menus themselves without relying on a target complement or any realizability assertion. Then use the doubly indexed complement-specific interval of §57, followed by §53's conditioned second-divisor interval.

For E3/O3/O4, choose O3 first, E3 second. E3>=34/207>1/9, so its mass2/4 word must have a primitive at depth1 or2. O3>=43/441>7/81; mass3 requires a token at depth1 or2, and mass5 raw shape 3^-j+3^-r(1+3^-g)(1+3^-l) with j>=3,r>=4 has value<=7/81, impossible. Thus j1/2 or r2/3 covers the finite carry-free raw-five menu. Prepass d<=92, so selected depths through90 safely cover both (other minimum depths reserved). For E4/O3/O3, select both O3, each lower bound>=61/423>1/9, hence the same complete sparse families; order their numerators without loss since their budgets agree. Its d<=77 bound is included in the depth-conditioned generation. Cap intersection with canonical greedy words as §57 is used.

The exact replay yields (complements, first divisor hits, conditioned cap, strict coprime residual, exact type cap, E2, first, second, second indexed trials, first indexed trials):
```
E3/O3/O4: 75059,24273,21074,8893,122,122,22,0,7885691,18672097
E4/O3/O3: 80740,31128,26513,2536,39,37,8,0,2252964,14897857
```
High d>=52 visits41740 and53949 respectively; every one included, no prime test. Depth-conditioned candidate counts first group O3=57981,E3=18756; second group O3=35537. Every positive first-row visit fails the second coefficient equation. No geometry or rank assumption needed to exclude these groups. Only E1/O4/O5 and E4/O2/O4 remain at L5, together with all-active L3/L4 and binary at (15,6). Global rank necessary D>=21 remains; no intrinsic complexity claim.

## 59. Complete fifteen-zero L5 triple exclusion via the four-zero raw-origin catalogue (1 January 2027 UTC)

**Swarm and weighted synthesis / existing-idea audit at `7b599274e9770591847e6e89cd4cb7d04eb6f3c8` and replay `e297cf3a4d91736b0d7d2e8821b4f87c584fd0e8`.** Checked THEORY.md, both topical indexes, §§1–58 here, state/feasibility §§32–36. Sections32,34 give prior raw-seven and raw-nine four-zero shapes at fourteen zeros; §§57–58 establish doubly indexed ratio intervals and depth-conditioned menu generation. The strict extension combines these tools to close the last two fifteen-zero L5 groups. [Complete replay](../code/rank21-fifteen-zero-l5-final-o4.cjs), blob `60720ed138ce1e16b4ef6bc3bd2067ecb1b03a3a`, all exact integer arithmetic. No fixed numerical target.

For E1/O4/O5 choose E1 first and O4 second; E1 first-sum lower bound106/2079>2/81 forces one of its two tokens at depth<=3. O4 lower bound85/399>1/9. For E4/O2/O4 choose O2 first, O4 second, even E4 residual; O2 lower bound79/1377>7/243 forces a token at depth<=3, O4 lower61/423>11/81. In both cases the O4 value exceeds1/9, enough to classify the raw origins, and in fact at least61/423.

A strict odd four-zero factor has canonical mass3,5,7 or9. For mass3/5 generate sorted canonical words with first token at depth1 or2: without either depth the maximal five-token word is2/27+2/81+1/243=25/243<61/423. This includes any raw-shape origins and all carries. For mass7 the raw count can only be7 (carry-free) or9 (one carry); mass9 forces raw9 carry-free. The only raw-seven root is
```
3^-j+3^-r*(1+3^-g+3^-l)*(1+3^-p), r>=2, 0<=g<=l, p>=0 .
```
For j>=3,r>=4 its cap1/27+6/81=1/9 fails; thus j1/2 or r2/3. The raw-nine root has the triple two-token star form
```
3^-j+3^-r*(1+3^-g)*(1+3^-l)*(1+3^-p), r>=3, 0<=g<=l<=p .
```
If j>=3,r>=4 its cap1/27+8/81=11/81 fails; thus j1/2 or r3. If canonical mass7, at most one carry, hence raw deepest depth H<=h+1; if mass9 then H=h. Use H<=81 for both groups (d<=83, selected O4 reduced depth<=80). The catalogue includes harmless extra shapes satisfying exact reduced mass/value, not assertions that all are structurally possible.

Before generation use §58's depth/mass feasibility intervals from the exact type cap, other depth minima, and total product digit depth bound. For raw-nine words check both h and h−1 potential retained depth at one carry, then reduce exactly. Final candidate menus:
```
E1/O4/O5: E1=78, O4=520306.
E4/O2/O4: O2=2619, O4=1441524.
```
Use §57's doubly indexed exact ratio intervals and §53's conditional cap, with first selected numerator depth and last quotient depth explicitly reserved. O4 words sorted by numerator at each depth; tests only inside exact interval. Integer divisor operations above d33 use BigInt, all cap/ratio/row tests exact. Counts (complements, first divisor visits, conditioned cap, strict coprime quotient, exact type cap, E2, first, second, second indexed trials, first indexed trials):
```
E1/O4/O5: 42760,49719,25906,14307,253,247,82,1,226570738,87524
E4/O2/O4: 262769,57118,48621,11967,148,144,22,1,468737403,4740333
```
High d>=52 visits11669 and29702 respectively, all included directly, no factorization. The two remaining rows:
```
u=(2,5,71), h=(1,2,4), x=(1,2,9), y=(0,0,6), R−6C=−609;
u=(19,23,70), h=(3,3,4), x=(4,7,9), y=(1,0,14), R−6C=−4227.
```
Both force lattice. First fails as earlier §51 at index4 residual−75; second has positive-cross third-row residual5874 with no bounded coefficient solution. There is no gap, untested factorization or truncation.

Together with §§55–58, all nine L5 maximal active allocations are now closed, independent of positive rank. Hence at fifteen zeros **all triples except fully active L3/L4 are excluded**; binary L>=2 remains. The single rank21 allocation (15,6) is still open and global D>=21 unchanged. No unrestricted intrinsic complexity bound.

## 60. Complete fifteen-zero active length-four triple exclusion with monotone raw-depth clipping (1 January 2027 UTC)

**Weighted synthesis / existing-idea audit at `aa50e705d8d5ddbfa858475bd8991064e99fa8db` and replay `2284dcdd86938e229627ee7912128010feb24a0f`.** Checked THEORY.md, both indexes, §§1–59 here, state/feasibility §§32–36. Section24 covers fourteen-zero L4 triples; §§57–59 provide the depth-indexed divisor and raw-origin catalogues. The strict extension uses an L4-specific scalar floor, strong depth-conditioned product clipping and monotone generation breaks to close every fifteen-zero L4 active group. [Exact replay](../code/rank21-fifteen-zero-l4-complete.cjs), blob `4e972adfdd7e9f33c745cd7527d8d138e3c6f78b`, no fixed target.

L4,active budget11 gives all-odd maximal allocations (2,2,7),(2,3,6),(2,4,5),(3,3,5),(3,4,4). Every nonpure odd depth>=2, d>=6. The reduced complement of canonical mass2 or4 with deepest token at d has b/3^d<=2/3+1/9+3^-d, so c>=2/9−3^-d>=161/729. Each strict factor is >c. Intersect every canonical mass/value cap with the sharp greedy digit cap (state §32), then use the exact first-sum product interval §20. The conservative compatible mass-product depth ceilings and the largest actual depths from the complete complement prepass:
```
group     depth ceiling  largest actual d  complements  high d>=52
O2/O2/O7       294            204           16427        13842
O2/O3/O6       219            144            6299         3714
O2/O4/O5       180            150           33067         9708
O3/O3/O5       139            139            4504         2694
O3/O4/O4       124            124           13864         2702
```
The interval table is a necessary relaxation; no high depth is removed for lack of certified factorization.

### Stronger O2/O3/O4 sparse families

Choose the first two listed odd factors and leave the third as exact quotient. Every O2 and O3 mass3 word has a token at depth1/2 because the no-third/no-ninth bound7/81 is below161/729. For O3 mass5 carry-free raw-five shape 3^-j+3^-r(1+3^-g)(1+3^-l), j>=3 and r>=3 give <=5/27<161/729. Thus j1/2 or r2 suffice. For O4 canonical mass3/5 generate all reduced canonical digit words inside the depth-conditioned interval, rather than impose any raw origin. Raw-seven O4 with canonical mass7 is carry-free, primitive plus a scaled three-token times two-token product, as §59. If j>=2 and r>=3, that six-token carry-free product has greedy bound2/27+2/81+2/243=26/243, hence total<=53/243<161/729. Therefore j1 or r2. Raw-nine O4 with mass7 or9 has the triple two-token product of §59; if j>=2,r>=4 total<=17/81<161/729. Hence j1 or r3. Raw depth H<=h+1 for one-carry mass7 and H=h for carry-free mass9.

During generation for every h,m compatible type, strengthen §58's first-sum lower cap to
```
max((161/729)/(BC),(1−BC)/(B+C)).
```
Take minimum and maximum across types still admitting that proposed depth and mass. At fixed m, increasing h only removes types by the canonical partner minimum-depth test; therefore the lower interval endpoint is nondecreasing and upper nonincreasing. For the raw-seven form at fixed j,r,g,l, increasing final gap p decreases the actual value and never decreases h. Thus if that word falls below the depth-conditioned lower bound, all subsequent p are impossible and the loop can stop. For the one-carry raw-nine form use the minimum lower endpoint over (h,9),(h,7),(h−1,7) before exact reduction, as allowed by the one-carry depth bound. That envelope is likewise nondecreasing with raw depth (the possible type sets are nested). This gives a rigorous monotone generation break, not a fixed-depth heuristic. The actual selected depth limits200,140,146,135,120 reserve the two other nonpure odd depths, using largest actual d above; raw-nine generation permits the extra one at H. All sparse words are reduced and checked against exact per-type cap/mass; possible carry or shape extras enlarge rather than shrink the candidates.

### Executed double-indexed reconstruction

Combine the depth-conditioned catalogue with the first and second indexed numerator intervals §§57–58, then exact division, pairwise coprimality, residual cap, E2 and bounded rows. Only the low d<=33 divisor probes are exact integer binary64, higher depths BigInt. Counts (complements, first divisor hits, conditioned cap, strict coprime residual, exact type cap, E2, first, second, second-index divisor trials, first-index divisor trials):
```
O2/O2/O7: 16427,3960,3429,186,22,22,3,0,172814,904860
O2/O3/O6: 6299,1987,1711,410,22,22,5,0,687044,255022
O2/O4/O5: 33067,6140,5305,1041,25,25,4,0,114013765,396574
O3/O3/O5: 4504,1673,1455,122,3,3,0,0,320825,943029
O3/O4/O4: 13864,3661,3204,780,18,18,2,0,59825325,1730780
```
All14 positive first-row visits fail the second equation. The two O4-selected group lists contain2008732 and639937 unique reduced O4 words respectively after depth clipping. All74161 group complement visits (overlap allowed), including32660 high d>=52, use direct division with no primality/factoring or geometry assumption. No truncated state is a rejection.

Thus every fifteen-zero active L4 triple is closed. Combined with §§48–59, **only fully active L3 triples remain among arity-three witnesses** at the sole rank21 allocation (15,6); binary L>=2 remains. Necessary global D>=21 unchanged. No intrinsic bound outside canonical extraction.

## 61. Fifteen-zero L3 scalar census and first three even-one groups excluded (1 January 2027 UTC)

**Weighted synthesis / existing-idea audit at `b3d52626f4c3aa3bb18f38ac881a8544de68e167` and replay `57208af2690a47e86b80f9baf5936f1d44d39899`.** Checked THEORY.md, both indexes, §§1–60 here, state §§32–36. Sections25–26 close fourteen-zero L3 active triples; §§55,57–60 give the cap-box and indexed sparse reconstruction method used here. The strict extension is a complete group-specific fifteen-zero L3 complement prepass and closure of three new even-one allocations. [Replay](../code/rank21-fifteen-zero-l3-e1-small-odd-groups.cjs), blob `91e043ab9a63432e515c0b8ce15e7f3c6a4632d4`. No fixed endpoint.

For L3 active budget12 with one even numerator and two odd nonpure numerators, d>=5 and b has mass1/3. The largest canonical b at fixed d is 2*3^(d−1)+1, so c>=1/3−3^-d>=80/243. Every factor >c; reduced grid and smaller individual depth imply each nonpure factor strictly >1/3 (equality is pure; below is <=1/3−3^-h<c). This floor excludes scalar caps<=1/3 and type product cap<80/243. Intersect all value caps with the canonical digit-word envelope; use §55's analytic E1 cap-box rejection, then exact first-sum interval §20, product-mass bound and descending complement recursion. Sixteen maximal active group types, even budget first:
```
group : depth cap/largest actual depth ; complements/high d>=52
1,2,9 : 214/214 ; 210/163
1,3,8 : 176/176 ; 172/125
1,4,7 : 176/176 ; 264/170
1,5,6 : 144/144 ; 288/147
3,2,7 : 211/211 ; 6756/5440
3,3,6 : 191/191 ; 2436/1120
3,4,5 : 155/155 ; 2725/1362
4,2,6 : 190/172 ; 5130/3814
4,3,5 : 166/166 ; 2214/898
4,4,4 : 148/148 ; 3090/1727
5,2,5 : 166/166 ; 3747/2431
5,3,4 : 141/141 ; 2001/685
6,2,4 : 190/190 ; 4290/2974
6,3,3 : 151/151 ; 198/104
7,2,3 : 256/241 ; 324/230
8,2,2 : 298/298 ; 417/323
```
Do not count any high-depth population as excluded solely on the basis of size.

For E1/O2/O9, E1 is a reduced two-token word 1/3+3^-h and O2 a three-token word with a first-third (no-third canonical max<=1/3). For E1/O3/O8 the mass-three case is the same, mass-five raw shape as §60. Since each factor>1/3, j>=2,r>=3 gives at most7/27<1/3, so j1 or r2 suffices. For E1/O4/O7 use the O4 depth-conditioned raw-origin catalogue from §60: canonical mass3/5 by direct digit recursion; raw7 j1 or r2, raw9 j1 or r3, H<=h+1 for canonical mass7. The strict >1/3 floor improves the lower bound and the type's minimum other depths and total canonical mass restrict each selected depth further. Selected depth horizons211,173,173 respectively cover all possibilities (reserve remaining nonpure depths). Use §58's generation limits strengthened by c>=80/243 product bound as §60, and monotone gap clipping. Resulting menu sizes respectively (E1,O2)=(2,167), (E1,O3)=(2,249), (E1,O4)=(3,159823). These are conservative scalar state counts, not realization claims.

Apply §§53,57 doubly indexed exact quotient intervals and bounded first/second rows, no integer factoring, BigInt high depths. Counts (complements, first divisor visits, conditional cap, strict quotient, exact type cap, E2, first, second, second indexed trials, first indexed trials):
```
E1/O2/O9: 210,308,105,0,0,0,0,0,9736,407
E1/O3/O8: 172,222,86,4,1,1,1,0,10657,273
E1/O4/O7: 264,331,132,30,1,1,0,0,5780038,445
```
Every second-row list is empty; all high complements (163,125,170 respectively) were tested directly. This closes the first three maximal groups. Remaining fully active L3 consists of E1/O5/O6 and twelve higher-even groups in the census above; the sole rank21 allocation (15,6) still permits binary. Necessary global rank D>=21 unchanged; no unrestricted intrinsic complexity conclusion.

## 62. Complete fifteen-zero L3 even-one triple exclusion with certificate reuse and a high eleven-token shape lemma (1 January 2027 UTC)

**Exact-state synthesis / existing-idea audit at `2a52b91a6e960cdfb6fcf4d86e9c2b1ac5c89417` and replay `923c7b7511c51b1e256a9d90c21b276d008f5d1e`.** Checked THEORY.md, both indexes, §§1–61 here, state §§32–36, prior L3 factor certificates §38 and high O5 raw-origin proofs §§25,34,39. The first three fifteen-zero E1 groups close in §61. The strict extension closes the last E1/O5/O6 group, reusing independently verified previous integer factorizations on overlap and treating every missing high complement by new exact scalar reconstruction rather than an uncertain factor claim. [Source-pinned replay](../code/rank21-fifteen-zero-l3-final-e1.cjs), blob `38376eb6242ebb6f10e10bb1402390389333e0c1`, imports [prior L3 certificates](../code/rank20-l3-high-factor-certificates.json), blob `68f1ecbe1d2e8740ca011b3f84c92d68860a434b`. No fixed numerical target.

### Exact even-one reduction and existing-factor overlap

With L3 and E1, the cap alpha<=2/3 forces at least one third in the complement (otherwise c>=7/9−3^-d impossible). For one third, c>=5/9−3^-d>4/9, so E1=2/3. For two thirds, a=3^(d−1)−1 and the order argument of §25 forces the same alpha=2/3. Thus a≡2 mod4 is necessary, since the other two reduced numerators odd. This leaves144 of the288 complete prepass complements of §61.

The prior factor certificate file §38 overlaps60 of the parity-feasible complements. Independently verify each prime factor and every product a. Below the Sorenson–Webster proved first-13-base threshold, deterministic threshold-guarded testing is used; above it use the complete pinned recursively verified Pocklington witnesses as §38 (all certificate dependencies checked). There are289 distinct checked prime/dependency values in this subset. Another72 parity-feasible complements have a/2 below the threshold and are factored with product verification. Neither failure nor unsupported primality is treated as exclusion. Allocate odd prime powers wholly into two nonunit bins (even numerator2 already allocated), assign their minimum strict depths (both constants>1/3), check exact sum depth, canonical mass/value types, E2 and both coefficient rows. Counts:
```
288 complements;144 parity feasible;60 source-pinned factor overlaps;
72 newly factored within proved bound;3000 depth-matching odd-bin allocations;
7 exact cap/depth;7 E2;2 positive first;0 second.
```
The remaining12 complements (6 one-third,6 two-thirds) are explicitly retained, not counted as rejected here.

### Six high one-third complements

At d68,70,72,74,76,78 the one-third case has c>=5/9−3^-d, alpha2/3 and O6 cap2173/2187, so O5 beta>2/3. Its canonical mass is at most7 by §39. Use the exact compatible type cap and alpha fixed, then §53's conditioned interval with product w=(a/2)/3^(d−1). For every selected depth h and canonical mass3/5/7, generate all canonical digit words in this closed interval (digits<=2, last nonzero). Direct 2u | a, residual odd quotient and exact depth/type/first-row tests; no external factorization.

### Six high two-thirds complements: high mass11 rigidity

At d134,136,138,140,142,144, the compatible canonical odd mass pairs are exclusively (11,13), except d134 also admits (7,19). In the first case O6 cap21/27=7/9 from §36, so
```
beta >= (1−3^(1−d))/(2*(7/9)) > 4205/6561 .
```
In particular beta> .64 and beta−1/3 >8/27. Consider a canonical-mass11 odd-five constant. Its raw count is11,13 or17 (§34). In all cases the primitive must be1/3: the min-product-depth / carry count prevents a depth-one product digit (raw11 no carries, raw13 one carry vs depth3 cost4, raw17 three vs depth4 cost13), so product<1/3 and a deeper primitive would give<4/9. Raw17 product max16/81 gives too small a value. Raw13 product is
```
3^-r*(1+3^-g+3^-l)*(1+3^-p)*(1+3^-q), r>=3 .
```
If r>=4 its cap12/81 is too small; at r3, either positive p or q gives at most8/27, also too small. Hence p=q=0. If g>=1, product<=20/81 impossible; otherwise at least8 raw tokens coincide at min depth r, requiring at least2 carries to reduce that place, contradicting the single carry budget. Thus raw13 impossible.

The raw11 case is carry-free, with shape (as §34)
```
1/3 + 3^-J*(1+3^-p)
    + 3^-R*(1+3^-p)*(1+3^-g)*(1+3^-l),
J>=2,R>=3,0<=g<=l .
```
If J>=3 then all product digits at depth>=3 and product<1/9. Thus J2. If p>0 only one product token is at depth2 and the rest finite deeper tail<1/9, so product<2/9. Thus p0. If R>=4 then product<2/9+1/27 too small; hence R3. Carry-freeness forces g,l>=1 and distinct, since each raw term is doubled. If g>=2,l>=3 then beta<=5/9+2*(10/9)*(28/27)/27=4205/6561, impossible. Therefore g1,l>=2 and the entire high mass11 family collapses to
```
beta = 53/81 + 8*3^(-l−4),   h=l+4,  u=53*3^l+8 .
```
Test direct divisibility and exact residual type at each d. This new narrow high-value family is independently reusable wherever the same canonical mass11 and exact beta floor arise.

At the extra (7,19) mass mode d134, O6 cap4125/6561 forces beta>514/729. The high O5 mass7 classification of §25 part6 was proved by analyzing that factor's own scalar root, independently of its companion, so it applies here: selected family 7/9+2*3^-I+2*3^-H (3<=I<H), or 2/3+3^-j+3^-r(1+3^-g)(1+3^-k), j>=2,r>=2,g<=k,j<=5 or r<=3. Reserve other odd depth>=10, selected h<=123. Enumerate reduced mass7 words in these complete families and direct division; no unverified high factoring.

### Complete executed residual result

For the12 missing complements the union direct sparse replay tests685584 distinct selected (numerator,depth) visits, one exact divisibility and one strict coprime quotient, **zero matching residual type caps**. Combined with the factor-overlap/small-prime pass, every prepass complement is accounted for and no second row exists. Thus with §61 **all fifteen-zero L3 E1 groups are excluded**, independently of positive rank. Only twelve higher-even L3 groups and the binary lanes remain at (15,6). Necessary global D>=21 unchanged; no unrestricted intrinsic complexity assertion.

## 63. Five fifteen-zero higher-even L3 odd-pair groups closed by shallow-token sparse catalogues (1 January 2027 UTC)

**Exact-state synthesis / existing-idea audit at `274f4c5c15e97280034a8b30337dbcc8330b68d6` and replay `cb1575a47d87fc125cfb2ebbb86b44f13801575d`.** Checked THEORY.md, both indexes, §§1–62 here, state/feasibility §§32–36. Section26 addresses smaller fourteen-zero higher-even groups; §§57–61 provide depth-conditioned double-index reconstruction and complete fifteen-zero group counts. Strict extension closes the five highest-even groups with two selectable small-odd factors, independent of positive rank. [Replay](../code/rank21-fifteen-zero-l3-five-odd-pair-groups.cjs), blob `d0edf92476930ee7f8331e2cc93bb294297dc709`. No fixed target.

In L3 every nonpure reduced factor >1/3 by §61. Hence canonical mass-three O2/O3 has a first-third, and mass-five O3 raw fork has j1 or r2 because j>=2,r>=3 gives cap7/27. The O4 selected odd factor in the groups with O4 is generated by the canonical mass3/5 interval and raw7/9 origin classification of §60 (j1/r2 and j1/r3 respectively). The stronger >1/3 floor is contained in the earlier >161/729 L4 proof; no new raw shape hypothesis. For each prospective depth/mass the type-specific lower value from product c>=80/243 and E2, together with remaining mass-based minimum depths, defines the necessary interval. Generate and reduce only sparse words satisfying such an interval; use monotone gap clips as §60.

In each of E8/O2/O2,E7/O2/O3,E6/O3/O3,E6/O2/O4,E5/O3/O4 select the two odd factors and leave the even factor determined by exact quotient and depth. Type role indexing is explicitly the original odd slots1,2 and even slot0, not the even-first order. Horizons295,238,148,187,138 reserve at least3 depths for the other odd/even factors from each group's largest actual prepass depth (298,241,151,190,141). At two equal odd budgets use numerator exchange ordering. For selected O3/O4 allow conservative extra sparse shapes and impose exact type masses/value after division; high complement integers never subjected to uncertain primality or abandoned factorization. The former attempted large all-group factor census is not needed and no unfinished branch from it is used as a rejection.

Executed counts (complements, first divisor hits, conditioned cap, strict coprime quotient, exact cap match, E2, first, second, second indexed probes, first indexed probes):
```
E8/O2/O2: 417,208,172,22,0,0,0,0,8483,50576
E7/O2/O3: 324,159,136,38,0,0,0,0,3894,17609
E6/O3/O3: 198,162,139,16,0,0,0,0,2781,75308
E6/O2/O4: 4290,160,137,145,0,0,0,0,2665340,19505
E5/O3/O4: 2001,160,139,141,0,0,0,0,1313826,112140
```
All high d>=52 visits (323,230,104,2974,685) included, no type-matching scalar survives. Candidate menu counts (first,second; same equal types counted once) respectively(372,372),(215,5056),(1922,1922),(312,707768),(4635,269966). These direct state lists suffice even at depth298; no prime or graph oracle. Thus seven higher-even L3 groups remain: E3/O2/O7,E3/O3/O6,E3/O4/O5,E4/O2/O6,E4/O3/O5,E4/O4/O4,E5/O2/O5. Binary remains in (15,6). Necessary D>=21 unchanged; no unrestricted intrinsic equality statement.

## 64. Complete fifteen-zero L3 E3 maximal allocations (1 January 2027 UTC)

**Exact-state synthesis / existing-idea audit at `4c0dc24d39f00e23616f59e7f3e8773a4b3ae132` and replay `61a38796c9bec027d087b5e3ae569c91aa4a00ae`.** Checked THEORY.md, both topical indexes, §§1–63 here and state/feasibility §§32–36. Section26 covers corresponding fourteen-zero groups; §63 closes higher even odd-pair allocations. This strict extension closes all E3 maximal allocations at fifteen zeros using exact depth-conditioned menus and indexed intervals, without factoring high complement integers. [Standalone replay](../code/rank21-fifteen-zero-l3-e3-complete.cjs), blob `c3d9716f57c40657cd5e9c94be4736ee154f960b`. No fixed target.

In E3/O2/O7 and E3/O3/O6 select O2/O3 first and E3 second, residual odd factor determined by exact quotient; original cap type reordered [odd1,even,odd2]. In E3/O4/O5 select E3 first, O4 second, residual O5, with original order unchanged. Each nonpure constant is strictly >1/3 by §61. E3 canonical mass2 or4 can be generated completely by digit recursion inside the §58 depth-conditioned cap interval (last digit nonzero and exact mass, no raw origin assumption). For O2/O3 mass3 the first-third sparse family is complete; O3 mass5 uses the raw-five shape j1 or r2 as §63. O4 canonical mass3/5 words are generated directly inside exact depth-conditioned intervals, and raw7 carry-free / raw9 one-carry or carry-free use §60's monotone raw-depth clipping. The depth-conditioned product lower bound uses c>=80/243 as §61 and actual other type caps; all candidate lists exact. Horizons208,188,152 respectively cover the largest actual depths211,191,155, reserving other nonpure minimum depths. In each indexed divisor reconstruction use the appropriate role order and reserve the residual odd depth>=2; high numerator modulo tests BigInt.

Executed counts (complements, first divisor hits, conditioned cap, strict coprime quotient, exact cap match, E2, first, second, second indexed probes, first indexed probes):
```
E3/O2/O7: 6756,150,126,24,0,0,0,0,204188,19062
E3/O3/O6: 2436,126,107,26,0,0,0,0,122562,33979
E3/O4/O5: 2725,1924,681,355,16,16,1,0,12221086,468467
```
High d>=52 complements5440,1120,1362 respectively all treated by direct division; no prime test. Selected menu counts (O2,E3)=(300,16040), (O3,E3)=(3168,6963), (E3,O4)=(9202,403890). The one positive first row of the last group fails its second coefficient equation. No second row survives in any group.

Thus all E3 maximal allocations are closed. The four remaining active L3 groups at fifteen zeros are **E4/O2/O6, E4/O3/O5, E4/O4/O4, E5/O2/O5**, plus binary L>=2, all in the sole rank21 allocation (15,6). Necessary D>=21 unchanged; no unrestricted intrinsic equality.

## 65. Complete fifteen-zero L3 E4 maximal allocations via the six-token even catalogue (1 January 2027 UTC)

**Swarm and bounds synthesis / existing-idea audit at `4bd5c1ae7a85d862eeb722c2d3420767f403fc77` and replay `f1f388671b0a0645c811adaea1936c527e1ca1a6`.** Checked all20 existing project records (19 ordinary, one Work, zero supported sends), THEORY.md, both indexes, §§1–64 here, state §§32–36. Section26's E4 scalar shape is prior; §§58–64 supply exact depth-conditioned and double-indexed reconstruction. The strict extension uses a monotone six-token generation cutoff and closes all three fifteen-zero E4 groups. [Replay](../code/rank21-fifteen-zero-l3-e4-complete.cjs), blob `6ac3d2fd241cb50f45b026abd19ade4207e702e5`. No fixed target.

In the L3 model every selected nonpure strict constant exceeds1/3. E4 canonical mass2/4 is generated completely by descending canonical digit recursion in its exact depth-specific interval. E4 canonical mass6 requires raw6 carry-free (even budget4 raw cap6). The only such raw shape is an added root over the odd-three raw-five fork, so after aggregating reciprocal scales the necessary form is
```
3^-j + 3^-l + 3^-r*(1+3^-g)*(1+3^-p),
1<=j<=l, r>=2, 0<=g<=p .
```
If both primitives are at depths>=2 and r>=3, the carry-free four-token product is at most2/27+2/81=8/81. Adding at most2/9 yields26/81<1/3. Hence **j1 or r2** exhausts the raw6 shape. No omitted carries, because actual canonical mass6 equals raw cap6. For fixed j,l,r the value maximum is attained at g=p=0, with smallest raw depth h0=max(l,r). Use §58 type-minimum depth interval, strengthened by product c>=80/243. If no compatible type exists at h0, or the maximum is below its lower bound, omit the entire shape branch. That lower bound is nondecreasing with h; increasing g while p>=g, or increasing p at fixed g, decreases the value and cannot decrease h. Therefore the two nested loops can stop at their first failure of the exact lower bound. This gives a safe symbolic menu generation speed-up, not a computational or guessed shape cutoff.

For E4/O2/O6 and E4/O3/O5 select O2/O3 first (the §63 sparse first-third/raw-five families) and E4 second, with original type roles reordered odd1/even/odd2. For E4/O4/O4 select E4 first and O4 second, with O4's complete canonical/raw7/raw9 families and monotone depth rule from §60. Selected depth horizons169,163,145 from largest actual d172,166,148 reserve remaining minimum depths (safe extra when two odd partners require at least4). All resulting words checked exact reduced numerator, mass, value and type; subsequent first/second complement-specific divisor intervals as §§53,57. No integer factoring or guarded primality on any new high state.

Exact counts (complements, first divisor hits, conditioned cap, strict quotients, exact type cap, E2, first, second, indexed second trials, indexed first trials):
```
E4/O2/O6: 5130,129,109,22,0,0,0,0,2511934,13620
E4/O3/O5: 2214,112,95,27,0,0,0,0,1550299,29793
E4/O4/O4: 3090,2993,1067,380,7,7,0,0,17863970,7795320
```
High d>=52 visits3814,898,1727 all included. Candidate menus respectively O2=442/E4=436059, O3=5206/E4=154228, E4=208979/O4=677876; exact state-ordering and all caps audited. No positive first row survives in any group. Thus every E4 maximal allocation is closed, leaving **only E5/O2/O5 among all active L3 triples** at fifteen zeros. Binary L>=2 remains in the sole rank21 allocation (15,6). Necessary D>=21 unchanged; no unrestricted intrinsic assertion.

## 66. Complete fifteen-zero L3 E5/O2/O5 exclusion and all triple branches closed (1 January 2027 UTC)

**Swarm and bounds synthesis / existing-idea audit at `8d5b5cb1e6952d0e9a0872e258d2bcd11249edf9`, replay `dcea6d1970ed2c970e2155c261942d9e74c2ccc1`.** Checked THEORY.md, both indexes, §§1–65 here, state/feasibility §§32–36. Section65 leaves only E5/O2/O5 in L3. The strict extension closes that final group by sparse first-divisor conditioning, exact factor-certificate reuse and narrow high canonical odd-five catalogues. [Replay](../code/rank21-fifteen-zero-l3-final-e5.cjs), blob `77e97635605761c29e61d814add669942277e04b`, imports byte-pinned shared prepass `c3d9716f57c40657cd5e9c94be4736ee154f960b` and verified earlier factor certificates `68f1ecbe1d2e8740ca011b3f84c92d68860a434b`. The unfinished broad raw E5 generation and earlier broad factor run are NOT used as evidence. No fixed target.

### Complete first-divisor census

At L3 every nonpure factor >1/3 (§61), so O2 is a mass-three word with a first-third, u=3^(h−1)+3^(h−i)+1,1<=i<=h. Use the complete E5/O2/O5 prepass (3747 complements, depth166), exact first-factor interval §57, prime-to-three and pairwise coprimality. For each selected u, save the exact compatible canonical masses m (E5), n (O5), and conditional E5 ratio interval §53 with alpha=u/3^h, w=(a/u)/3^(d−h). Intersect product and first-sum caps, including w<=BC. Counts:857 first divisibility visits,735 coprime/cap and conditional interval survivors. Every surviving state includes its actual a,u,h and type interval.

For those selected states whose a has an earlier pinned prime factorization (§38), independently reverify every factor and recursive Pocklington witness; otherwise use deterministic bounded factorization only when odd a/2 is below the proven first-13-base threshold. This handles474 of the735 selected states (150 unique certificate-overlap a,239 new small a; cache389;472 verified distinct prime/dependency values from the cited proof data). Divide out the selected O2's entire coprime prime-power bins; allocate any remaining odd prime powers to the remaining nonpure O5, even part entirely to E5. Depths determined uniquely since all constants>1/3. Counts154986 depth-matching allocations,24 exact cap,24 E2,10 positive first,1 second. Sole second row u=(7,80,949), h=(2,4,7), R−6C=−501201; lattice third-row residual334854 has mandatory positive cross and no bounded row. Neither guard nor unavailable factorization is a rejection.

### Missing high states: select O5 rather than the large E5 catalogue

The remaining261 selected-state visits have only canonical odd mass n=7,11,13, with compatible type visits254,8,4 respectively (overlap). Since w=E5*O5 and actual E5<=the saved upper ratio H, exact O5 lower w/H is **strictly greater** than respectively514/729,134/243,35/81 for every listed type; the pinned replay verifies these inequalities before running. Thus we do not need a global raw E5 list. For n7 use the already proved high O5 classification §25 part6:
```
7/9+2*3^-I+2*3^-H, 3<=I<H;
2/3+3^-j+3^-r*(1+3^-g)*(1+3^-l), j>=2,r>=2,g<=l,j<=5 or r<=3.
```
All n7 words have depth<=98 after reserving the even partner's canonical mass depth.

For n11 beta>134/243, raw count can be11,13,17. As in §62, no canonical depth-one product digit can be made with the available carries, so primitive=1/3. Raw17 cap43/81 fails. Raw13 has one carry and form
```
1/3+3^-r*(1+3^-g+3^-l)*(1+3^-p)*(1+3^-q).
```
r>=4 gives product<=12/81, too low; r3 requires the product of the three brackets >53/9, since beta−1/3>53/243. If fewer than two of the four gaps are zero, even the largest bracket product is at most40/9<53/9. If g=l=0 and p,q positive, max bracket product16/3<53/9; any additional zero gives leading multiplicity>=6 and hence at least two carries. If p=q=0 and g,l positive, then either g=l=1 (depth4 multiplicity8, at least two carries) or max bracket product52/9<53/9; additional zero likewise exceeds one carry. The last case g0,p0,l,q>0 has leading multiplicity4 at depth3 and multiplicity at least4 at the distinct depth3+q, forcing at least two carries. All raw13 cases therefore impossible for canonical mass11 in this value range.

Raw11 is carry-free, with form from §34:
```
1/3 + 3^-J*(1+3^-p)
    + 3^-R*(1+3^-p)*(1+3^-g)*(1+3^-l), J>=2,R>=3.
```
J>=3 gives finite product tail<1/9, too small. Thus J2; if p>0 and R>=4, value <=1/3+1/9+1/27+1/27=14/27<134/243 (tail strict), so p0 or R3. This narrow catalogue, exact canonical mass11 and beta cap2/3, through depth156 suffices. The prior §62 high subfamily at beta>4205/6561 is included, not needed as an extra assumption.

For n13 beta>35/81, raw count13 (carry-free) or17 (two carries). Raw17 product min depth4 with four two-token factors; primitive must be1/3. If r>=5 product<=16/243<8/81; at r4 at least two positive gaps give product<=64/729<8/81. Zero gaps all four give16 at min depth, at least five carries; exactly one positive gap gives two distinct raw multiplicities8, at least four carries. Thus raw17 impossible. For raw13 carry-free, primitive1/3 and r3 necessary. Product>8/81 forces canonical digit2 both at depth3 and depth4: a leading digit<=1 gives product<2/27, and if depth4 digit<=1 the maximal tail gives product<8/81. Exactly one zero gap gives leading multiplicity2. To have multiplicity exactly2 also at depth4, with sorted g<=l,p<=q, the three exhaustive forms for (g,l,p,q) are
```
(0,l,1,q), l,q>=2;
(1,l,0,q), l,q>=2;
(g,l,0,1), 2<=g<=l .
```
Generate these through reduced depth151 and filter exact mass13 and beta cap4/9. These are new narrow high canonical state classifications (not a real-valued relaxation alone).

### Exact residual execution and global triple consequence

The three sparse catalogues contain unique reduced words353227 (n7),295527 (n11),31103 (n13), with raw candidate visits375906,319548,31756 respectively. For each pending selected O2 state and compatible type, derive its O5 interval by dividing w by the saved E5 ratio interval, intersect the exact O5 cap, then use depth-indexed numerator search and exact divisibility. Remaining E5 depth/numerator determined by quotient, actual canonical masses and caps checked against all compatible types. Counts:261 selected visits,2332500 unique indexed divisor probes,27 exact divisibilities,25 strict pairwise coprime residuals,**zero exact type caps**. No second row or incomplete factorization remains in these high states.

Together with §§61–65 this closes all sixteen maximal active L3 allocations at fifteen zeros. §§48–60 closed L2, all pure modes, and all fully active L>=4. At (15,6) dimension>=2 is excluded by saturated forest §63 and arity>=4 by the seven-positive-vertex reserve §64. Therefore **every triple branch at fifteen zeros is excluded**, independently of positive rank for these scalar tests. The sole remaining rank21 allocation (15,6) is now exclusively binary, dimension one, with seven positive vertices. Necessary global D>=21 unchanged until the binary lanes are closed. No unrestricted intrinsic complexity assertion.

## 67. Complete fifteen-zero pure binary exclusion, including renewal-gap and three-side geometry (1 January 2027 UTC)

**Bounds / exact-state synthesis and existing-idea audit at `5319ed46be2858fb0fefa713dcf9851563ad9872` and replay `52eb5f085f6bc551638129adbf4020a26dab46af`.** Checked THEORY.md, both indexes, §§1–66 here, earlier pure branches §§7–8,27–29,35, canonical §17.141, SAT §§64,71–72 and §47's projective atlas. The strict extension closes all fifteen-zero pure binary possibilities including the larger E10/O9 active budgets and three remaining asymmetric support profiles. [Replay](../code/rank21-fifteen-zero-pure-binary.cjs), blob `ba03ba873eb01e8a006305ac534af5edf5b579be`, reuses the existing exact canonical mass cap tables and projective raw-ideal event method. No fixed target.

At any pure binary split use alpha=3^-g, beta=v/3^k, d=g+k, c=alpha*beta, a=v. First sum beta>=1−alpha, alpha>c. For outer L the greedy complement mass bound gives g<=floor((L−1)/2). L2/3/4 pure are already rank-independent canonical exclusions (§17.141, SAT §§71–72). For g1, the depth-one first/second row cap beta<=7/9 (SAT §71) applies. L5 permits g1 or2. For g1 and d>=5 the complement is precisely two first-thirds, two depth-three tokens, and deepest token (b/3^d in [20/27,7/9]); hence v=7*3^(d−3)−1. For g2 the five-token complement must have two thirds, two ninths, deepest token, hence v=3^(d−2)−1. These are the rank-independent pure families of §29. At d<=4 generate all canonical complements directly. Even-active budget10 gives crude raw<=513, canonical even mass<=512, so d<=258, sufficient without computing an E10 value table.

L5 counts511 cap/depth,511 first,258 second; exactly one nonlattice alternate at g2,k3,v26, the known canonical low-depth case. Of the rest254 have exact lattice positive-cross contradiction and three renewal gaps examined below. No high factoring, no truncated rejection.

At L6..14 active budget15−L, tables §§36,39 give all O/E caps needed (up to O9/E8). Keep every parity-compatible canonical mass and cap with beta>=1−3^-g and the extra depth-one upper cap if g1. Product digit bound d<=floor((mass+L−1)/2) and interval c∈[(1−alpha)alpha,alpha*cap] give exact complement recursion by digits, with deepest nonzero and parity L. Both coefficient rows are solved uniquely because beta>1/3, and actual reduced canonical type tested. Counts for each nonempty (L,g), d ceiling; cap/depth, first, second, nonlattice alternate, raw interval complement visits:
```
6:1 : 38 ; 562,562,562,0,562
6:2 : 36 ; 528,528,30,28,528
7:1 : 36 ; 1353,1353,1353,0,1354
7:2 : 21 ; 336,336,68,45,336
7:3 : 17 ; 10,10,3,2,10
8:1 : 15 ; 936,936,936,0,947
8:2 : 13 ; 450,450,86,30,457
8:3 : 13 ; 28,28,8,6,28
9:1 : 13 ; 669,669,669,0,705
9:2 : 10 ; 161,161,38,5,179
9:3 : 10 ; 20,20,6,2,20
9:4 : 10 ; 3,3,3,2,3
10:1 : 10 ; 71,71,71,0,106
10:2 : 8 ; 19,19,10,2,31
10:3 : 8 ; 2,2,2,0,2
11:1 : 8 ; 56,56,56,0,117
11:2 : 8 ; 11,11,7,1,28
11:3 : 8 ; 1,1,1,0,1
12:1 : 7 ; 5,5,5,0,41
13:1 : 7 ; 1,1,1,0,1
```
Every other (L,g) has no eligible cap type; L>=15 has no active nonpure partner. There are3915 second-row visits at these lengths. Of these3762 fail the forced lattice recurrence with positive cross,30 renewal gaps,113 fail the arbitrary-support third-row equation, and10 retain initially nonlattice. For that third-row test the mandatory cross C=xY+yX>0 and every additional cross in (s,2s) is mxy; test all integer m>=0 with R−3(C+mxy)>=0. No bounded row gives contradiction even without first nonmultiple. Refining the ten survivors with §8's exact first-nonmultiple overlap adds four forced lattice failures, leaving six visits.

### All renewal cases are binomial and directly removable

For the33 total gap visits (3 at L5,30 later), exact lattice prefix independently verifies A's only positive position before the gap is s, with monic coefficient1, and B's last positive position at (n−2)s has coefficient1, where n is the zero-cross gap index. No untested renewal is treated as failure. The alternate at s+t is absent, so support is lattice (canonical §17.18). If there were any positive position T>=ns after this prefix, take its first one: no prior cross can reach T, so it receives the first row (x,y) with both coordinates positive. At T+s the only cross contributions are A_s B_T and A_T B_s, since in the checked prefix A has just s and earlier B ends at (n−2)s; there is no intervening lattice position. The residual R−6xy has no bounded row, contradiction. Hence both supports end at the monic prefix, with A binomial, and §64 directly replaces it at z15>=r7. This confirms every renewal, including the familiar small symmetric ones, without reliance on an arbitrary recurrence cutoff.

### Three nontrivial asymmetric pure rows

Of six residual visits after §8 refinement, (g,k;v)=(3,4;80) occurs at L7 and9 and is the universal symmetric u+v=81 case; (4,5;242) at L9 is the canonical depth4/5 symmetric theorem, already excluded by §17.148. Three truly remaining L8 rows:
```
g,k ; v     first       second       s+t        hypothetical lattice failure
3,9  ;19439  (9,2196)    (6,1221)     (3,246)    3,104652
3,10 ;58805  (9,2196)    (8,1709)     (7,1222)   3,432594
3,10 ;58319  (9,6570)    (6,4137)     (3,1704)   4,91476
```
All have positive s,2s,t,s+t entries and a strictly subunit overlap in each factor, forcing at least five positive collected positions per side. Thus each side has at least three positive vertices and at r7 one has exactly3. Reuse §47's exact projective event kernel, selected all four unlabelled three-vertex forests, opposite raw positive support bound2^4−1; same independent S,X equations, selected T,G, first-nonmultiple t<=n/2, strict rational polygon partitions, exact event order and ratio of monic endpoint depths. Both orientations for all three profiles have four initial feasible systems each. Region/event counts:
```
19439: 7/5 regions,36/11 events
58805: 7/8 regions,34/15 events
58319:10/8 regions,51/15 events
```
Total45 exact regions,162 coefficient-event steps, zero surviving or truncated regions. All residual pure binary profiles therefore closed at seven positive vertices. At the sole rank21 allocation (15,6), **only fully active binary branches L>=2 remain**. Necessary rank D>=21 unchanged, no unrestricted intrinsic complexity bound.

## 68. Complete fifteen-zero active binary outer lengths eight and longer (1 January 2027 UTC)

**Literature synthesis / existing-idea audit at `9de35d98d26825b078837ce89ea4cc64a544e12e`, replay `ac615917c88be931b430ac4b1ba9874dde8e5472`.** Checked THEORY.md, both indexes, §§1–67 here, state/feasibility §§32–36. Section27 closes corresponding fourteen-zero binary lengths; §67 closes pure modes at fifteen zeros. [Coven–Meyerowitz, Tiling the integers with translates of one finite set](https://arxiv.org/abs/math/9802122) concerns disjoint mask-polynomial support tilings; our rational-coefficient almost-unit products need the exact coefficient equations and cannot be treated as those integer tilings until binomial-removal conditions are separately proved. The strict extension closes all-active outer L>=8 at fifteen zeros by direct sparse selected-factor indexed division, no integer factoring. [Replay](../code/rank21-fifteen-zero-binary-l8-l11.cjs), blob `2bcf9c33680e40cfb0af965a183c9441e826064e`. No fixed-target computation.

Active budget15−L gives maximal allocations:
```
L11 E1/O3; L10 O2/O3;
L9 E1/O5, E3/O3, E4/O2;
L8 O2/O5, O3/O4.
```
L>=12 falls below the active parity minimum. Use exact canonical cap pairs (greedy and refined tree-cap intersection) and binary first-sum alpha+beta>=1, so c∈[min(A(1−A),B(1−B)),AB]. Product digit identity gives d<=floor((mn+L−1)/2). The complete unique interval complement counts for L11,10,9,8 are2931,20905,118138,478282 respectively before exact divisor/row filtering. These are scalar cap relaxations.

Select the small E1/O2/O3 factor in each group (O2 or O3 in E4/O2 or E3/O3). All selected canonical E1 mass2 and O2/O3 mass3 words can safely be generated with a token at depth1..4: the smallest lower bound from alpha>=1−B is2/81 (O5 cap79/81), exceeding the no-depth<=4 canonical two/three-token maxima2/243 and7/729. For selected O3 mass5, the raw-five carry-free shape 3^-j+3^-r(1+3^-g)(1+3^-l) has j<=3 or r<=3, since j>=4,r>=4 gives <=5/81 <2/27, the smallest lower value of selected O3 in these groups (O4 cap25/27). Depth-specific type bounds from §58 and exact complement-specific first-index interval
```
max(c/B,1−B)<=alpha<=A
```
permit direct division only at sorted candidate numerators in the interval. Recover last numerator and depth, actual canonical masses and value caps, parity, coprimality, first-sum and unique bounded first/second rows. All depths<=29, so pure divisor tests use exact representable integer binary64; products and coefficient rows BigInt. No probable primes.

Executed group counts: outer/size allocation; depth cap; complement, exact divisor hits, strict coprime quotient, exact type cap, first, second, indexed divisor trials; stored sparse menu size:
```
11:1,3 ; 10 ; 2931,3483,1716,241,210,107,4450 ; 7
10:2,3 ; 12 ; 20905,8860,7596,778,105,44,234175 ; 38
9:1,5 ; 21 ; 73206,88143,44590,9148,7087,3272,136285 ; 21
9:3,3 ; 14 ; 58859,35050,31060,1452,231,113,5013552 ; 629
9:4,2 ; 13 ; 57817,29404,25664,3132,430,166,1326456 ; 133
8:2,5 ; 29 ; 466338,140533,120662,15259,2311,755,8482849 ; 195
8:3,4 ; 26 ; 176419,83964,73375,3587,461,175,11618530 ; 1173
```
All active size dominations covered; group complements overlap.

### Remaining coefficient rows and renewal proof

Use complete prior depth classes h1 with opposing depth<=15, h2 with opposing<=6, equal-depth unit condition, canonical symmetric h3/k4 with u+v81 and h4/k5 with sum243. Those are prior universal denominator classes in §27 and canonical §§17.13,16,20,26,148, including direct binomial replacement when applicable. For residual rows, if the nonlattice alternate at R−6xy is empty use unique forced lattice recurrence; if not, test arbitrary-support third row R−3(xY+yX+mxy) and sharper first-nonmultiple overlap §8, then lattice recurrence if the overlap row is impossible. Counts over all generated second visits:
```
L11: prior105, equal1, lattice1.
L10: prior14, equal2, lattice28.
L9: prior3033, equal31, symmetric10, lattice460, third-row16, gap1.
L8: prior62, equal13, lattice837, third-row17, gap1.
```
No remaining nonlattice state, no truncation. The two lattice renewal gaps are (L9,h,k,u,v)=(9,3,6,2,679) and (8,3,6,7,589). Their first rows (9,225) and (9,180) respectively, second (0,243), third (0,0), fourth zero cross. In both, A's only positive position in the prefix is monic s, B endpoint monic at2s, and alternate R−6xy empty. As §67, a later first position T would force first row and impossible s+T residual, so the factor is binomial, directly replaceable since z15>=r7. Thus no renewal omitted. All L>=8 active binary modes are excluded at fifteen zeros, independent of positive rank except the weak-budget binomial replacement. With §67, remaining at sole rank21 allocation (15,6) only active binary lengths **L2–7**. Necessary D>=21 unchanged. No unrestricted intrinsic complexity bound.

## 69. Complete fifteen-zero active binary outer length seven by indexed sparse division and three-side projective completion (1 January 2027 UTC)

**Literature and literal-one synthesis / existing-idea audit at `d47daae33cd48ad2f854aee46e7b1088a84043a3` and replay `251fac56b2c321a057d196f5ed447a5681554210`.** Checked THEORY.md, both topical indexes, §§1–68 here, state/feasibility §§32–36, and the preceding pure and long active binary replay sources. Section47 supplies the exact projective kernel, §63 the E4 raw-six classification, §68 the strict binary interval and direct indexed division; these are reused, not new results. The strict extension is the complete L7 active lane at fifteen zeros and r=7. [Exact replay](../code/rank21-fifteen-zero-binary-l7.cjs), blob `bacce8f5a5770c41b2adf21004db542150d87031`. Committed replay bytes independently re-executed with all expected summaries and projective regions matching. No fixed numerical target.

At L7, active budget8 and opposite parity give maximal pairs E1/O7, E3/O5, E4/O4, E5/O3, E6/O2. Dominated smaller active sizes are covered by the pointwise canonical mass/cap envelopes (E2=E1). The common mass bound and binary first-sum interval are §68. The union of the exact relaxed interval complement sets has 1127098 distinct (d,b); maximum actual depth58. The five group passes overlap, so their counts are not disjoint. No integer factoring or probable-prime decisions.

Select E1,E3,E4,O3,O2 respectively. For masses2,3,4 generate all reduced canonical digit words through the group's depth ceiling, not just words anchored in a fixed early digit. O3 mass5 is the raw-five carry-free primitive plus scaled two-by-two product; E4 mass6 is the raw-six carry-free chain over the odd-three fork (as in §63), i.e. two primitive terms plus the same product. Thus the latter two exact templates, with all positive primitive depths and r>=2 and nonnegative sorted gaps, are
```
3^-j + 3^-r(1+3^-g)(1+3^-p),
3^-j + 3^-l + 3^-r(1+3^-g)(1+3^-p).
```
At fixed h and selected mass, retain the union of compatible first-sum lower and canonical cap upper bounds for the selected factor; min companion depth is at least ceil(companion mass/2). Actual h is the largest raw depth since these maximal-mass modes have no carry. Increasing the last gap weakly decreases the rational value. The early break is used only after evaluating below the exact depth-specific lower bound; for fixed other depths h is nondecreasing with that gap, and the compatible cap list can only shrink as h increases. The lower bound can therefore only increase when h changes. Reject only by exact necessary conditions. Use the complement-specific indexed interval max(c/B,1−B)<=alpha<=A, then exact divisor, coprime quotient, actual type cap, first-sum and first/second bounded rows. Divisor remainder uses exactly represented integral operands when d<=33, and BigInt otherwise (including every high-depth case). The scalar census table gives group, depth ceiling/actual maximum, complement visits, exact divisor hits, strict quotients, type cap, first row, second row, indexed trials, selected menu and second-row classes:
```
1,7 ; 68/58 ; 882516,957577,473733,136648,122173,62569,1618169 ; 75 ; prior:3468, equal:5, sym:3, lattice:58984, remain:9, third:100
3,5 ; 37/37 ; 505402,553826,265449,19740,5895,2416,78335565 ; 2172 ; prior:617, equal:33, sym:13, lattice:1649, third:100, gap:1, remain:3
4,4 ; 30/30 ; 461141,549078,257529,7913,1743,731,365520113 ; 20163 ; prior:167, equal:26, sym:13, lattice:487, third:34, gap:2, remain:2
5,3 ; 28/28 ; 268300,132584,116632,6629,1261,497,68207381 ; 6149 ; prior:61, equal:18, sym:9, lattice:385, third:20, remain:4
6,2 ; 30/30 ; 521570,199724,172493,28170,6852,2545,19189128 ; 622 ; prior:43, equal:19, sym:7, lattice:2281, third:167, remain:28
```
Total 68758 second visits, of which 4356 prior depth classes,101 equal,45 prior symmetric,63786 positive-cross lattice failures,421 arbitrary-support third-row exclusions,3 zero-cross gaps,46 remaining nonlattice visits. No truncations.

The three gap visits represent two scalar profiles (h,k;u,v)=(3,6;8,577),(4,8;26,5131). In each, no nonlattice alternate exists, the first factor has monic s as its only positive position through the gap, and the second factor has monic 2s as its last positive position in the prefix. Exact first two rows are (9,171),(0,243) and (27,1485),(0,2187), respectively; third zero, fourth zero-cross. The §67 renewal argument proves binomial removability, not a false contradiction at a zero cross.

The 46 remaining nonlattice visits are 43 distinct profiles. Each side has strictly positive s,2s,t coefficients, where t is the first nonintegral multiple of s and its row is the first row; s+t has the unique alternate coefficient row (possibly zero on one side). Every side requires at least three positive vertices: a two-vertex chain has at most two occupied positive positions; two independent vertices have exactly three distinct positive positions a,b,a+b, which cannot be s,2s,t for nonintegral t/s because the smallest is s and either 2s=s+t or t=s+2s. Thus one factor has exactly three vertices and its opponent at most four. All lattice failures occur at positive-cross n, so 1<t/s<=n/2 by §47, since repairing an integer row first requires two noninteger summands. Enumerate all four three-node forests and all raw ideals at s,2s,t and, when its coefficient is positive, s+t; enforce first-nonmultiple prefix and exact mandatory rows in both orientations. The opposing count cap is 15, not a numerical exponent bound. The inherited homogeneous exact polygon/event recursion explores equality regions and strict branches and verifies the monic endpoint degree ratio. The full per-row exact counts, including no truncation, are embedded in the replay and checked byte-for-byte against expected results. There are **750 distinct initial systems, 1339 exact regions, and 5164 coefficient-event steps** across 86 orientations; zero survivors.

Hence the entire active L7 binary lane is excluded. Together with §§66–68, at the only remaining D=21 allocation (15,6) the residual is **fully active binary outer lengths L2–6, dimension one, seven positive vertices**. No increase of the existing D>=21 bound until those lanes close; no unrestricted intrinsic integer complexity bound.

## 70. Complete fifteen-zero active binary outer length six via raw-origin and mass-indexed reconstruction (1 January 2027 UTC)

**Literal-one / exact-state synthesis and existing-idea audit at `e39e9378f3c6049e90447c7b6b672c4d4a87bdae`, replay `7c47c3888f38ec5f53b683e7ef9ac189e28d7fba`.** Checked THEORY.md, both topical indexes, §§1–69 here, state/feasibility §§32–37 and the pinned L7 replay. Section32 provides the exact O4 raw-seven/raw-nine families, §§67–69 the binary scalar and seven-positive-vertex projective completion; no duplication claimed. Strict extension closes the remaining active L6 lane at fifteen zeros. [Replay](../code/rank21-fifteen-zero-binary-l6.cjs), blob `a316c71441e99c8aa310b0fe0632a6cb2afe9df3`. No fixed target.

At L6 active budget9, both factors odd, maximal allocations O2/O7, O3/O6, O4/O5 (dominated smaller budgets covered). Use §68 binary first-sum and canonical mass bound, refined caps §§36,39, and group-conditioned outer complement recursion. Selected O2 mass3 and O3 mass3/5 use §69's canonical digit and two-by-two raw shape menus. Select O4 in the last group, with canonical masses3,5,7,9. Generate all canonical words for m3,5. For m7 or9 use the complete raw-origin classification §32:
```
raw7: 3^-j+3^-r(1+3^-g+3^-l)(1+3^-p), r>=2, 0<=g<=l, p>=0;
raw9: 3^-j+3^-r(1+3^-g)(1+3^-l)(1+3^-p), r>=3, 0<=g<=l<=p.
```
Raw7 is carry-free for canonical mass7. Raw9 has zero or one carry when m9 or7; the largest raw depth H is at most h+1 for reduced canonical depth h. Reduce the numerator by powers of3 before checking exact canonical mass, depth and compatible caps. The raw7 depth-specific lower bound is nondecreasing as the deepest gap increases; raw9 can be clipped at a global relaxed lower bound across all eligible h/m. All loops enforce these monotone necessary lower bounds and preserve every eligible monomial origin. Max depth62 for the O4/O5 group; actual complements reach52, all handled by exact direct division, not factorization.

**Mass-indexed inner interval improvement.** In §69's selected-value index, uniting all cap pairs before searching can perform needless divisor tests on a candidate of the wrong canonical mass. Partition each sorted numerator menu by exact canonical mass m and depth h. For each outer complement and compatible type(m,n;A,B), require h>=ceil(m/2), d−h>=ceil(n/2). For fixed (m,h) search only the union of max(c/B,1−B)<=alpha<=A across types meeting these depth bounds (the minimum lower and maximum upper endpoint is a safe superset). Each actual factor matching an eligible type is in this interval. Final exact type filtering gives the same surviving rows as the broader search. On O4/O5 the direct broad and mass-indexed runs both produced exactly the same multiset of383 second rows; indexed trial visits fell from 2,400,579,140 to 477,043,365 (5.03x fewer; not a runtime or general complexity claim). The exact accepted row multiset was compared independently. This is a reusable improvement to sparse factor reconstruction for arbitrary radix mass caps with the corresponding digit-depth inequality.

The group table gives depth ceiling/actual max; complement, divisor, coprime quotient, type-cap, first, second, indexed trial counts; selected menu size; then second-row classes:
```
2,7 ; 100/100 ; 964099,277774,240997,50351,11936,4062,43799325 ; 1567 ; prior:17, lattice:3776, third:245, remain:23, equal:1
3,6 ; 75/60 ; 338201,145515,127431,9832,1969,654,62696613 ; 14624 ; prior:17, equal:7, lattice:598, third:28, remain:4
4,5 ; 62/52 ; 296601,74821,67662,5634,1059,383,477043365 ; 242691 ; prior:24, equal:18, lattice:319, third:21, remain:1
```
Across all groups, 5099 second-row visits: prior58, equal26, lattice4693, arbitrary-support third-row294, residual28, no zero-cross gap and no truncation. The 28 residual visits represent 24 distinct nonlattice profiles. All have positive first and second entries on both sides, hence each side requires at least three vertices by §69, and one side exactly3. Use the same first-nonmultiple and monic endpoint event kernel; at the first positive-cross lattice failure n require 1<t/s<=n/2. All four three-node forests and both orientations, exact rational region partitions and strict/equality branches, no assumed discretization of weight space. Opponent positive-collected cap15. **328 distinct initialized systems, 542 exact regions, 1799 coefficient-event steps**, zero survivors and zero truncated regions. Full profiles and counts pinned in the replay; committed bytes reexecuted with matching summaries.

Thus the complete active L6 lane is excluded. Together with §§66–69, the sole D=21 allocation (15,6) now has only **fully active binary L2–5, dimension one, seven positive vertices**. The existing global D>=21 bound is unchanged until those lanes close. No unrestricted intrinsic complexity claim.

## 71. Four fifteen-zero active binary L5 allocations and numerator-grouped mass-two reconstruction (1 January 2027 UTC)

**Bounds / exact-state synthesis and existing-idea audit at `1ad4e77ddcfb6390d23904c91fa6d750f89ae119`, replay `c07a367249e55207d26419da9b31a84aef6a8f11`.** Checked THEORY.md, both topical indexes, §§1–70, state/feasibility §§32–38 (new E10/O11 menus affect L2/L3 only), and pinned L6 common kernel. Strict extension of §29, §47 and §§69–70: close E1/O9, E3/O7, E7/O3 and E8/O2 at fifteen zeros, seven positive vertices. [Replay](../code/rank21-fifteen-zero-binary-l5-four-groups.cjs), blob `fcda07a42eb8aa186ed9976917847872fb0ce3a8`, checks the Git blob hash and reuses the common prior cap, sparse origin and projective kernel instead of copying it. No fixed target.

At L5, total active budget10, maximal even/odd allocations E1/O9, E3/O7, E4/O6, E5/O5, E6/O4, E7/O3, E8/O2. E2/O8 dominated by E1/O9 (even2 equals even1). Apply the common cap, interval, canonical mass and first-sum bounds of §§68–70. Select canonical E1 mass2, E3 mass2/4, O3 mass3/5, and O2 mass3 in the named four groups; all canonical words at small masses, and the exact O3 raw-five product template at mass5. The E3/O7 direct menu includes all depth-conditioned canonical four-token words; actual high depth132 is handled exactly, not via probable primes.

**Numerator grouping for mass-two selection.** Every reduced canonical mass2 selected numerator is 3^r+1, r>=0. For fixed u, several h may occur in the relaxed scalar menu; the exact division u|a is independent of h. Group all admissible h by u, test u|a once, find v=a/u, then test each h with k=d−h against exact mass/type/depth, first sum and rows. This enumerates the same scalar candidates as the depth-indexed loop, reducing repeated cap computations when a numerator is not a divisor. In E1/O9, 630 selected (u,h) entries collapse to37 distinct u. The numerator-grouped run and prior depth-indexed run independently matched the entire multiset of31096 second rows. This is an exact equivalence of the two reconstruction methods, not a new integer factorization theorem. It may trade extra inexpensive modulus tests for fewer interval evaluations; no unmeasured runtime claim. Other groups use the mass-indexed loop §70.

Counts: group; depth ceiling/actual max; complement, divisor hits, coprime quotient, type-cap, first, second, divisor trials; menu; second classifications. E1/O9 divisor and quotient counts are numerator tests, before splitting its admissible h, unlike other groups.
```
1,9 ; 259/137 ; 1275298,2406935,1246704,250128,234550,31096,46453593 ; 630 ; prior:122, sym:1, lattice:30667, third:250, remain:52, equal:4
3,7 ; 132/132 ; 354697,196993,92716,21847,10179,3338,126586413 ; 39140 ; prior:134, equal:7, sym:3, lattice:2913, third:269, remain:12
7,3 ; 87/87 ; 178529,45243,40425,9202,2446,865,84768114 ; 108364 ; prior:22, equal:16, sym:3, lattice:742, third:70, remain:12
8,2 ; 101/101 ; 623189,165896,141920,36784,11954,4523,21508040 ; 5291 ; prior:17, equal:32, sym:3, lattice:3880, third:538, remain:53
```
Overall 39822 second visits; {"prior":295,"sym":10,"lattice":38202,"third":1127,"remain":129,"equal":59}. No zero-cross gap or truncation. The 129 residual nonlattice visits represent116 distinct profiles, every one having strictly positive s,2s,t on both sides. Apply the exact three-side projective classification of §69; both orientations, all four three-vertex forests, opponent cap15, first nonmultiple t<=n/2 at the first forced positive-cross failure. **2350 initial systems, 3742 exact regions, 13562 coefficient-event steps**, zero survivors and zero truncated regions. Full expected profile census and region/event counts pinned in the replay. Exact committed bytes were reexecuted using the hash-verified L6 kernel and all results matched.

These four groups are completely excluded; the active L5 frontier at (15,6) is limited to E4/O6,E5/O5,E6/O4. L2–4 still remain. D>=21 is unchanged. No unrestricted intrinsic complexity assertion.

## 72. Fifteen-zero active L5 E4/O6 closure and E5/O5 bounded certified-factor lane (1 January 2027 UTC)

**Bounds / literal-one synthesis and existing-idea audit at `c0cf44af312cd3efd088a151378c0af2cdc329ec`, replay `c0cf44af312cd3efd088a151378c0af2cdc329ec`.** Checked THEORY.md, both topical indexes, §§1–71 here, state/feasibility §§32–38 and the pinned L6 sparse/projective kernel. Sections63,69 classify the E4 raw-six family; §70 supplies exact mass-indexed sparse division; §71 covers four other L5 allocations. The strict extension is complete E4/O6 at active budget10 and E5/O5 through depth52. [Replay](../code/rank21-fifteen-zero-l5-e4-e5-low.cjs), blob `160749733142c9b26ddd6a2a0f9c065624e158b2`, reuses the byte-pinned L6 proof kernel. No fixed target.

In E4/O6 select canonical E4 mass2/4 by all canonical words, mass6 by the raw-six chain over an odd-three fork: two primitive reciprocal terms plus scaled product of two two-term factors. The depth-conditioned interval and mass-indexed direct divisor loop of §§69–70 give a complete finite cap relaxation, with d<=101 and actual max101. No integer factoring or primality test. Counts (complement, exact divisor, strict coprime quotient, type cap, first, second, indexed trials): 375563,107019,49510,8940,3340,1218,621983364. Selected556219 (u,h) words. Second classes prior118, equal6, symmetric5, lattice961, arbitrary-support third118, residual10, no gap/truncation. The ten residuals have positive first and second coefficients on both sides. At r7 use the exact three-vertex projective atlas §69, both orientations; 168 initial systems,287 regions,1081 event steps, zero survivors. Complete E4/O6 closure.

For E5/O5 at d<=52, a is even and its odd part <=3^52/2<3317044064679887385961981, the proven first-13-prime-base threshold used in §§36,39. Use exact checked integer factorization (product verified) and all indivisible prime-power allocations to the even factor, including the entire two-power, and to the odd factor. For each coprime nonunit split try all h,k=d−h satisfying strict subunit and exact canonical mass/type cap. Enforce first-sum and both unique coefficient rows. Counts (complement, strict bins, cap/depth, sum, first, second): 193893,1966457,5349,4763,1506,567. Second classes prior72,equal19,symmetric6,lattice408,third53,residual9. The nine residuals have positive s,2s,t on both sides; exact projective atlas yields120 initial systems,223 regions,804 steps, no survivors or truncations. This closes every low/mid-depth E5/O5 case; no high-depth factorization is assumed. Both computations were independently repeated after runtime replacement with identical counts, and the replay source and dependency bytes were verified. The full standalone wrapper is retained for independent rerun.

At L5 the remaining lanes are **E6/O4 and d>=53 E5/O5**. A depth-streamed high E5 origin replay has been staged, with no closure inferred from pending execution. L2–4 remain. D>=21 unchanged; no intrinsic bound asserted outside canonical normalization.

## 73. Fifteen-zero L2 canonical mass-three and mass-five exclusion (1 January 2027 UTC)

**Cross-lane / swarm synthesis and existing-idea audit at `6155319b5d149ba7e1076a55ace4aa52e1cd0e7d`, replay `6155319b5d149ba7e1076a55ace4aa52e1cd0e7d`.** Full project roster rechecked: 762 accessible records/16 pages, 19 ordinary and one Work, zero supported sends. Checked THEORY.md, both topical indexes, §§1–72 here, state/feasibility §38 and pinned cap/source dependencies. Section39 closes corresponding fourteen-zero small canonical mass classes; the strict extension uses the E10/O11 caps to complete fifteen-zero counterparts. [Replay](../code/rank21-fifteen-zero-l2-mass-three-five.cjs), blob `85b858fa5cf111a42bdcf86b10564547c01427e6`, verifies both dependency Git blob hashes and reruns from the canonical cap tables. No fixed target.

At L2, pure already removed, two odd strict subunit factors are individually >2/3 by §39's grid/parity lemma: c=1−3^-j−3^-d>=2/3−3^-d, each exceeds c, own reduced depth h<d, equality2/3 has even numerator and is impossible. The maximal active allocations at budget13 are O2/O11,O3/O10,O4/O9,O5/O8,O6/O7. Since O3 mass5 cap17/27, any canonical mass3 side may be relaxed to the O2 menu with the O11 companion, and any canonical mass5 side requires budget>=4 and has greedy cap25/27 even at larger supplied budgets, so may be relaxed to the O4 menu with O9 companion. This uses value-cap containment, not realizability at the smaller budget.

For mass3, >2/3 forces two first thirds and the deepest token; selected numerator u=2*3^(h−1)+1. Its cap7/9 forces j1. For mass5, absence of two first thirds bounds value by1/3+2/9+2/27<2/3, so the canonical word has depths(1,1,i,l,h),2<=i<=l<=h, and cap25/27 forces j<=2. In either case generate every canonical numerator and check exact complement division, strict coprime quotient, type cap and first sum, then both unique bounded rows. The depth limits are computed from canonical mass product d<=floor((MN+1)/2) and h<=d−ceil(N/2); all BigInt, no factorization. Counts (complement visits, selected words, divisor matches, strict coprime quotient, exact cap, second row, trials):
```
M3 D392 H261: 386,260,89,79,53,12,49921
M5 D173 H138: 335,437852,102,60,25,7,35662749
```
M3 second rows: prior1, positive-cross lattice11. M5: prior1, positive-cross lattice4, arbitrary-support third2. No gaps, residuals or truncation. Exact committed-byte replay reproduced every count. Hence every fifteen-zero L2 active factor of canonical mass3 or5 is excluded independently of positive rank.

For the remaining L2 scalar inventory, both canonical masses>=7. O2/O11 and O3/O10 are entirely removed, and O4/O9 is removed since O4 mass7/9 cap<=2/3. By §39's high O5 mass lemma only O5 mass7 remains at individual value>2/3, so O5/O8 has masses (7, odd7..37). O6/O7 permits O6 mass7,9,11,13 and O7 mass7,9,11,13,15,17,19,21, subject to exact cap matching. Prepass: for each d4..D, j1..d take a=3^d−3^(d−j)−1, keep types with 2d−1<=MN,c<=AB,c<A,c<B. Group O5/O8 D130:367 complement visits, j1:127,j2:120,j3:120; actual dmax130. Group O6/O7 D137:428 visits, j1:121,j2:102,j3:102,j4:102,j5:1; actual dmax124. Group visits overlap and this is only a necessary scalar relaxation. In particular j4/5 cannot be discarded merely by the fourteen-zero symmetric O6/O6 cap. All remaining high cases need exact proof. L5–L3 still have their separately recorded frontiers; D>=21 unchanged.

## 74. Complete fifteen-zero active binary outer length five by depth-streamed raw-origin inversion (1 January 2027 UTC)

**Literature / bounds synthesis and existing-idea audit at `b801cd09003ce0ef31ecb81a7eaa0adf1fb47e72`, replay `b801cd09003ce0ef31ecb81a7eaa0adf1fb47e72`.** Checked THEORY.md, both topical indexes, §§1–73 here, state/feasibility §§32–39 and both L6/E5-stream dependencies. [Altman, Integer Complexity: Representing Numbers of Bounded Defect](https://arxiv.org/abs/1603.06122) obtains finite low-defect polynomial covers with truncation for intrinsic integers. Here the finite origin catalogue instead comes from fixed normalized fractional reciprocal active-zero budget and canonical mass/carry price; the two results are compatible but neither implies the other's precise scalar exclusion. §§32,63,70 furnish prior raw-origin templates and indexed divisor loop; §§71–72 close all other L5 branches. Strict extension is the two remaining active L5 sublanes. [Replay](../code/rank21-fifteen-zero-l5-final-replay.cjs), blob `9c6d2e587074fc4edfe852952a0451a9fda3306f`; [streamed high E5 kernel](../code/rank21-fifteen-zero-l5-e5-high-stream.cjs), blob `7a1c39327eb6c7ed46d69ecb2f9ab292bc37e059`. No fixed target.

### E6/O4 complete

Select O4 with canonical mass3,5,7,9. Exact canonical words m3/5; raw-seven and raw-nine origins for m7/9 as in §70, including one-carry raw9→m7 and raw H<=h+1. Apply §70's mass-indexed complement-specific interval, strict coprime quotient, actual type and first sum. The broad cap d<=83 is attained in the relaxed complement list. Full census (complement, divisor, strict quotient, cap, first, second, indexed trials): 210678,50083,45381,5288,1377,517,1636312379. Selected3090624 words. Second classes prior40,equal17,symmetric4,lattice379,third59,residual18; no gap/truncation. Every residual has positive s,2s,t on both sides. Exact three-vertex projective atlas §69, both orientations:278 initial systems,596 regions,2371 steps, zero survivors. This entire group was independently repeated after runtime replacement with identical counts.

### E5/O5 high depth: complete raw-origin catalogue

Depth d<=52 already closed in §72. At d>=53 require 2d−4<=MN, so even selected M>=6. The refined O5 cap menus give M=6,8,10 (any smaller impossible). For M8 the companion mass>=13, cap<=4/9, hence alpha>=5/9. For M10 the companion mass>=11, cap<=2/3, hence alpha>=1/3; if reduced selected depth h>=52, mass11 companion cannot fit d<=57 with k>=6, so companion mass>=13 and alpha>=5/9. All eligible high complement depths d53..87, exactly35356 visits, disjoint from193893 low/mid visits (total229249 group complements). Relaxed h ceiling78. M6 is generated by exact canonical six-token digit words; no raw realization test needed.

For M>=8 a unit contraction to effective budget<=4 has raw cap6 and is impossible. Exact five-zero even root partitions (§22) are a unary odd-four child, or two odd-two children. For M8 and10 the complete raw shapes are (parameters all positive primitive depths, nonnegative gaps as indicated):
```
T8: 3^-j+3^-l+3^-r(1+3^-g+3^-q)(1+3^-p), r>=2,g<=q;
T10 star: 3^-j+3^-l+3^-r(1+3^-g)(1+3^-p)(1+3^-q), r>=3,g<=p<=q;
T10 direct: 3^-j+3^-r(1+3^-g+3^-l)(1+3^-p+3^-q), r>=2,g<=l,p<=q.
```
T8 is carry-free for M8. T10 allows at most one carry for M8/10. For T8, absence of a first-third primitive gives S<=2/9 and carry-free product<=26/81, total<5/9. Thus order j=1, and l=1 or r=2 because r>=3 gives finite product<1/9. T10 star product with at most one carry has no canonical digit before depth3 (state §35), hence product<1/9. Since alpha>=1/3, at least one primitive is first-third, j1. If raw H>52 then reduced h>=52 (at most one carry), so alpha>=5/9 forces l1 also. For T10 direct when r>=3, even one internal carry can create at most one depth2 token; the remaining six canonical product tokens at depths>=3 give cap1/9+2/27+2/81+2/243=53/243<2/9. With no carry the finite product is <1/9. Thus alpha>=1/3 forces j=1 or r=2, and if H>52 then alpha>=5/9 forces r2. These are necessary value/carry inequalities, not empirical cutoffs.

### Depth-streamed exact reconstruction

For fixed canonical depth h, raw H=h or h+1 (one deepest carry can reduce raw depth by at most one). Enumerate each raw template by the boundary attaining H: either a primitive at H, or deepest product term at H with its scale or last gap determined by that equality. Disjoint boundary choices avoid an outer full-depth Cartesian duplication; exact sparse digit carry normalization verifies canonical mass, reduced depth and eligible value. Store only the current h menu by canonical mass, not the entire multi-million-word catalogue. This is an exact change of enumeration order; since every raw origin has a deepest parameter, the union over h is exhaustive. No omission upon memory exhaustion. Each sorted mass/depth menu is then joined with the pinned high complement inventory, with exact interval from §§68–70 and h/k canonical mass-depth conditions, direct BigInt divisibility, strict coprime quotient, exact mass/cap, first sum and coefficient rows. The complete streamed run evaluated139621134 raw shape visits and4945949 selected canonical words across depths, with finite peak storage for one depth only. Counts:
```
high complements 35356; divisor3966; coprime1947; type cap143;
first62; second22; indexed divisor trials2189064488.
```
All22 second visits close:19 positive-cross lattice failures,3 arbitrary-support third-row exclusions, zero gaps, residuals or truncations. The streamed kernel bytes were committed before execution finished and verified identical to the executed function. The final combined standalone wrapper checks both hash-pinned dependencies and stores exact expected summaries/rows/region results; its syntax and bytes are verified, and the individual exact censuses have executed as reported (no claim of a second full 2.19-billion-trial wrapper run). Every rejection is justified by the stated symbolic bounds or exact row arithmetic.

Hence §§71–72 and this section exclude **every active L5 binary branch** at fifteen zeros and seven positive vertices. Combined with §§66–70, at the only remaining D=21 allocation (15,6), the residual is **fully active binary L2–4, dimension one, seven positive vertices**. Section73 additionally excludes all L2 canonical mass3/5 sides; state §39 excludes high O6 mass13. Necessary D>=21 remains until the last lengths close. This is general reciprocal structural theory, not an unrestricted integer-complexity bound.

## 75. Fifteen-zero L2 residual certified factor census: 390 complete, 80 retained (1 January 2027 UTC)

**Exact bounds / consolidation audit at `f86e8046082a7f222d1aef6feae79adf5fa2f395`, ledger `7ae1172cd72c15f3831dc4a553815f1e9ffe0d9b`, replay `f86e8046082a7f222d1aef6feae79adf5fa2f395`.** Checked THEORY.md, both topical indexes, §§1–74, state/feasibility §§32–39, E10/O11 table replay and prior L2/L3 certificate ledgers (Git blobs pinned). Section39 used analogous certified residual factoring at fourteen zeros; §73 excludes every canonical mass3/5 factor in the fifteen-zero L2 lane. Strict extension resolves most of the remaining exact scalar complements and explicitly preserves unresolved cases. [Certificate progress ledger](../code/rank21-l2-factor-certificates-progress.json) and [independent replay](../code/rank21-l2-factor-certificates-progress-replay.cjs), blob `884ae2a37a23c7073b704f283ecdaabb9462c909`. No fixed target.

Keep the two residual maximal allocations O5/O8 and O6/O7, both canonical masses>=7 and both individual caps>2/3. Use the broader §73 prepass (before the new state §39 O6 mass13 exclusion), deliberately retaining a superset. Union over both groups gives470 distinct a=3^d−3^(d−j)−1. Prior certificate ledgers already cover210. Using actual integer split products, a deterministic first-13-base primality verification below3317044064679887385961981, and recursive Pocklington above that threshold, discover180 additional complete prime factorizations and109 new Pocklington certificates. Bounded modular factor searches and probable-prime screening were used only to discover candidate splits/certificates; none constitutes a rejection or primality proof. For a certified larger prime n, verify the exact prime product F|(n−1), F²>n, and Fermat and gcd witnesses for each prime factor of F, recursively. Every certified factor of every complete and partial split is independently verified; unresolved cofactors are never treated as indivisible primes.

The exact standalone replay independently verified **1241 distinct primes/dependencies**, checked split products and all coprime nonunit prime-power allocations for the390 fully factored complements, and verified only the known-prime product/cofactor identity for the80 pending ones. Counts:470 complement values,390 fully certified,11434 nonunit ordered allocations,14 matching exact denominator/mass/type cap and first-sum tuples,3 first rows,2 second rows. The two second rows are (h,k;u,v)=(6,27;703,7614750262391) (forced lattice positive-cross failure n3, residual1314603361039848) and (6,32;575,1566204890055643) (arbitrary-support third-row exclusion). No geometric or truncation exception. Thus every fully certified complement is excluded. Complete committed-byte replay matched.

The80 pending entries (28 j1,21 j2,20 j3,11 j4) include exact d,j,a, certified prime multiplicities and unresolved cofactors. The last are *not* factored by assertion. Their O6 high canonical mass13 types can now be dropped by the independent state §39 carry theorem; this does not by itself eliminate any of the80 entire complements because another type may remain. The O5 mass7 high raw origins proved in state §39 and the anchored canonical high-digit classes for O6 will be used for direct exact reconstruction rather than trusting a factoring cutoff. This is meaningful partial progress, not L2 closure. Remaining active binary lengths L2–4; D>=21 unchanged.

## 76. Complete residual O5/O8 L2 branch by high-value origin inversion (1 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at `89a97d9143a9ad70a6866059d57913e19be7fd0a`, replay `89a97d9143a9ad70a6866059d57913e19be7fd0a`.** Checked THEORY.md, both topical indexes, §§1–75, state/feasibility §39 and the pinned L2 certificate progress, cap and sparse-kernel dependencies. The high O5 mass7 origin theorem is prior (state §39); §§73,75 exclude small masses and certified complete complements. Strict extension resolves the O5/O8 type of every still-uncertified complement *without* further factoring. [Exact replay](../code/rank21-l2-pending-o5-origin-replay.cjs), blob `a61e1fcc4f264898c146d69b04684b410d19ef18`, verifies three dependency hashes and reruns all counts. No fixed target.

Among the80 unresolved complement numerators of §75, 69 are compatible with an O5/O8 type after applying the strict >2/3 parity/grid inequality and exact mass/cap/product bounds. Odd-five high canonical mass must be7 after the mass3/5 exclusions and §39's high-mass>=9 theorem. State §39 proves exactly two raw origin families for high M7: three primitive terms with one fixed first-third and a carry-free scaled two-by-two product, with the second primitive first-third or product scale depth2; and the one-carry family 1/3+(2/3)(2/3+3^-g+3^-l),2<=g<l. The second family's deepest canonical depth is h=l+1. The first family's raw and canonical depths equal h (no carry); partition by whether deepest primitive or deepest product term attains h. For each h up to111, generate the corresponding full words, reject carry or nonreduced/non-high states, and retain the exact cap interval implied by a and each compatible O8 companion mass/depth. Merge equal numerators within h. The streamed menu uses at most one depth's candidates at a time. Exact direct division by the pending a's, coprime quotient, actual canonical mass and cap, first-sum checks. No primality assumptions for any of the pending cofactors.

Counts:69 pending group complements; 31623900 raw origin visits; 4837299 selected canonical words over all h; 66546015 exact divisor trials;4 divisibility hits,4 strict coprime quotients,**0 compatible companion cap/mass states**, hence zero second rows. Standalone committed-byte replay matched every count. Therefore every O5/O8 L2 type is eliminated, including all uncertified complements previously compatible with that type. Every pending complement with only that group is now excluded. State §39 also removes O6 mass13 at individual value>2/3. Filtering the80 pending entries by O6/O7 and selected mass9 or11 gives **48 remaining distinct complements** (17 j1,11 j2,9 j3,11 j4); no selected mass7 occurs in these high pending cases. This is the complete remaining L2 inventory, not full L2 closure. L3 and L4 remain. Necessary D>=21 unchanged.

## 77. L2 O6/O7 residual j2–4 complete, only seventeen j1 complements remain (1 January 2027 UTC)

**Exact literal-one / swarm synthesis audit at `2c27491ee3808ac752dc9c85d8858405650d7316`.** Checked THEORY.md, both topical indexes, §§1–76 here, state/feasibility §§32–40 and pinned O6 streamed and canonical-leading-digit source dependencies. Section76 leaves48 uncertified O6/O7 residuals (17 j1,11 j2,9 j3,11 j4), selected O6 canonical M9/11. The strict extension closes every j>=2 residual; no factorization is assumed for any of them. [Leading-digit replay](../code/rank21-l2-o6-j3-j4-replay.cjs), blob `bdd510718758e1ac0d2935fb92930eacffbc61df`, [streamed origin replay j2](../code/rank21-l2-o6-final-origin-stream.cjs), blob `4089c6d978f875c4801d97d209a4c4e57e88d81c`. Exact committed-byte replays for both independently matched results. No fixed target.

### j3 and j4 direct canonical words

For a=3^d−3^(d−j)−1, each strict odd factor alpha exceeds c=a/3^d. Since its depth h<d, grid spacing and odd parity give alpha>1−3^-j: at or below that rational grid point there is either equality with an even reduced numerator or a gap at least3^-h, both impossible. Thus its first j ternary digits are all2, with positive remaining tail and h>=j+1. At fixed h and canonical M9/11, the first 2j tokens contribute 3^h−3^(h−j) to the numerator; generate all remaining M−2j canonical digits at depths j+1..h, units nonzero. Intersect with actual compatible companion mass/depth and value interval. For the20 j3/4 residual complements, h<=94, generated16498698 selected canonical words across h/M/j, exact indexed divisor trials79680451, **zero divisor hits**. No geometry required. This is safe even if a candidate word has no admissible tree origin.

### j2 streamlined high-value origin selection

At j2 individual alpha>8/9. Start from the complete O6 M9/11 raw-origin catalogue in state §40. Exact further necessary restrictions:

- T9 three-primitives/3×2 product, carry-free: if only one first-third primitive then S<=5/9 plus product<=26/81 gives71/81<8/9. Hence two first-thirds; r2 since product at r>=3 would be <1/9 and S<=7/9.
- T11 unary direct: with no first-third primitive S<=2/9 and product<=(7/9)^2, total<8/9. If both primitive thirds, product must exceed2/9, so r2 by the one-carry min-depth bound. If exactly one, product>4/9 needs a depth1 digit, possible with at most one carry only with both three-token factors double-leading and r2. T11 unary star impossible: S<=7/9 and product<1/9. T11 odd-four raw5×singleton requires root primitive first-third, since child product<=50/81.
- T13 E4×E1: root first-third since product<=52/81; singleton2/3 since the next possible singleton <=4/9 makes the total <8/9. E4's fork scale r2: if r>=3, its fork product has raw upper4/27 at r3, giving whole alpha<=71/81<8/9; at larger r the bound only decreases. E4×E1 with r2 and one or two leading primitives is retained. T13 E3×O2: root first-third since product<=56/81; leading2 alternatives are impossible (leading-two E3 with leading-one O2 gives product<=40/81; leading-one E3 has value<=2/3, times O2<=7/9 gives<=14/27; both totals below8/9). Thus only double-leading pair retained.
- T15 two specific M9 families: root first-third because O4 raw7 cap<=23/27, times singleton<=2/3; a non-first primitive gives total<=55/81.

Use raw deepest H boundary enumeration; exact sparse carry normalization for M9/11, one raw-depth menu at a time; reduced h<=H<=h+3. For the eleven j2 pending complements Hmax98. The small-prime divisibility mask is a necessary but not sufficient test: if a selected numerator is divisible by one of 5,7,11,13,17,19,23,29,31 and a is not, it is not a divisor. Reject only by that exact residue implication, otherwise test BigInt a mod u. Apply strict coprime quotient and exact type/row filters. Counts:17940709 raw shape visits;219048 selected words (counted over raw H menus, allowing repeat scalar appearances across H);931004 interval divisor trials,445040 excluded by small-prime implication, **zero remaining exact divisor hits**. Committed-source j2 replay matches every count. No unverified factors or unfinished branch treated as negative evidence.

Thus 31 of48 previously pending O6/O7 complements are closed; j2–4 types all excluded, leaving only **17 j1** complements. L2 not yet fully closed since the complete j1 streamed origin run remains underway. Together with L3 and L4, these are the genuine remaining rank21 branches. Necessary D>=21 unchanged.

## 78. Fifteen-zero L4 two small-odd allocations and complete low-depth remaining allocations (1 January 2027 UTC)

**General exact-state / bounds synthesis audit at `04278790807c46239a6e90c0dc8600fd2a8d30e8`, replay `04278790807c46239a6e90c0dc8600fd2a8d30e8`.** Checked THEORY.md, both topical indexes, §§1–77, state/feasibility §§32–41 and pinned common source. Sections30–34 close the fourteen-zero L4 binary frontier. Sections69–74 supply general high sparse origin menus and the seven-positive-vertex exact projective method. Strict extension closes two maximal active L4 allocations and every low-depth case in the other two. [Replay](../code/rank21-fifteen-zero-binary-l4-partial-replay.cjs), blob `942e139a49c5fa2522a5420afcfd9f51b4bce675`, imports the hash-pinned L6 common kernel. No fixed target.

Active budget11 at L4, both factors odd. Maximal pairs O2/O9,O3/O8,O4/O7,O5/O6, with dominated smaller budgets covered. Apply canonical product mass cap and first-sum interval §68; choose O2 canonical mass3 and O3 mass3/5, the latter high raw-five fork template. Use exact indexed sparse divisor reconstruction of §70, no factoring, through all actual relaxed depths387 and195. Counts (complement, divisor hit, strict coprime quotient, type cap, first, second, indexed trials; selected menu):
```
O2/O9: 200145,48209,42257,13000,5185,1888,14284702; 47503
O3/O8: 44147,10516,9354,2853,986,362,36528221; 1376729
```
O2/O9 second classes prior2,equal3,lattice1491,third369,residual23; O3/O8 prior2,equal1,lattice302,third53,residual4. No zero-cross gap or truncation. All residuals have positive s,2s,t on both sides; at r7 use the same exact three-vertex projective atlas; O2/O9 368 initial systems,515 regions,1603 steps; O3/O8 88 systems,124 regions,374 steps. Zero survivors. Both complete computations were repeated independently after runtime replacement with identical results.

For O4/O7,O5/O6 low d<=51, odd numerator a<3^51<3317044064679887385961981, the proved first-13-prime-base threshold. Check full integer factorization and every ordered nonunit indivisible prime-power allocation; all depth-compatible strict subunit factors, actual mass/cap then first-sum and two bounded rows. Counts (complements,bins,cap/depth,sum,first,second):
```
O4/O7:43186,537556,1852,1819,543,199
O5/O6:39624,434622,1245,1211,313,114
```
Classes O4/O7 prior3,equal4,lattice160,third29,residual3; O5/O6 prior3,equal4,lattice92,third12,residual3. Exact three-side geometry 36/40 initial systems,71/88 regions,238/300 steps, respectively; zero survivors and no truncation. The source bytes and dependency hash verified; standalone wrapper checks all counts, with separately executed constituent algorithms as reported (no claim of an extra wrapper rerun).

Remaining L4 branches are precisely higher depths d>=52 of O4/O7 (17116 relaxed complement visits, actual dmax164) and O5/O6 (7784, actual dmax117). The latter may need new raw-origin or verified partial-factor decomposition; incomplete factoring is not exclusion. L2 j1 and L3 still open. D>=21 unchanged, no unrestricted intrinsic complexity assertion.

## 79. Complete fifteen-zero L2 closure by carry-constrained canonical digit-pair convolution inversion (1 January 2027 UTC)

**Exact-state / general structural synthesis and existing-idea audit at `6f4dfe6b6e512d5cbd81c14ee329ef4de4dfacd3`, replay `6f4dfe6b6e512d5cbd81c14ee329ef4de4dfacd3`.** Checked THEORY.md, both topical indexes, §§1–78 here, state/feasibility §§32–42, pinned common cap and residual certificate ledger. The canonical product mass identity, carry budget and sparse origin factorization were prior; state §41 gives exact prefix-capacity carry constraints. The strict extension is a direct *inversion of the canonical digit convolution* with exact carry budget, without finding factors of an evaluated integer, and the complete last L2 closure. [Replay](../code/rank21-l2-digit-prefix-inversion-replay.cjs), blob `c1bd28055f4ec77d4a67b26d82c5cc9ca1cfe3ea`, dependency hashes pinned and exact committed bytes independently rerun. No fixed target.

### General finite digit-pair inversion principle

For radix B and positive strict subunit reduced values A=sum a_i B^-i, B'=sum b_i B^-i, with finite canonical digit arrays, denote product target D=sum d_j B^-j. Let w_j=sum_(i+k=j) a_i b_k be the uncarried product digit multiplicity, and c_j the number of elementary carries from depth j to j−1. Then
```
w_j+c_(j+1)=B c_j+d_j,
c_(j+1)=B c_j+d_j−w_j.
```
All c_j are nonnegative integers. Since the product is strictly subunit c_1=0; at the far endpoint c_(d+1)=0. Given canonical masses M,N and target mass s, total carries C=(MN−s)/(B−1), by digit mass identity. For fixed first digits a_1=A0,b_1=B0, the only not-yet-fixed digits in w_j are a_(j−1),b_(j−1), entering as B0*a_(j−1)+A0*b_(j−1) plus the convolution of earlier positions. This yields an exact forward enumeration: choose these two digits in0..B−1, force the next carry from the displayed recurrence, reject negative carries or cumulative cost>C, keep exact remaining masses and deepest positions, and at depth d check exact masses, endpoint carry0, spent=C and sum of deepest factor positions d. Every actual pair gives one path; accepted paths satisfy every digit balance and hence exactly the target product. There is no evaluated integer factorization, no presumed irreducibility, and no loss from restricting to a tree-specific factor origin. Search guards are recorded as unresolved if reached. If traversal exhausts, a zero pair set is an exact general scalar exclusion. The same recurrence allows leading zeros (the coefficient of a newly chosen digit may be zero); optionally shift a fixed number of leading zeros to make the first nonzero digits explicit, accounting for target depth shift.

Two useful safe pruning rules. First, with A/B support nonzero counts s_A,s_B, raw product has <=s_A s_B occupied positions; one carry can introduce at most one new occupied position. Thus target support size<=s_A s_B+C. At a prefix, bound s_A by current support plus remaining digit mass (and similarly B). Second, after choosing through position i, to supply remaining mass r at most B−1 per later digit, deepest position is at least i+ceil(r/(B−1)) when r>0, otherwise the actual last nonzero position; these two depth lower bounds must add to<=d. No lost admissible branch. These are structural constraints on supplied canonical digit arrays, not pointwise intrinsic complexity claims. This direct carry recursion is particularly useful when the mass product is near-saturated by a dense target: resource C, not the bit length alone, controls the useful prefix pruning. No general runtime-complexity claim.

### Application to the final L2 j1 lane

By §§73,75–77, every fifteen-zero L2 case is eliminated except17 uncertified j1 complements in O6/O7, selected canonical M9/11, companion allowed masses as in the exact cap prepass. State §39 excludes high O6 mass13 independently. For these residuals a=2*3^(d−1)−1, target canonical fractional digits are 1 at depth1 and 2 at every depth2..d, all occupied. Both strict odd factors exceed2/3 by the L2 grid argument, so first digits a_1=b_1=2. Raw w1=0 and w2=4 force c2=c3=1 exactly. Then the recurrence above starts at j3 with fixed mass2 on each side, spent2, and C=(MN−(2d−1))/2. Enumerate all 17 complement depth cases and all38 compatible canonical mass pairs from the committed ledger/cap prepass. This is a larger scalar relaxation than the high O6 origin catalogue, so does not need to rely on its high-depth enumeration. Exact results:
```
17 distinct complement values; 38 mass/type cases;
14,616,687 total prefix states, largest case10,610,235 states (d79,M11,N21,C37);
0 truncated cases; 0 accepted digit pairs.
```
The final large case was completed with the higher explicit state guard100000000, not rejected at the initial smaller guard. Every actual type is included; complete replay reconstructs the case list from the pinned exact cap theorem and explicit pending ledger and checks every per-type node total. Independent small controls d4..12 enumerate literal divisors at all compatible depths without a coprimality restriction, compare all candidate pairs by exact u,v,h,k, and match199 mass/depth cases (eight nonempty, eight pairs;9090 prefix states). Neither positive nor negative control replaces the recurrence proof. The previously running broad high O6 raw-origin j1 census was superseded by this stronger exhaustive digit inversion and stopped; it is **not** counted as a completed negative census. Exact committed-byte digit-pair replay reproduced the38 cases, all zero.

Consequently the entire fifteen-zero L2 active binary lane is closed. Together with §§66–74 (all triples, pure binaries, active L>=5), and §78 partial L4 work, the sole remaining actual rank21 allocation (15,6) now consists of **fully active binary outer lengths L3 and L4, dimension one, seven positive vertices**. Necessary D>=21 remains until those two lengths close. The new inversion supplies a direct way to attack their high-depth low-carry states without high integer factoring. No unrestricted intrinsic complexity bound asserted.

## 80. Complete fifteen-zero high L4 O4/O7 closure by streamed origin and depth cap (1 January 2027 UTC)

**Exact-state synthesis / existing-idea audit at `41904915c3f190a211aa5275ae21c25c4dabf1f6`, replay `5e78917c27ccdafbc95f9a40df4bffa3e499d546`.** Checked THEORY.md, both topical indexes, §§1–79, state/feasibility §§32–42 and pinned sparse/kernel source. Section32 gives the raw7/raw9 O4 origins and high-value restrictions; §78 resolves low-depth L4 O4/O7. Strict extension closes all high d>=52 for this group, no numerical target. [Replay](../code/rank21-fifteen-zero-l4-high-o4-replay.cjs), blob `95b1d4e3c8759643e3578049373d0d31bf7b403a`, committed bytes independently rerun with exact matching counts.

For active O4/O7 at high d>=52, canonical cap prepass yields17116 complement visits and actual d<=164 (raw ceiling229). Select canonical O4 mass3/5 all words, mass7/9 complete raw7 or raw9 shape. Outer complement mass2 or4 gives c>=2/9−3^-d, so each odd subunit factor strictly exceeds2/9 by its own reduced grid and odd parity. Raw7 carry-free (primitive over 3×2 product, r>=2) implies j1 or r2 by §32; otherwise alpha<=53/243<2/9. If selected h>106 in the raw7 branch, companion mass>=37 (with mass<=35 the product digit bound d<=124 and companion depth gives h<=106), companion cap<=4/9, hence alpha>=5/9 and both j1,r2 are forced by the carry-free product cap. Raw9 star with at most one carry (M7/9) has product cap80/729 and alpha<=323/729 by §32, requiring primitive first-third (otherwise alpha<=161/729<2/9) and companion beta>=406/729; the O7 cap therefore requires companion mass<=35. Thus d<=159, h<=141 for M9, h<=106 for M7; raw H<=h+1, so H<=142. These are symbolic necessary restrictions. For fixed canonical depth generate exactly boundary raw7 shapes and raw9 star product deepest H=h or h+1, normalize sparse carries and test exact mass/depth and compatible value. Stream by h and use the exact mass-dependent divisor interval §70; small-prime mask only rejects when a small prime dividing u does not divide a, never as a primality assertion.

Complete census:17116 high complement visits;1855559 selected canonical words;28539385 raw-origin visits;475300614 interval divisor trials,220540059 rejected by necessary small-prime mask;2336 exact divisibility hits,2136 strict coprime quotients,21 actual cap/mass states,3 second rows. All three exact bounded rows close by forced positive-cross lattice failure; no geometry required, no gaps or truncation. Selected reduced depth stream max131. Full replay from committed bytes independently reproduced every count.

Therefore O4/O7 at L4 is completely excluded, and **only high d>=52 O5/O6 remains at L4**. The complete L2 closure in §79 leaves L3 and this residual L4 branch at rank21 allocation (15,6). State §42 supplies the required odd-five origin catalogue for the outstanding O5/O6 high-depth cases; the new exact digit-pair inversion §79 may also exclude low-carry types without sparse factoring. D>=21 unchanged. No unrestricted intrinsic integer-complexity assertion.

## 81. Fifteen-zero L3 complete small canonical masses and O3 companion allocation (1 January 2027 UTC)

**General bounds synthesis / overlap audit at `62a2dd3966af9c9dbb480cc962e4f0c7ca1f09de`, replay `62a2dd3966af9c9dbb480cc962e4f0c7ca1f09de`.** Checked THEORY.md, both topical indexes, §§1–80, state/feasibility §§32–42 and pinned higher cap and L6 kernels. Sections35–38 cover related fourteen-zero L3 cases; §79 provides the new digit inversion but these small classes use direct sparse reconstruction. Strict extension closes all even canonical mass2/4, all odd mass3, and the actual O3 companion class at fifteen zeros. [Replay](../code/rank21-fifteen-zero-l3-small-mass-replay.cjs), blob `d6b5facc00f675d040cfa41f6f6c1b38809c81d4`, reuses both dependency hashes. No numerical target.

At L3, pure binary branches already removed. Outer b has canonical odd mass1 or3, so c=1−b/3^d>=1/3−3^-d. Each strict active nonpure factor has value>c; own grid depth h<d forces value>=1/3, and equality would be pure u=1,h=1, excluded. Thus each is >1/3. Active budget12 maximal even/odd pairs E1/O11, E3/O9, E4/O8, E5/O7, E6/O6, E7/O5, E8/O4, E9/O3, E10/O2 (E2/O10 dominated). Use exact state §38 E10/O11 tables.

Any even canonical mass2 side can be relaxed to E1/O11 without claiming feasibility at that price. Value>1/3 forces selected numerator 3^(h−1)+1; h>=1. All complement visits25539 (actual dmax516, broad1026); direct trial1863748, exact divisor49782, strict coprime quotient12738, cap8642, second258. Classes prior8, lattice250, zero residuals. Exact BigInt through every high d. All even M2 closed.

Odd canonical mass3 (after excluding even mass2) is relaxed to E10/O2, selected all canonical three-token words and exact depth/mass-specific cap. Even canonical mass4 with odd>=5 is relaxed to E3/O9 by ordinary greedy cap8/9 and minimum even budget3. Both have value>1/3; the first-third anchor is forced (without first-third a mass3 or4 word gives at most2/9+2/27<1/3). The actual E9/O3 group after both small cuts has odd mass5, represented by the raw-five fork 3^-j+3^-r(1+3^-g)(1+3^-p); j1 or r2 necessary because j>=2,r>=3 gives at most7/27<1/3. Include all raw-gap depths, exact canonical normalization. Use §70 mass-indexed interval and direct coprime division. Counts (complement, divisor, strict quotient, actual cap, first, second, indexed trials; menu):
```
E10/O2:20129,3809,3258,1604,762,344,383545;95769 (actual dmax388)
E3/O9:13129,7297,2544,1245,457,180,22772704;292686 (actual dmax275)
E9/O3:511,209,183,130,18,5,1195775;1498510 (actual dmax326)
```
Classes E10/O2 prior3,symmetric2,lattice252,third51,residual36; E3/O9 lattice150,third28,residual2; E9/O3 lattice5. No gap/truncation. All38 residual profiles have positive first and second rows on both sides and first nonmultiples. The exact projective atlas at r7 (both orientations, all four three-vertex forests) gives E10/O2 4448 initial systems,5236 regions,19921 coefficient events; E3/O9 40 systems,52 regions,170 events. Zero survivors/truncations. Exact constituent computations executed and pinned-source wrapper bytes and dependency hashes verified; full standalone wrapper is available for independent reexecution.

Hence every L3 even M2/4 and odd M3 side is absent, and the actual O3 companion allocation is closed. The remaining L3 maximal groups have even mass>=6, odd mass>=5: E4/O8,E5/O7,E6/O6,E7/O5,E8/O4. Exact merged prepass:17791 relaxed complement values total,12544 at d>=53 (actual dmax310); 151757 distinct high complement/canonical-mass pairs (groups may overlap), with 67472 having carry budget<=12. The prefix digit-pair inversion §79 is particularly applicable to those near-saturated types. L4 only high O5/O6 remains. D>=21 unchanged; no unrestricted intrinsic complexity claim.

## 82. Complete low-depth L3 residual and exact cached prefix carry sieve (1 January 2027 UTC)

**Bounds / exact-state synthesis and existing-idea audit at `cc5a8df47eb4cc5ede9e3236925c14ca48f22104`, replays `cc5a8df47eb4cc5ede9e3236925c14ca48f22104` and `4c2f35dd52f1ca31409e9b130f82b56a8aa7f8e1`.** Checked THEORY.md, both topical indexes, §§1–81, state/feasibility §§32–42 and pinned L6 and digit-pair kernels. Section79 gives the full carry-constrained digit inversion; the strict extension here is a *suffix-independent cached prefix relaxation* that safely excludes whole target families, alongside complete low-depth L3 residual closure. [Low-depth replay](../code/rank21-fifteen-zero-l3-low-residual-replay.cjs), blob `a37e7d910245e10bbd2d71ea3cf0d9e95cd27db8`; [prefix sieve replay](../code/rank21-l3-l4-prefix-carry-sieve.cjs), blob `9c9d3fdde5ce25c1e8e98dfb6558dfd3f0734b24`. No fixed target.

### Low-depth L3

After §81, remaining maximal L3 allocations E4/O8,E5/O7,E6/O6,E7/O5,E8/O4, even mass>=6, odd mass>=5. At d<=52 the numerator a is even and odd part at most3^52/2 below the proven first-13-base deterministic threshold. Enumerate all exact checked coprime prime-power factors with the full two power assigned even, all valid depth splits, actual type caps and first-sum, then unique two rows. Counts (complements,nonunit bins,cap/depth,sum,first,second):5247,74571,1384,1384,379,129. Second classes lattice110,equal1,third11,residual7; no gaps/truncation. All seven residual profiles have both positive first and second entries and positive-cross forced failure. Exact three-node projective atlas yields112 initial systems,232 regions,929 events, zero survivors. Committed-byte replay reproduced all. Thus no d<=52 L3 case remains.

### Prefix carry sieve: exact rejection independent of target suffix

Use the digit balance w_j+c_(j+1)=3c_j+d_j from §79. Fix a target canonical prefix d_1,...,d_K, first factor digits p,q, digit-mass upper budgets M,N, and total carry upper budget C. At step j>=3 choose the next two digits a_(j−1),b_(j−1) in0,1,2, determine the next carry exactly and enforce nonnegativity, cumulative carry<=C and cumulative masses<=M,N. Initialize c_1=0, c_2=d_1, c_3=3c_2+d_2−pq. Maintain the already determined convolution coefficients (adding/removing each new digit's cross-products with earlier digits; no omission). Stop at the prefix boundary after processing d_K. A surviving partial state proves nothing about the suffix; a search cutoff is also unresolved. But **if no prefix survives and no cutoff fired, every target with that digit prefix and those leading digits and upper budgets is impossible**, irrespective of eventual factor degree, exact final masses, remaining carries or later target digits. This is because every genuine product path restricts to an allowed prefix. The test deliberately omits all final-degree/target-suffix conditions. Cache key is the actual prefix (including its length), M,N,C,p,q; no unknown quantities or target-tail-specific condition enters. Exact repeated-key reuse is therefore justified. For any budget-banded implementation one may only reuse a rejection from *larger or equal* mass/carry upper budgets.

L3 alpha,beta>1/3, so p,q in{1,2} without leading zeros. For L4 alpha,beta>2/9 by parity/grid; if the first digit is zero the second is2. Two such factors cannot give c>=2/9−3^-d because their product<1/9; one such factor forces other >2/3 by first-sum, so both first nonzero digits are2. Normalize that one factor by multiplying3, and drop the target's initial zero digit (otherwise the shift is impossible). This case covers both orientations; same canonical masses/carry budget. Otherwise ordinary p,q in{1,2}. Reject a leading choice only if c outside its necessary half-open product interval [pq/9,(p+1)(q+1)/9) on the normalized scale. All possible leading phases thus covered.

### Verified high-depth prefix controls on the full remaining inventories

L3 high d>=53:12544 distinct relaxed complements,151757 complement/mass pairs deduplicated over the five groups. Test C<=12 with prefix K=24, per-prefix guard50000 (no cutoff). 67472 pairs checked,50468 excluded,158024 leading-phase calls but only58792 unique keys,7109604 prefix states. This excludes every compatible type for3880 whole complements, leaving8664 complements and101289 mass pairs, including the unexamined larger-carry types. L4 high d>=52 O5/O6:7784 complements,63889 pairs,31428 low-C pairs checked,1415 excluded,121393 leading-phase calls/41007 unique keys,16613437 states, no cutoff. 727 entire complements excluded,7057 complements and62474 pairs remain. Exact committed-byte replay matched. These counts are complete for the specified prefix relaxation, not a statement that surviving types are realized. The broader direct raw-origin census may still cover already screened states; those are not double-counted as distinct proofs.

Thus all L3 low depth is excluded and a substantial portion of high L3/L4 scalar type families is excluded without factorization or full digit support. Remaining high states need suffix completion or exact direct sparse origins. L2 is already completely closed by §79, and L4 only high O5/O6 remains. D>=21 unchanged; no unrestricted intrinsic complexity assertion.

## 83. Extended L3 prefix budget and full low-carry digit inversion (1 January 2027 UTC)

**Literature / exact-state synthesis and overlap audit at `5c0c077a5e30c0b2509a082af075987589d02a2e`, [replay](../code/rank21-l3-extended-prefix-full-inversion-replay.cjs) commit `5c0c077a5e30c0b2509a082af075987589d02a2e`, blob `56714a2ccddbc0d0e1e45e5eaab30fec702d9565`.** Checked THEORY.md, both topical indexes, §§1–82, state/feasibility §§32–42 and the pinned previous prefix sieve and L6 kernels. §§79,82 give exact full and cached prefix inversion. Strict extension increases the prefix carry budget and fully completes most surviving low-carry types for high L3. No fixed target or assertion of a general runtime class. The source checks the cap prepass, full results, bounded failures and overlap exactly; source bytes and dependencies verified, constituent algorithms executed (no claim of a second entire wrapper rerun).

Begin with the §82 high L3 inventory after C<=12 prefix exclusions:8664 complement values,101289 complement/mass pairs. Apply the exact same 24-digit prefix filter to **13<=C<=20 only**, disjoint from the earlier C<=12 check. Counts:27450 new type pairs checked,6937 excluded,68466 leading-phase calls,27818 distinct prefix keys,18587178 prefix states, zero guard hits. This excludes1315 whole complements from that prior inventory, leaving7349 complements/94352 type pairs under the prefix checks alone.

Separately, for the17004 C<=12 pairs that survived the first prefix pass, perform full digit-pair inversion. Use §79 exact convolution recurrence for arbitrary leading p,q in{1,2}, with the known target digits. Efficient implementation keeps the partial raw convolution in a mutable exact integer array: on adding a digit of one factor, add its products with all prior nonzero digits of the other (and the new pair once); reverse these contributions on backtracking. At each step w_j is known except the two new leading interactions, and the next carry forced. The depth and support lower bounds of §79 apply unchanged. Once both masses exhausted, the tail carry recurrence is deterministic and both depths must add to the target. A guard of20000 prefix states per permissible leading phase is used only to classify unresolved, not to exclude; keep any type with a truncated or incompletely enumerated phase. The ordinary prefix filter is reapplied to avoid full traversal of impossible leading phases. Exact full results:
```
types attempted17004; complete zero-pair types14358;
truncated types2464; complete types with digit-pair solutions182;
594 candidate digit pairs in complete positive types;
136101200 full prefix states, plus6162682 prefix-screen states;
20514 full leading-phase calls.
```
For the 594 fully enumerated candidate pairs, verify exact integer product and reduced depths, then strict coprime quotient, actual type cap, first-sum and exact coefficient rows. Counts:594 pairs,527 strict coprime,389 cap,87 first,19 second. All19 second rows fail the exact forced lattice positive-cross recurrence, no gaps, residuals or truncations. Therefore all182 complete positive types are also excluded. Any type with a truncated leading phase is retained irrespective of other phases. In particular none of the2464 truncated types is silently treated as absence; no factorization assumed.

The two new checks remove disjoint carry ranges. Combining the recorded first prefix pass, second prefix pass and complete low-carry inversion with its coefficient screens gives **6910 distinct high L3 complements, 79812 canonical mass pairs**, of which2464 at C<=12 remain unresolved and22977 total at C<=20. This is the exact remaining necessary scalar inventory under these filters. It can be used to limit sparse reconstruction; surviving types are not asserted realizable. L4 high O5/O6 direct census is still running. Necessary D>=21 unchanged; no unrestricted intrinsic complexity assertion.

## 84. Complete high fifteen-zero L3 E4/O8 exclusion by carry-free interval census (1 January 2027 UTC)

**Existing-idea / literal-one synthesis audit.** At `d733715f6271b838032f17631c303f88696d717e` and replay commit `59546fed852f71e9c8bc02193078438bcb23b8d5`, checked `THEORY.md`, both topical indexes, this packet §§63,74,81–83, state/feasibility §§32–42, the L6 byte-pinned cap/projective source, and the extended prefix inversion source. The E4 raw-six classification and digit-prefix kernel are prior results. The strict extension here is the complete high-depth E4/O8 allocation at L3, not another fixed-exponent certificate or a claim about unrestricted integer complexity. [Standalone exact native replay](../code/rank21-fifteen-zero-l3-high-e4-replay.cjs), blob `d12d4c6978e9d49e24712d19867bc8c1ac9ea90a`, independently compiled and executed with the expected full census.

By §81 the remaining even E4 selected side has canonical mass6 and thus raw6, with no carries and the necessary shape
`alpha=3^-j+3^-l+3^-r(1+3^-g)(1+3^-p)`, `1<=j<=l, r>=2, 0<=g<=p`.
Both primitives and four product tokens are therefore present at their literal depths; the reduced depth is exactly `h=max(l,r+g+p)`. Each depth contains at most two tokens. Since alpha>1/3, either j=1 or r=2 (the other case is at most 26/81). If the depth-conditioned lower bound is at least 5/9, necessarily j=1 and (l=1 or r=2): the cases j>=2,r=2 and j=1,l>=2,r>=3 have respective bounds 14/27 and 44/81. If that lower bound is at least 7/9, necessarily j=l=1,r=2: j=1,l>=2,r=2 has bound20/27 and j=l=1,r>=3 has bound62/81. Equality at either threshold is impossible at mass6 since 5/9 and 7/9 have canonical mass3.

Generate all such shapes at fixed h as two disjoint boundary classes: l=h, or l<h and r+g+p=h. For each compatible complement a/3^d and canonical odd companion mass N, use the interval max(a/(3^d B),1−B)<=alpha<=A, where (A,B) are the exact type caps; additionally k=d−h>=ceil(N/2). Taking the envelope across compatible types only relaxes the interval. Generate the E4 words in the combined depth-specific integer interval, deduplicate by exact numerator, and test all words in each complement's envelope. Prime divisibility masks reject only definite nondivisors; GMP exact division and strict coprimality, canonical quotient digit mass, and individual caps finish the scalar check. Check all first/second rows by the pinned exact modular inverse/projective kernel. No primality assumptions or approximate arithmetic.

The independently rerun prefix-C<=12 filtered E4/O8 inventory contains **7866 high complements**, 63 scalar types, and maximum canonical h=258. Exact shape visits 41,575,379; distinct depth-indexed selected words 3,271,131; indexed interval trials 136,081,819; mask exclusions 66,511,818; exact divisors 2531; strict coprime pairs 691; individual compatible cap pairs 213; first rows 62; second rows 20. All 20 second rows fail (19 lattice, one exact arbitrary-support third), zero residual, gap or truncation. Thus the E4/O8 lane is completely closed (low part §82, small masses §81). The remaining L3 classes are E5/O7,E6/O6,E7/O5,E8/O4, in addition to the high L4 O5/O6 lane. The necessary global D>=21 bound is unchanged until every remaining allocation closes.

## 85. Complete final high L4 O5/O6 branch by exact native streamed origin reconciliation (1 January 2027 UTC)

**General bounds / existing-idea audit.** At `bcc374590f98e0fc0cf7f02523e90071b0c28b4a` and replay `3d49a4534cef8aa9c9dbdc28045e4de429e8ffac`, checked THEORY.md, both topical indexes, §§32,69–85 (prior through §84), state §42, pinned L6 source, and prior high O5 stream `8ae00253b495ba9ca37994df7412d01ba8a5482c`. Prior state §42 proves the complete seven-template odd-five raw-origin catalogue; the earlier stream source specifies but had not completed its full census. Strict extension is the complete finite exact exclusion at L4, with no fixed numerical target. [Native replay](../code/rank21-fifteen-zero-l4-high-o5-native-replay.cjs), blob `a17d2cbd54d99d87eb705aa25ef87127e5756944`; [prior JS raw-origin specification](../code/rank21-fifteen-zero-l4-high-o5-stream.cjs).

At d>=52 for O5/O6 there are7784 complement values and103 mass-cap types. Each selected odd-five factor exceeds2/9 as in §80 and state §42. For M3/5 enumerate complete canonical digit words. For M>=7 use the full seven raw templates T7,T9,T11,T13,T17 of state §42, allowing canonical carry count (T−M)/2<=5. The greatest raw depth H is at most h+5, so stream by H, reconstruct canonical reduced h and exact numerator by sparse carrying, and keep only words in an exact compatible cap envelope. The actual reduced-depth ceiling is106 and hence raw H<=111. The stream visits every boundary case (primitive deepest or product deepest), including repeated depths and zero gaps. There is no approximate inequality: rational interval endpoints are computed with GMP integer floor/ceiling. Prime masks are only necessary divisibility filters. All exact hits are checked for strict subunit/coprimality, quotient canonical mass and individual type caps. Consecutive raw-depth blocks cover precisely H=2..50 and51..111; each completes.

The compiled C++ integer implementation is a direct port of the state §42 / pinned JS origin loops. In the first40 and first50 depths the native result independently matches every prior JS checkpoint (raw shapes, selected words, interval trials, masks, divisor hits, strict pairs and cap survivors). Whole completed census:
```
raw-depth visits: 110
raw shape visits: 6,077,918,537
selected words (depth-stream visits): 58,086,003
exact indexed interval trials: 4,642,468,261
small-prime mask exclusions: 2,107,394,936
exact divisor hits: 1064
strict coprime quotients: 979
individual compatible mass/cap states: 0
first / second rows: 0 / 0
```
Both native blocks ran to completion; the standalone wrapper reproduces the source-pinned input and exact executed native blocks and checks all summaries (wrapper syntax and committed bytes verified; not a claim of a separate whole multi-billion-trial wrapper rerun). Thus no scalar pair passes the canonical mass/cap relaxation, before any row argument. In conjunction with §§78,80, **every active L4 binary branch is closed** at fifteen zeros and seven positive vertices. Only fully active binary L3 at (15,6) remains, with E5/O7,E6/O6,E7/O5,E8/O4; §84 removes E4/O8. Removing just the E4/O8 group labels from the §83 inventory and dropping empty types leaves4391 complements and52063 distinct mass pairs (group visits:12230 E5/O7,11069 E6/O6,16973 E7/O5,16514 E8/O4, with overlaps retained). The proved global D>=21 is unchanged until the final L3 lane closes.

## 86. Complete high L3 E8/O4 exclusion with stronger carry-free odd-four anchoring (1 January 2027 UTC)

**Existing-idea / cross-lane audit.** At `9d3b90ca00a98d6288e81a5b649bee7cd52a6843` and replay `4df17f0e59ce412fc88116c432a63a217d2422cf`, checked THEORY.md, both topical indexes, this packet §§32,80–85, state §§32–42, extended prefix inversion and prior high O4 replay. The O4 raw7/raw9 origins and L4 O4/O7 closure are prior; strict extension closes high L3 E8/O4 (different companion budget and selected depth range). [Standalone native replay](../code/rank21-fifteen-zero-l3-high-o4-native-replay.cjs), blob `81c2c4cf09e726d03f051a962e432fbb0a451c80`, independently rerun and verified all counts. No fixed exponent.

From §83 and §84 retain the exact E8/O4 group tags, including any shared mass types. There are2828 high complements, 16514 group-specific mass-pair visits, and max d232. Select the odd-four side, strictly above1/3 as in §81, with mass5,7,9. Generate all canonical five-token words (an exact superset), and for mass7/9 the complete raw7/raw9 origins from §32/§80. For the carry-free raw7 shape `3^-j+3^-r A3 A2`, r>=2, the raw6 product has at most two tokens per depth. Thus j1 or r2 is necessary, as already proved at the weaker threshold2/9. The new uniform clipping is: if the compatible selected-depth lower bound is >=4/9, then **both j1 and r2**. Indeed if j>=2 the primitive and six carry-free product tokens at depths>=2 total at most35/81<4/9; if r>=3 the primitive plus six carry-free product tokens at depths>=3 total at most107/243<4/9. For the raw9 star with at most one carry, the product cap80/729 from §32 implies j1, since otherwise the full value<=161/729<1/3. Its raw depth differs from the canonical depth by at most1; enumerate H=h or h+1. These conditions exclude no true shape; no empirical depth cutoff is used. Unlike L4 §80, the canonical selected depth ceiling here is199. Exact numerator-word deduplication, mass-specific rational intervals, prime divisibility masks, strict coprime quotient and individual type caps are as in §84. Reorient each pair even-first before coefficient tests.

Native replay (complete independent rerun):58,568,638 raw visits;1,874,577 selected canonical words;57,279,670 index trials;25,175,328 mask exclusions;851 exact divisors;757 strict coprime quotients;47 type cap states;5 first rows and **zero second rows**. Hence E8/O4 is completely closed, with small/low portions already covered by §§81–82. Removing only its group tags from the previous inventory and dropping empty types leaves **4329 complements,37444 distinct canonical mass pairs**. The three remaining high L3 groups have respectively 2795 complements/12230 group pairs (E5/O7),2592/11069 (E6/O6),3790/16973 (E7/O5); group overlaps preserved. By §85 all L4 is closed. No global D>=22 claim yet.

## 87. E6/O6 high L3: 1217 complete factor certificates and exact remaining inventory (1 January 2027 UTC)

**Exact-algorithm / overlap audit.** At `8919013b0a2a1dd488a08f4460ea27609297e2ae`, ledger `91ff05753adb86baf3d3872a9d13ef7901cdc437`, replay `1a9320b4ac4a91466707f51388dec53f8e0bf577`, checked THEORY.md, both topical indexes, this packet §§75,82–86, prior factor certificate replay, L6 and extended prefix inversion. The whole-prime-power allocation method is prior (§75); strict extension is its certified application to 1217 of the remaining high E6/O6 complement values. [Ledger](../code/rank21-l3-e6-o6-factor-certificates.json), blob `c77f23979bddfef662b7a52abf6c2eefc5f9c630`; [standalone verification](../code/rank21-l3-e6-o6-factor-certificates-replay.cjs), blob `421452db275eea93e877599b9e1b6e620473b236`. Full source-pinned standalone replay independently reexecuted and matched all results.

Regenerate the §83 high scalar inventory and retain E6/O6 group tags (removing E4/O8 or E8/O4 does not affect these tags), yielding2592 distinct values. Factor discovery uses bounded heuristic splitting only to propose certificates. Exactly1217 have complete certified prime-power decompositions: every prime node is independently verified either by the proven deterministic thirteen-base bound n<3317044064679887385961981 or recursively by Pocklington. The latter checks a known factor product F of n−1, F^2>n, every factor prime via a strictly decreasing certificate dependency, per-prime witness a^(n−1)=1 mod n and gcd(a^((n−1)/q)−1,n)=1. Verify that all full prime powers multiply to the original complement, with no duplicate prime factors. The ledger contains3288 distinct recursively checked prime nodes. No probable-prime residual accepted; unlisted values are wholly retained.

Each coprime factorization allocates entire prime powers to the even or odd numerator, with the full two-power forced onto the even side. Enumerate all such allocations and positive depths satisfying canonical mass lower bounds, strict subunit values, individual cap and first sum, then the exact first and second rows. Counts:661443 nonunit coprime split visits,155 matching canonical mass splits,21 compatible depth/cap states,21 first-sum states, two first rows, **zero second rows**. All1217 complements therefore excluded in the E6/O6 group. The remaining **1375** E6/O6 high complement values are explicitly retained with no assertion that unlisted cofactors are composite or prime. Other allocation tags on the same complements are not eliminated by this proof unless independently covered. D>=21 unchanged; this is not an intrinsic complexity or fixed numerical certificate.

## 88. Complete high L3 E7/O5 exclusion by threshold-clipped raw origins (1 January 2027 UTC)

**Exact algorithm / existing-idea audit.** At `f7fa5b9137a844c06c0b05e4a2d49c8e4f1a4ff8` and replay `610ed392cd9bfad4eb3f9dd09e3c9b79eab2c3ff`, checked THEORY.md, both topical indexes, §§83–87, state §§42–44 and the complete prior L4 O5/O6 stream. The odd-five origin catalogue is prior; the different companion budget, exact new depth/threshold inventory, and complete E7/O5 exclusion are strict extensions. [Combined native replay](../code/rank21-fifteen-zero-l3-high-o5-native-replay.cjs), blob `bf12913520510c2a3a50fc3731e1a1a438e34b05`, committed bytes/syntax verified. Both disjoint constituent kernels and exact coefficient assessments executed to completion as recorded; no claim of an additional whole multi-billion-visit wrapper rerun.

In the §83 inventory retain E7/O5 group tags (3790 high complements,16973 group mass-pair visits, actual max d188), select the odd-five factor with value>1/3. The source-pinned raw-origin state §42 covers mass>=7 by all seven raw forms T7,9,11,13,17 above the weaker threshold2/9. Complete canonical mass5 words are enumerated directly. The exact canonical selected ceiling is171; raw H<=h+5 gives H<=176. No actual shape omitted. For fixed H,T, take the smallest lower selected value lambda over all compatible mass menus m<=T with h in [H−(T−m)/2,H]. If no such menu exists, skip T. Since any true origin contains an outer primitive <=1/3, and all other raw tokens have depths>=r_min, its value>=lambda forces
```
(T−1) 3^{-r_min} >= lambda−1/3.
```
Use exact rational comparison to bound the common product scale r for each one-primitive template; for T7b choose the first primitive and bound min(l,r), for T11 bound min(J,R). This is precisely the general residual-depth clipping consequence of state §43. Enumerate deepest-product boundaries, including all possible zero/repeated gaps; for the fixed-primitive star templates explicitly fix r and solve the sum of gaps by raw depth H. All actual canonical candidates are normalized, deduplicated by exact numerator at reduced depth/mass, then subjected to individual rational cap intervals, exact divisibility, strict coprimality and actual quotient digit mass. Native pruned and broad streams agree on all word/divisor/cap counts at H2..30.

A second faster exact filter is used for the tail: let U(e)=ceil(3^{18-e}), equal to1 for e>18. Every raw token's scaled value is <=U(e), so any raw profile with sum U(e)<ceil(3^18 lambda) is impossible; the same holds for optimistic depths before completing a parameter. In particular with product fixed, increasing an outer primitive depth j makes U(j) nonincreasing, permitting exact early break, and the same applies to the deepest residual gap for T11. This is an upper interval test, not a rounded value comparison. Cross-check both clipped kernels on H25..35: every selected word count, interval trial, divisibility and cap count agrees (raw visit counts differ). The complete executed partition is old clipped H2..135 and138, faster clipped H136..137 and139..176. All175 raw depths covered once, no gap or truncation.

Exact combined census:
```
raw visits after the respective safe clips 10,078,933,031
selected canonical word visits 63,482,128
indexed interval divisions 1,304,418,655
necessary prime-mask exclusions 554,026,128
exact divisors 663; strict coprime quotients 551
compatible individual cap states 7; first rows 1; second rows 0
```
Thus the complete high E7/O5 allocation is excluded, with small/low parts in §§81–82. Along with §§84–86, **only E5/O7 and E6/O6 remain at fully active L3** in the final D=21 allocation; §87 already excludes1217 E6/O6 complements. No claim yet of D>=22 or an unrestricted intrinsic integer bound.

## 89. Complete high L3 E5/O7 exclusion and reduction to the single E6/O6 allocation (1 January 2027 UTC)

**Exact algorithm / proof overlap audit.** At `b287dd5aa666aaf895807cefff19eb635159d73c` and replay `45ebee08a1e8bdbbe3f0f9bf8cc84fc7fbf1ff39`, checked THEORY.md, both topical indexes, §§74,83–88, state §§32,35,42–44 and the prior high E5/O5 and O5 native replay sources. Section74 provides the E5 raw-origin classification for a different companion budget; strict extension closes the entire high E5/O7 group using the weaker threshold alpha>1/3, with no old companion-dependent depth cutoff. [Native replay](../code/rank21-fifteen-zero-l3-high-e5-native-replay.cjs), blob `b89712b4201273adf592670ac6451450719b4a40`; all constituent blocks executed and exact rows assessed; standalone wrapper syntax/bytes verified.

Retain the §83 E5/O7 tags:2795 high complements,12230 group mass-pair visits, actual max d253, selected canonical h ceiling221. Choose even-five mass6,8,10. All canonical six-token words are enumerated by exact interval-bounded digit recursion. At mass8/10 the complete templates T8, T10 star and T10 direct from §74 apply, with at most one carry. Write primitive depths j<=l when two primitives occur. For T8, if j>=2,r>=3 the two primitives plus six carry-free product tokens total <=2/9+26/243=80/243<1/3, so j1 or r2. For value>=5/9, j1 and (l1 or r2) as in §74; equality threshold5/9 has odd mass, hence cannot give even8. In T10 star, the at-most-one-carry product has value<1/9 (state §35), so j1, and further l1 at value>=5/9. For direct T10 the r>=3 product is <=53/243 by §74, so j1 or r2, and at threshold5/9 necessarily r2. No restriction tied to H52 is used here. For each canonical depth enumerate H=h (T8), H=h or h+1 (T10); partition by primitive deepest or product deepest. When two primitives occur use the exact residual-depth bound on min(l,r), taking the first primitive <=1/3; with one primitive use r. Compatible minimum lambdas are computed from the actual depth/mass cap intervals. For the faster tail kernel additionally use the integer ceil upper profile U(e)=ceil(3^{18-e}) as in §88, breaking the j/l loops only when their optimistic profile cannot meet the compatible lower bound. All conditions follow from positive monotone depths, carry count and exact rational caps. Cross-check both kernels H20..30: every selected word, interval trial, divisibility, strict and cap count matches.

Complete disjoint native depth passes h2..147 (first clipped kernel) and148..221 (integer-prefix clipped tail):
```
depths 220; raw origin visits 3,709,305,775;
selected canonical word visits 59,109,239;
indexed interval trials 1,289,071,811;
necessary small-prime mask rejections 555,381,525;
exact divisor hits 2079; strict coprime 484; cap states 52;
first rows 9; second rows 5.
```
Of the five second rows, four fail the exact forced positive-cross lattice recurrence and one fails the arbitrary-support third row. Zero residuals, gaps or truncations. This, together with §§81–82, closes E5/O7. By §§84–88, **the sole remaining D=21 allocation is fully active binary L3 E6/O6**, at (15,6) with seven positive vertices; §87 certifies1217 of its2592 high complements, retaining1375. D>=21 unchanged until the final allocation is entirely closed. No unrestricted intrinsic complexity theorem is asserted.

## 90. E6/O6: 1985 complete certificates, small canonical masses excluded, 607 complements retained (1 January 2027 UTC)

**Exact bounds / existing-idea audit.** At `813b98fcd4bb6761e8c97a919a88f38278d3e00e`, delta `6b324f3c80f2cbd21a4bc6288cf835be76d68201`, state §45 `d5e82591969ed139688e94492d12b9c8a53cdd72`, and replay `e65a90dbd8d893674cf42f9cb21517d6a7f775a3`, checked THEORY.md, both topical indexes, §§75,81–89, first E6/O6 ledger and verifier. Section87 closes1217 complements and is preserved; strict extensions add768 disjoint certified complements and exclude every remaining even mass6/8 or odd mass7 pair. [Delta ledger](../code/rank21-l3-e6-o6-factor-certificates-delta.json), blob `60a1dbfcd9a57de80065fcb6814bea11c2e897e9`, reuses old proof nodes, [combined independent replay](../code/rank21-l3-e6-o6-factor-delta-and-small-mass-replay.cjs), blob `a1e8146f6879371749a120aa2df42e6fb47c6387`. Full standalone cumulative replay independently executed and matched all counts.

**Cumulative complete certificates:** 1985/2592 high E6/O6 complement values, with5511 distinct recursively verified prime-certificate nodes using exactly the §87 Pocklington and deterministic bounded-primality rules. No incomplete factor set asserted complete. Native allocation uses the identical unitary prime-power subsets (all two-power assigned even) and an exact base 3^10 chunked ternary digit-sum lookup. Each complete quotient is checked for both masses, actual individual caps and first sum. Counts:10,182,123 ordered nonunit allocations,194 compatible digit-mass splits,29 compatible depth/cap states,29 first-sum states,6 first rows and **zero second rows**. The 768 new values are disjoint from the first ledger; 2223 new proof nodes, references to old nodes retained.

**Small canonical-mass closure:** odd mass3 and even2/4 excluded by §81 and low depths §82. After only the first1217 certified complements are removed, no odd mass7 type remains in the E6/O6 inventory (odd mass5 likewise absent after §83). For even6/8, respectively8 and37 complement values remain with those mass tags. Enumerate all reduced canonical words by a depth-specific interval union: for each partially placed prefix and remaining digit mass, greedy placement of up to two tokens per position gives exact extremal tail bounds, and any branch whose attainable numerical interval does not meet the union of compatible per-complement envelopes can be pruned. This is an exact superset of realizable words; no raw shape assumption. Reduced canonical depth ceilings74 and115. For even6:27873 prefix states,1451 selected words,1911 interval visits, zero exact divisors. For even8:1,036,691,343 prefix states,103,065,011 selected words,212,797,074 interval visits,115,226,222 necessary prime-mask exclusions, four exact divisors, two strict coprime quotients and zero individual mass/cap pairs. All depth streams complete, no truncation. Thus every E6/O6 even6/8 case and odd mass<=7 case is excluded.

Removing all certified complete complements and these small mass tags from the remaining inventory leaves **607 complements,1752 distinct mass pairs**, even M10,12,14,16,18 with odd N>=9. The new complete even-six raw catalogue in state §45 covers precisely these remaining selected-side masses. Necessary global D>=21 unchanged until every final complement is excluded; all other rank21 allocations already closed. No intrinsic complexity or fixed-target assertion.

## 91. Cube-root and norm-one Lucas certificates: 2546 of 2592 final E6/O6 complements closed (1 January 2027 UTC)

**Literature / exact bounds synthesis and existing-idea audit.** At `ba03f6845cfc4e01895a7107faa99adf74b30f6b`, delta2 `b122bc674ccedcf4bb0cd34ac5d4794097b0a4a3`, and replay `0fa8874b14a8b3705e471287113a1bcd9776d8b2`, checked THEORY.md, both topical indexes, §§75,87–90, state §§43–46 and both previous certificate ledgers/replays. The stronger certificate criteria are classical in Brillhart, Lehmer and Selfridge, *New primality criteria and factorizations of 2^m ± 1*, Math. Comp. 29 (1975),620–647 ([primary paper](https://scispace.com/pdf/new-primality-criteria-and-factorizations-of-2-1-2qx5k7wzb4.pdf#page=1), especially the N−1 and N+1 criteria). The new repository extension is the explicit independently checkable certificate format and 561 additional disjoint E6/O6 exclusions, not a claim of new primality theory. [Delta2](../code/rank21-l3-e6-o6-factor-certificates-delta2.json), blob `24263c01762f6461aca621d5012f01dceed214e4`; [standalone cumulative replay](../code/rank21-l3-e6-o6-factor-cube-lucas-replay.cjs), blob `c19023a65d61c9672d0da1a351ffeb1fe450f2e0`, executed independently with all summaries matching.

**Minus cube criterion proof.** As in Pocklington, for every recursively proven prime q in F dividing N−1, a^(N−1)=1 mod N and gcd(a^((N−1)/q)−1,N)=1 imply that every prime divisor p of N has p≡1 mod F. If F²>N this already proves primality. If F³>N but F²<=N, a composite N must have exactly two prime factors counted with multiplicity, of form Fa+1,Fb+1 with a,b>=1. Let m=(N−1)/F; then m=Fab+a+b. Since ab<F, a+b<=F. Thus s=m mod F with zero interpreted as F is their only possible sum, and t=(m−s)/F their product. A composite necessarily has t>0 and discriminant s²−4t a nonnegative perfect square giving positive integral roots. If this is impossible, N is prime. Exact integer tests, no probable-prime assumption.

**Plus norm-one certificate and cube criterion.** Let N>2 odd; choose integer D coprime to N. In (Z/NZ)[sqrt(D)], for x with x²−D invertible construct
```
g_x = (x+sqrt(D))/(x−sqrt(D))
    = ((x²+D)/(x²−D), 2x/(x²−D)).
```
Its norm is one. For each recursively proven prime q|F|N+1 verify g_x^(N+1)=(1,0) and gcd(a−1,b,N)=1 where (a,b)=g_x^((N+1)/q), using one fixed D and possibly different x. For each prime p|N, reduction is either the split two-coordinate field algebra if D is a square modulo p, or the quadratic field if not. Its norm-one multiplicative subgroup has size p−1 or p+1 respectively (coprimality excludes ramification). The checked orders imply F divides that same p−1 or p+1 for every q. Thus p≡±1 mod F. If (F−1)²>N, N is prime. If F>=3 and (F−1)³>N, any composite is exactly two factors p=Fa−1 and q=Fb+1 (opposite signs because N≡−1 mod F). Then n>=F(F−1)ab implies ab<F−1 under the cubic bound, so |a−b|<F. Put m=(N+1)/F. Only the two signed residues d=m mod F or d=m mod F−F can equal a−b; set t=(m−d)/F=ab. A composite requires t>0 and d²+4t a perfect square yielding positive integer a,b and the exact factor product N. If neither candidate works, N prime. This is the norm-one version of the classical N+1 cube improvement. All modular inverse, powers, coprimality and integer square checks are exact. Exhaustive congruence controls through40000 gave12916 minus cases (313 composite) and12938 plus cases (483 composite), no false certificate; every eligible prime passed, and835 explicit norm-one witness controls below2000 succeeded.

**Certificate evidence.** Factor discovery (bounded trial/ECM and smooth factorizations of N±1) is heuristic only; all proposed full products are independently checked and every prime is proven with either deterministic bounded Miller–Rabin or decreasing certificate dependencies as above. In cumulative 2546 complete factorizations, 6988 prime nodes checked:6079 deterministic bounded,743 minus-square,57 minus-cube,81 plus-square and28 plus-cube. The delta2 adds1477 prime proof nodes, reusing old nodes, and561 disjoint complements. Native complete prime-power allocation tests11,095,030 nonunit splits,212 matching mass pairs,34 depth/cap states,34 first-sum states,8 first rows and **zero second rows**. Thus 2546/2592 E6/O6 high complement values are excluded. Only **46 high complements,136 distinct mass pairs after the small-mass removal of §90** remain. No inference from unproved cofactors, no claim of final D>=22 yet, and no fixed target.

## 92. Complete final E6/O6 exclusion and global actual collision rank twenty-two (1 January 2027 UTC)

**Global theorem / existing-idea and proof-overlap audit.** At `e992c71ac9270ecc740bbe33e8dcf5dde510ce37`, certificate delta3 `cbfb2c3609f1098b82091d7326c00fcace15c48e`, its replay `ff5578dcfa185883a8d7b8fdd18c6d92a81be84c`, and final origin replay `fd8d330d0bad61d1290b9c65111749003f2213cc`, checked THEORY.md, both topical indexes, saturated forest canonical extraction §§39–60, this packet §§39–91 (especially §§40,43,44,47,66–89), and state §45. The global rank21 barrier and all component exclusions are prior; the strict extension is the final remaining E6/O6 branch and therefore the global rank22 barrier under precisely the same normalized reciprocal witness hypotheses. [Final 36-complement delta](../code/rank21-l3-e6-o6-factor-certificates-delta3.json), blob `b1fb6149aba676fb6a4398df9b879117b510a869`; [cumulative 2582 certificate replay](../code/rank21-l3-e6-o6-factor-final-delta-replay.cjs), blob `d032e581874fec279848ad55c9a6c2621a1a0412`; [complete final raw-origin replay](../code/rank21-final-e6-o6-origin-replay.cjs), blob `b7daf69aede02529167622c3fc192cbe8ed11015`. All constituent depth-streamed blocks executed to completion and exact rows assessed, cumulative certificate replay independently reexecuted, final integrated wrapper checked for syntax and exact committed bytes; no claim yet of an additional complete integrated wrapper rerun.

### Final certificate narrowing

The 36 additional disjoint complete factorizations are independently verified by the §91 criteria, with 94 new prime proof nodes reusing earlier nodes. Cumulative 2582/2592 complete high E6/O6 complements; 7082 recursively verified distinct prime nodes (6145 deterministic bounded,753 minus-square,72 minus-cube,82 plus-square,30 plus-cube). Complete unitary prime-power splits 11,099,526;212 matching masses;34 compatible individual cap/depth states;34 first sums;8 first rows; **zero second rows**. This leaves 10 complements with 39 mass pairs after §90 small-mass removal. We do not infer their absence from any incomplete factorization, nontermination, or probable-prime status.

### Complete factoring-independent raw-tail census

Use state §45's exhaustive T10, T12, T14, T16 and T18 even-six raw forms, with two variants each where specified; active budget6, even canonical M>=10, odd companion mass>=9. For any possible compatible type at reduced selected depth h, actual raw H<=h+4. From the source-pinned compatible complement inventory, h<=181 and hence H<=185. For each H,T take the exact minimum lambda across all eligible mass/depth intervals. Every origin has an exterior first primitive <=1/3, so the minimum other-term depth r satisfies (T−1)3^-r>=lambda−1/3. In the two-primitive simple products this is min(l,r); in T12 min(l,J,R); in T16 min(J,R). These are necessary cutoff inequalities from state §43; exact rational interval tests determine the integer bounds. For each valid product pattern, enumerate the boundary with an exterior primitive deepest, or the product deepest, and all possible nonnegative gap choices, including equality orders. For each candidate raw pattern the optimistic integer prefix U(e)=ceil(3^{18-e}) gives a scaled upper profile. A branch is safely pruned only if its upper profile fails ceil(3^18 lambda); monotone primitive/gap loop cutoffs follow by nonincreasing U. Canonical carry normalizes the raw profile, preserving only exact mass and reduced depth and lower/upper interval. All subsequent divisibility, prime-mask, individual mass/cap, strict coprimality and row checks use exact integer arithmetic. No finite-grid absence is used as proof: the symbolic origin theorem covers every actual origin unrestricted in depth.

The complete recorded depth partition uses supersets of the final10, so certificate progress can be incorporated without redoing completed depths:
- H2..54: first native union deduplication kernel on the607 complements/1752 mass pairs from §90.
- H55..65: memory-bounded native kernel on the same607, streaming each raw T separately (duplicates across T retained, no omissions). Both kernels have identical raw-origin visit counts in overlap H20..25, and the second only increases duplicate word/trial visits.
- H66..185: same per-T stream on the46 complements/136 pairs certified residual in §91. It includes all final10/39 pairs, whose identities are checked by the source-pinned certificate ledgers.

All184 raw depths H2..185 completed, no truncation or missing depth. Combined exact census:
```
raw origin visits after safe clips 363,695,443
selected canonical word visits 338,963,984
indexed divisor trials 1,115,906,090
necessary prime-mask rejections 522,511,867
exact divisors 31; strict coprime quotients 6
individual compatible cap states 2
first rows 1; second rows 0
```
Both cap states occur in the earlier607-value superset, one passes the first row and none the second. In the final46-value H66..185 tail there are zero exact divisor hits (152,091,865 raw visits,147,857,452 selected word visits,417,658,522 indexed divisions). Thus all residual final E6/O6 cases are excluded, including the ten whose complete factorization remains unavailable; the proof is the complete exact scalar-origin relaxation and coefficient test, not a negative factorization result.

### Global theorem: D>=22

For genuinely improving fractional normalized ternary reciprocal witnesses satisfying the established canonical extraction and actual collision hypotheses (saturated forest §§39–60), write actual collision rank D=z+d_+, with z>=11 and d_+>=6. The eleven-zero lane is impossible at every positive rank by §13. Section39 already proves D>=21. At D=21 the only allocations (z,d_+) are (12,9),(13,8),(14,7),(15,6). Section43 completely excludes (12,9); §40 excludes (13,8) and the higher-dimensional modes; §§44–47 exclude (14,7). At (15,6), §§44–66 remove all higher-dimensional and triple modes as specified there, §§67–79 exclude pure binary and active outer lengths2 and>=5, §§78,80,85 close active L4, and §§81–92 close active L3 in every parity allocation, culminating in the final E6/O6 exclusion above. Hence every D=21 possibility is impossible:
```
D >= 22.
```
This is a strict general actual collision-rank theorem for the normalized reciprocal forest model under those canonical hypotheses. It strengthens the D>=21 result, not an unrestricted intrinsic integer complexity lower bound and not a proof of the original dyadic conjecture. The next equality candidates before additional exclusions are (12,10),(13,9),(14,8),(15,7),(16,6); prioritize existing global structural reductions before any new finite work. All historical certificates preserved, no specific dyadic exponent solved.

## 93. Rank-independent thin-ray exclusion through thirteen zeros and stronger multidimensional reserve (1 January 2027 UTC)

**Literal-one / structural bounds audit.** At `d02731948294be3a5d4647696a4e5b6271c83250` checked THEORY.md, both topical indexes, saturated forest §§60,62–64,87, this packet §§13–16,40,43,92 and the pinned symmetric five-side replay. Section40's no-thin-ray computation was stated for positive collision rank<=9, with the sole rank-dependent part the upper bound m<=127 on thin binomial scale. Its remaining scalar depth and transverse tests are rank independent. Strict extension removes that scale restriction and gives a stronger necessary multidimensional reserve under the same z<=13 normalized extraction hypotheses. No fixed numerical exponent.

### Remove dependence on positive rank in the thin-ray table

In §40 a small binomial origin-ray constant u/3^h and larger consecutive progression of length m have d=(m+1)h and exact numerator
```
v=(3^d+(-1)^m u^(m+1))/(3^h+u).
```
The raw product canonical digit bound across all compatible L2..11 menus gives d<=386 independent of positive rank, hence m<=385. For h>=9, m<=41, fully covered by §40's inversion; its h<=8 direct census already covered m<=127. The only newly required scales m128..385 force h<=2. Exhaustively test each reduced u against the necessary complementary digit mass<=11 (before the sharper individual cap tests). Exact906 evaluations, **zero** positive reduced complements of mass<=11. Reproducible exact check:
```javascript
const P=[1n];for(let i=1;i<=386;i++)P.push(3n*P.at(-1));
let visits=0,good=0;
for(let m=128;m<=385;m++)for(let h=1;h*(m+1)<=386;h++){
 let d=h*(m+1),D=P[h];
 for(let u=1n;u<D;u++)if(u%3n){
  let v=(P[d]+(m%2?-1n:1n)*u**BigInt(m+1))/(D+u),b=P[d]-u*v;
  visits++;let x=b,s=0;while(x>0n&&s<=11){s+=Number(x%3n);x/=3n}
  if(b>0n&&b%3n&&s<=11)good++;
 }
}
if(visits!==906||good!==0)throw Error("thin-scale extension");
```
Together with §40's complete old table and transverse contradictions (valid in every pointed dimension>=2), this eliminates every binomial thin origin ray through thirteen zeros at **any positive rank**. Equal Newton ratio1 is excluded by §14 in dimension>=2 as before.

### Two-ray reserve

At z<=13 all arities>=3 are already impossible independently of positive rank (§16). Consider an exposed binary product of Newton dimension t>=2. Restrict to each of two linearly independent common origin rays. State §30 and saturated forest §62 preserve the normalized positive-block forest and constants on that ray; the two raw face spans in each child intersect only in zero. No simultaneous direct-sum assertion for three or more rays is needed. Since a thin binomial ray is now impossible, use the rank-independent side-specific reserves in §§14,16,40: every symmetric or nonsymmetric nonpure survivor requires at least five positive vertices on each ray side. Thus r_A,r_B>=10, total r>=20. In the remaining pure residual (u,v)=(1,242), A requires at least six vertices by its zero-free width test §7, and B requires at least three: a larger one/two-block ray would force A binomial by saturated forest §63, contradicting its positive second coefficient. Consequently r_A>=12,r_B>=6, r>=18. The local grouping reserve of saturated forest §60 gives d_+=r−t>=3t. Therefore
```
nonpure: d_+ >= max(3t,20−t) >=15;
pure:    d_+ >= max(3t,18−t) >=14.
```
In particular at z<=13 a higher-dimensional nonreplaceable reciprocal product requires d_+>=14, and D>=26 since z>=12. This excludes the higher-dimensional part of the rank22 allocation (12,10), as well as all formerly covered low ranks, by a uniform reserve rather than another bounded geometry census. These bounds concern the actual normalized positive-quotient rank and do not transfer to unrestricted intrinsic ones complexity.

### Same symmetric constants at thirteen zeros

Section13 reduces the symmetric h5..33 family through z<=13 to h7,15,25. The five-side synchronized replay §43 uses only these constants, mandatory row identities, positive geometry and homothetic degree, and does not assume a bound on the other side or use a twelve-zero-specific price rejection. Both sides have at least five positive vertices, while (z,d_+)=(13,9) in dimension one has r=10, hence exactly five on both sides. Applying the identical verified §43 state atlas eliminates the symmetric part of this allocation without a new search. The remaining five asymmetric profiles and pure residual are not claimed eliminated here. At (12,10) in dimension one r=11; the earlier five-side theorem requires at least six on its selected side and at least five on the other, reducing the geometry to a six/five split. Global D>=22 unchanged; no implication of D>=23 yet.

## 94. Sharpened conditional paid-lift overhead at collision rank twenty-two (1 January 2027 UTC)

**Literal-one/weighted synthesis audit.** At `18b297c322d540132d0b532abd1accf4db7ceaae`, checked THEORY.md, both topical indexes, saturated forest §60 (fixed split-token lift), the paid normalized budget39 theorem of canonical asymptotic §17.109 and prior peak bounds used in §60, and this packet §§92–93. The exact scale recursion and conditional joint paid budget are prior; the strict extension is their intersection with the new D>=22 theorem and stronger dimension reserve, yielding a new least-overhead necessary screen. No unrestricted integer-complexity conclusion or target instance.

Keep exactly the fixed split-token lift hypothesis of saturated forest §60: for each normalized primitive b_v=3^-j_v choose least actual scale exponents e_v=max(j_v,sum_children e_u). The minimal paid addend charge on the prescribed skeleton is b_lift=q+epsilon, where epsilon=sum_(e_v>j_v)(3(e_v-j_v)-1); each nonzero overhead contribution is at least2. For a genuinely improving exposed component of this lift to which canonical paid budget39 applies, b_lift>=40, and q=z+r=D+t. Hence
```
D+t+epsilon>=40.
```
The collision-rank theorem §92 gives D>=22. For t>=2, saturated forest grouping reserve gives d_+>=3t, and §93 strengthens it to d_+>=max(3t,18−t) when z<=13 (pure/nonpure combined safe bound); otherwise z>=14. For each dimension define a conservative necessary floor
```
G(1)=22,
G(t)=max(22,min(12+max(3t,18−t),14+3t)) for integer t>=2.
```
Thus G(2)=22,G(3)=23,G(4)=26, and G(t)=12+3t for t>=5. This is a relaxation of the possible ranks, not an assertion of existence at a listed pair. For integer D, t<=tmax(D):=max{t:G(t)<=D}; combine with paid lift to get epsilon>=max(0,40−D−tmax(D)). Exact relaxed table:
```
D      22 23 24 25 26 27 28 29 30 31 32 33 34 35
tmax    2  3  3  3  4  5  5  5  6  6  6  7  7  7
epsilon16 14 13 12 10  8  7  6  4  3  2  0  0  0
```
In particular every improving fixed split-token lift of actual collision rank22 requires paid overhead at least16; for dimension one specifically epsilon>=17. No rank22 lift with epsilon<=15 exists under these hypotheses. For an overhead cap E the bound is D>=min_t max(G(t),40−t−E), combined with (not replacing) §60's earlier independent low-overhead and pre-term-cap peak bounds. At E=0,2,4,5,8,12,16,20,24 the combined necessary floors are now35,33,31,30,27,25,22,22,22 respectively (old floors35,33,31,30,27,24,21,18,17). These are algebraic necessary inequalities on a declared skeleton under a fixed literal-power split-token lift; if integer grouping or another skeleton changes the paid charge, do not infer them for that representation without its own exact state. This is a concrete transfer of the new reciprocal rank theorem to a conditional ordinary paid-resource bound, not a universal intrinsic-complexity formula.

## 95. Thirteen-zero rank-nine pure residual excluded and exact five-side rank repair for all asymmetric profiles (1 January 2027 UTC)

**Swarm / structural audit.** At `dfd21bc14bc6f22aa2275660f48314a4fd834559` and replay `94afdeea07d7df9ff053f08f68e12588c2b356d5`, checked THEORY.md, both topical indexes, §§7,15–16,40–43,93–94, saturated forest §§62–63,80 and the pinned rank19 four-side and rank20 one-side algorithms. Prior §40 excludes the pure residual at r<=9. The strict extension eliminates r=10 using a four-vertex larger side, and derives the necessary geometric rank repair for the five asymmetric profiles at this new size. [Pure-four replay](../code/rank22-thirteen-zero-pure-four-side-replay.cjs), blob `ab652a537f01252333a40266077d1115cf358742`; constituent exact replay completed, no target-specific numerical work.

At (13,9), higher dimension and symmetric profiles are gone by §93; binary dimension one has r10. The pure residual from §7, (h,k;u,v)=(3,5;1,242) at outer L7, has first(9,9), second(8,8), overlap(7,7), lattice failure n4. Smaller-depth A needs >=6 positive vertices by its exact zero-free width obstruction. The larger B thus has <=4; <=3 was already excluded in §40. For B exactly4 use the four-vertex raw ideal/interval atlas and exact one-sided support completion of §§15–16, with actual selected-side reciprocal coefficient grid and all mandatory first,second,t,s+t rows. The solver does not impose an opposing support-cardinality cutoff, so A's six vertices need not be enumerated. The executed larger-side initial systems are54 fixed/41 one-parameter/0 two-parameter;145 exact regions,827 coefficient-event steps,50 comparison splits, no truncation/residual. Rejection counts A-support106, empty row26, opposing leading8, opposing beyond5 (A/B names within solver refer to selected versus opposite). The smaller-side four-vertex check also closes26 regions/159 steps; it is not needed for the six/four proof. Total171 regions/986 steps/58 splits, zero survivors. The pinned helper source has an omitted return at the end of its reporting IIFE; the new wrapper inserts only `return out` during loading to deliver the already executed report, with no change to setup, solver or rejection logic. Original pinned bytes are preserved. Thus the pure residual is completely absent from (13,9).

For the **five asymmetric profiles** of §16, r10 and its side-specific rank bound force exactly five positive vertices on each child. The §41 rank-independent third-row test yields (m is count of extra ordered first-band pairs, selected side as indicated):
```
u,v             m passing     selected third scaled entries
26,5131         0,1           4,1 (side0)
244,58805       0..73         219−3m (side0)
19,6215         0,1,2         5,3,1 (side0)
80,7017153607   0,1           12,4 (side0)
120480134045351315251152596516,19   0,1   2,0 (side1)
```
Selected LSM gap signs u_i*gap_i−3*w_i² respectively −165,−119319,−116,−1027,−56, all strictly negative; therefore each profile forces the shared singleton/connected-root T ideal exactly as in §42. In any rank-two distinguished system, the §42 rank-repair lemma applies: the selected third slot 3s is mandatory whenever its displayed numerator is positive. The only zero cases are m73 and m1 respectively in the second and fifth profiles, both odd; by the general ordered-pair parity argument there must then be a diagonal first-band atom at3s/2. Either its raw ideal or a mandatory 3s ideal gives an independent third equation, reducing five-coordinate geometry to at most two free parameters before exact projective event completion. This deduction uses the precise arbitrary-support third-row possibilities, not an assumption of prior lattice completion. The five necessary support atlases remain to be completely traversed; no partial enumeration is counted as exclusion. Consequently (13,9) is now reduced exclusively to five asymmetric five-by-five profiles; global D>=22 unchanged.

## 96. Independent consolidated rank-22 final-ten replay (1 January 2027 UTC)

**Replay consolidation audit.** At `da1576b4221c00e010da9b44be863e9f3bb0c566` and replay `d6d3e008461c5ff206becc39dc48d2eed61526ee`, checked THEORY.md, both topical indexes, §§90–92,95, all cumulative factor certificate DAGs and the state §45 raw-origin source. This is equivalent evidence for the already proved theorem §92, not a new stronger bound. The larger superset proof is preserved; the [direct-ten combined replay](../code/rank21-final-ten-direct-origin-replay.cjs), blob `a8727a5608e584ca5e317acf74cddadd428c5851`, is now the more efficient reproducibility route.

Regenerate from source the final10 complements and39 canonical mass pairs after independently reexecuting all2582 complete prime-power certificates (7082 recursively verified prime nodes,11,099,526 coprime allocations,34 cap states,8 first rows,0 second rows). Apply all state §45 even-six raw origins, separately streaming each raw count T, across **every raw depth H2..185 directly on just the last ten**. Complete native exact census:121,330,351 raw-origin visits;117,688,089 selected canonical word visits;155,947,943 indexed divisor tests;72,268,088 necessary small-prime masks; **zero exact divisor hits**, zero strict/cap/first/second rows. All184 raw depths, no truncation. The complete standalone combined certificate-plus-direct-origin wrapper was independently compiled and executed, successfully reporting remaining=0 and all expected summaries. Thus independent reproducibility of the final D>=22 step is established without a multi-billion-trial superset rerun; the broader §92 exact stream remains a cross-check. No unresolved factorization is treated as negative evidence.

## 97. Persistent projective coefficient-event prefixes: exact continuation and matched work reduction (1 January 2027 UTC)

**Exact-state/swarm audit.** At `fcec1f3410986777dd90ad083a2e4ce81a4d79c4` and replay `0b70aa4f29255c4a2c72a3556db0a0e8f6d4c96c`, checked THEORY.md, both topical indexes, §§15–16,41–43,95–96, state exact support/phase packets, and the pinned five-side projective kernel. The lazy raw-ideal event grouping and exact sign-region splitting of §41 are prior. Strict extension: carry a verified event-prefix state across each subsequent sign-cell split rather than restarting its entire event queue. [Matched old/persistent replay](../code/projective-persistent-prefix-replay.cjs), blob `d87494d491dda3817cf581f36794e9b803d76d85`; constituent source executions compared below. No numerical target.

**General exact continuation lemma.** Suppose on a parameter cell an ordered affine event algorithm has processed a prefix of events. Every completed comparison was either a strict sign or an equality valid throughout that current cell, and every collected coefficient, event emission, mandatory condition and row solve was exact and deterministic conditional on those certified relations. At the start of the next event, store (i) pending affine event forms and all contribution IDs/top/mandatory flags, (ii) collected coefficient vectors and raw-to-collected index maps, (iii) previously generated opponent forms and their coefficients, (iv) monic-top occurrence flags. During that event, whenever a new sign test partitions the current cell, the alternative child states inherit the snapshot from immediately before this event. Then each alternative may resume directly at the snapshot, recomputing only the interrupted event and later events, with no loss or addition of feasible parameter points relative to replaying from the initial event.

Proof: the new sign regions are subsets of the parent region with all prior exact prefix relations still valid. Induct on previously completed event count: their event groupings, sums, coefficient solves, collection identities and new emitted forms are determined by those relations, so recomputation on any child gives the same prefix state there. The saved state is therefore a sufficient exact conditional state for all the children. Recomputing the interrupted event from its complete pre-event queue avoids inheriting any partial processing that depends on the new sign; repeat the induction at each further split. Distinct prefix snapshots are not merged merely because representative samples agree; retain their identity together with exact region constraints, and clone mutable queues/arrays before resumption. Positive pointed weights ensure newly emitted convolution events occur later in the order, so all consumed IDs remain valid. If a branch guard truncates, retain it as unresolved as before. The improvement is algorithmic, preserving the exact polyhedral search and all coefficient restrictions even in irrational parameter regions.

In this application replace the previous stack entries (region alone) by (region, pre-event snapshot), keeping all raw and opponent IDs. Sign partition choices and integer row solvers are unchanged. In an independent matched test of the first50 (of2110) five-side systems for profile(26,5131), both algorithms traverse1259 regions and1209 alternate sign branches, identical reason counts (A support1135, empty row57, mandatory T/G67), max opponent support9, and zero truncations/survivors. Restarted event count8625, persistent event count3249, a 62.3% reduction in exact event visits while preserving all rejections. This is not a wall-clock benchmark and does not assert the entire profile closed from those 50 systems. Remaining five-side states can use the persistent exact kernel.

**Historical replay robustness audit.** The old pinned one-side completion helper ends its reporting IIFE with an unused `out` expression rather than returning it. The original rank20 thirteen-zero wrapper could therefore emit all region counts but fail when aggregating the report. [Corrected return adapter](../code/rank20-thirteen-zero-replay-return-fix.cjs) preserves the pinned helper bytes, changes only its in-memory final report return, and was independently rerun to completion:2841 regions,11429 event steps,1378 splits,max opposing support9,zero survivors/truncations, matching §16 exactly. No mathematical screen or older theorem changed. This equivalent replay repair and §96's direct-ten replay preserve the verified D>=22 proof.

## 98. Opponent-cap audit closes the entire one-dimensional fourteen-zero rank-eight branch (1 January 2027 UTC)

**Exact-state / existing-idea audit.** At `a919201ba29efe2cacaa83aa9c9fae0a8f5e9912`, checked THEORY.md, both topical indexes, §§17–46,47,92–95, saturated forest §64, and the complete source-pinned expected report of [rank21-fourteen-zero-binary-replay.cjs](../code/rank21-fourteen-zero-binary-replay.cjs), blob `9c72e160f1b1e0b6fcb2f37938cc0c3b915dea2a`. Prior §47 proved the r8 atlas with an opposing raw support-count condition. The strict deduction is that its actual certificates did not use that condition at all, so the same finite side-specific contradictions cover the newly exposed r9 branch without replaying coefficient geometry. This is an exact proof-reuse audit, not an inference from sample geometry.

For z14,d_+=8,t=1 we have r=9 and z>=r, hence no binomial child by saturated forest §64; every child requires at least two vertices, so arity>=5 impossible. All triple and four-factor scalar branches at z<=14 are independently impossible by §§17–26,45–46. For binary, the complete rank-independent scalar inventory of §47 applies unchanged. True symmetric remaining profiles require at least five positive vertices on **both** sides by §14, contradicting r9. Every nonsymmetric residual among its 33 rows requires at least3 per side from its positive first/second/t/top positions, so at least one side has either3 or4 positive vertices. This selected-side geometry is exactly the one already enumerated in §47.

The only apparent dependence of those 66 orientations on total positive count r8 is the valid opposing-support cutoff (at most2^(8−n)−1 opposing positive positions). Audit every recorded reason in the pinned expected report: aggregate reasons across all 66 orientations are row7966, A-support55302, A-top4801, earlier-prefix16243, B-top5713, B-beyond2248. These sum to92273 exact rejected regions, every one independent of an upper bound on opponent support cardinality. In particular **zero regions were excluded by the opposing support-count cutoff**; no truncation or survivor. Removing that unused check leaves precisely the same explicit necessary contradictions, and the source enumerates all selected n3/n4 raw-support geometries. No opposing tree is assumed. Thus the same exact side atlas excludes all nonsymmetric r9 profiles. The entire one-dimensional (14,8) allocation is closed. Its higher-dimensional case t2 remains to audit; global D>=22 unchanged.

Reproducible report audit: parse the immutable expected-report JSON literal of the above source, check all survivor arrays empty and truncations zero, and sum its reasons, rejecting any reason other than `row,A support,A top,prefix,B top,B beyond`. This verifies that no count cutoff was invoked (as opposed to merely increasing a guard). This reuse explicitly retains the canonical proof and does not create another numerical solver.

## 99. Complete thirteen-zero positive-rank-nine exclusion (1 January 2027 UTC)

**Exact-state / existing-idea audit.** At `f120b6f52251f6f2a56486139ed242ac7f58bde8` and replay `26eac4d9492155ad233cb0de97c23140e18bff05`, checked THEORY.md, both topical indexes, §§16,40–43,93,95,97–98 and the pinned earlier projective and rank-repair kernels. The higher-dimensional/symmetric and pure parts of (13,9) are already closed in §§93,95. The strict extension is the complete residual five-profile five-side atlas, using the §95 necessary rank repair and §97 exact persistent continuation. [Combined exact replay](../code/rank22-thirteen-zero-five-side-asymmetric-replay.cjs), blob `050fbfce1c8c413a900e27ba42b39a40d93f1b0b`; each recorded disjoint constituent initial-system range executed to completion, wrapper syntax and committed bytes verified. No claim of a duplicate whole traversal, no fixed target.

At (z,d_+)=(13,9), dimension one gives r10, both children require >=5 positive vertices and hence exactly five each. The five remaining profiles are those in §95. For each choose side0 except the large depth61/depth3 pair choose side1 (negative LSM sign on both, but smaller grid on side1). Use the complete 20 unlabelled five-vertex forests and the exact §42 shared-root triples S,T,X,G; the only rank-two repair cases are handled by a mandatory weight3 slot or (odd diagonal extra-pair count) weight3/2 as proved in §95. Enforce all first/second/t/s+t rows and the first-nonmultiple range, positive vertex/ideal weights, exact homothety and monic endpoints. The exact projective event traversal partitions every feasible sign comparison, with no tolerance. The five-by-five opponent raw positive support maximum31 is valid (and never attained). Old event-prefix restarting and new persistent continuation are mathematically equivalent by §97, so disjoint initial-system intervals can use either.

Complete execution: the first cut initial systems of each row were handled by the old exact kernel, then the remaining systems by the verified persistent-prefix method. Counts:
```
u,v                     cut/initial  total regions   event steps   splits
26,5131                  2101/2110       87492          748804        85382
244,58805                 701/1259       99741          618512        98482
19,6215                  1226/2110       91638          505512        89528
80,7017153607             701/1259       89997          509046        88738
120480134045351315251152596516,19
                          626/1259       90587          501939        89328
total                                  459455         2883813       451458
```
Every initial system covered once in the proof (the old logged prefix was frozen at the last completed index; any unlogged work is ignored and recomputed by the tail). Maximum generated opposing positions17, zero survivors and zero truncated regions. The matched §97 control of the first50 old vs persistent systems gives identical region and reason counts. Hence every residual asymmetric five-by-five configuration is excluded. This establishes **complete (13,9) exclusion** at D=22 in the normalized reciprocal witness model.

In conjunction with §98, the next equality frontier consists of (12,10), (14,8) higher dimension only, (15,7), and (16,6); (13,9) is entirely removed. The proved global D>=22 remains, not D>=23 yet. No unrestricted intrinsic complexity assertion.

## 100. Thin scales 4–7 and complete fourteen-zero rank-eight higher-dimensional exclusion (1 January 2027 UTC)

**Exact-state / overlap audit.** At `2a881b2f64b288e10786df44327f83b4eaa0d7e3`, checked THEORY.md, both topical indexes, §§27–47,93,98–99 here, saturated forest §§60,62–64,87, canonical §§17.13–16,17.20,17.26,17.29,17.148, and the pinned fourteen-zero thin-ray replay §44. The latter covers scales2/3; strict extension covers4–7 and the formerly untested larger six-block child at positive rank8. [Exact extension replay](../code/rank22-z14-thin-4-7-replay.cjs), blob `37f07b8d6e24fdc3d8e43437690ef36061812cec`. Executed the identical source-pinned table extension and all modular states; no fixed target.

**Extended thin-ray table.** Use precisely §44's parity/mass/value menus for z<=14, the same raw depth bounds and complement intervals, with m=4,5,6,7. Low h<=8:26240 candidate evaluations,20 positive complements of mass<=12,14 compatible menu/L visits. The only distinct profiles (h,m,u; possible L) are
```
1,4,1 :6,8,10       1,4,2 :7,9,11
1,5,1 :7,9          1,5,2 :7,9
1,6,1 :8            1,6,2 :7,9
1,7,1 :9
```
At higher h>=9 the exact complete complement prefilter gives25781 visits and29598 monotone/peak inverse tests, **zero roots**. At low profiles the §44 transverse integer carry automaton empties at digit lengths1,1,1,1,7,2,1 respectively. Combined with §44, every thin scale2..7 is impossible at z<=14, independently of opponent geometry or positive rank. Equal-length homothety ratio1 remains impossible in dimension>=2 by §14.

**Application at (14,8).** By §60, dimension>=2 forces binary and t=2 (higher arity already needs d_+>=10); total r=d_++t=10 and each child has >=4 vertices. If the larger Newton factor B has <=5 positive vertices, one of its two independent origin-ray preimages has <=2 free blocks by §62. Then §63 gives thin scale2/3, excluded. Otherwise B has6 and A has4. If either B ray has <=2 blocks we again finish; hence both independent B ray faces have exactly3 blocks by disjointness of their spans. At least one corresponding A ray has <=2 blocks.

Use the rank-independent scalar inventory summarized in §47 on that A ray (state §30 preserves the constants/free positive blocks under ray restriction). The equal-depth removals correspond to global homothety ratio1, impossible here. The prior small-denominator replacement classes used in §§27–39 are impossible or actual binomial progressions (canonical §§17.13–16,17.26,17.29); the long-chain renewal row in §27 is explicitly binomial. The true symmetric classes either fail by canonical §§17.20,17.148 or require >=5 vertices per side by §14. Every remaining nonsymmetric scalar profile in §47 requires >=3 positive vertices per side by its mandatory positive positions, so cannot occur on the selected <=2-block A ray. The rank-independent pure/price/lattice contradictions retain their stated hypotheses on the ray. Therefore any surviving pair on this selected ray must be binomial on its smaller side, not merely cheap in one dimension. As the larger B ray has3 raw blocks, its full progression length is m+1<=2^3=8, giving m<=7. All such thin scales are now excluded by the exact table above. Thus all higher-dimensional (14,8) is impossible. Section98 already eliminated the entire dimension-one part, so **(14,8) is completely closed** at D=22.

Together with §99, the only remaining D=22 candidates are (12,10),(15,7),(16,6); the known D>=22 is unchanged until all are closed. No unrestricted intrinsic complexity or fixed-exponent assertion.


## 101. Opposite five-side completion for six twelve-zero rank-ten profiles (1 January 2027 UTC)

**Existing-idea/proof-overlap audit.** At `cb6de7147a196cf35b387cb9a3cfac6f05bc5d99`, checked THEORY.md, both topical indexes, §§14–15,41–43,93,97–100 and the exact original three replay sources. This is a strict side-specific extension, not a repeat of their selected smaller-side exclusions. The consolidated [opposite five-side replay](../code/rank22-z12-opposite-five-side-replay.cjs), blob `669f1c0ae275f8d03b868987b0e45f1290353779`, derives its six kernels from pinned existing sources, applies §97's persistent prefix and reverses the selected side. All six reconstructed kernel byte hashes were compared with the actually executed kernels; the replay asserts the complete counts and reasons.

At z=12,d_+=10, §93 excludes higher dimension, §14 excludes higher arity and the one-dimensional nonbinomial inventory is complete. Thus r=11. Sections41–43 require at least six raw positive vertices on their previously selected side and at least five on the other, leaving only the opposite five-vertex side to exclude. The five profiles already ruled out by the rank-independent third-row test §41 remain absent.

* For the symmetric depths h=7,15,25, apply §43's synchronized first, second, third and gap states to the larger side independently. Its scaled LSM comparison is negative (B_0/9<1/9 since B_0<1), hence the shared-root guarantee and rank repair hold. The necessary lower degree bound h+2 is imposed on the selected larger side's raw top, not on its smaller opponent; all diagonal-window and first-nonmultiple event tests remain unchanged.
* For the two asymmetric diagonal profiles (19,2059),(2,2065), the mandatory half-band diagonal weight 3s/2 and the first/second weights occur on both sides by §41. The same three independent equations therefore enumerate the opposite five-side forests with no additional geometry assumption.
* For (76,163), the opposite-side scaled LSM comparison is 163×17−3×37²=−1336. The third-row test has only m=0 and opposite scaled coefficient40, so the shared-root rank repair of §42 works in this orientation as well.

Complete exact replay results (20 unlabelled forests in each row):
```
profile          initial   regions    event steps   alternate splits   max opposing positives
h7                 1163      4177          12860             3014           16
h15                1738      3754          12613             2016           12
h25                2435      4502          15821             2067            8
19,2059             444     26952          43929            26508            7
2,2065              444     20551          32994            20107            8
76,163             2110    113527         280836           111417           13
```
All six have zero surviving or truncated regions. There are 81,022 distinguished-mask visits per symmetric profile, 9,410 per diagonal profile and 8,244 for (76,163). No opposing-support cardinality rejection occurred (each maximum is below 31), so an opponent with six or more vertices is covered without any support-bound assumption. Each rejection is through the necessary exact coefficient, support, prefix or endpoint constraints.

Consequently all six profiles are impossible at (12,10); the sole remaining binary one-dimensional nonbinomial row there is (19,224), with five vertices on the larger side and six on the smaller. Its larger-side LSM comparison is positive, so the shared-root proof cannot be transferred; a generic three-parameter exact geometry is being investigated and no partial computation is counted as exclusion. Together with §§99–100, D=22 is reduced to this single row at (12,10) plus (15,7),(16,6). The verified global bound remains D>=22 for the stated normalized reciprocal-witness model, not unrestricted intrinsic complexity.


## 102. Exact equivalence reduction of fifteen-zero binary rank-seven geometry (1 January 2027 UTC)

**Swarm / existing-idea and proof-overlap audit.** Full roster checked:762 accessible records in16 pages,20 project threads (19 ordinary and one Work), zero supported sends. Independently checked THEORY.md, both topical indexes, §§47,67–92,97,101 here, saturated forest §§60–64 and all eight scalar residual/replay sources pinned in [the new atlas adapter](../code/rank22-z15-binary-atlas.cjs), blob `55ac4a67cfe223c5430e6f11bb1eb5738a0ea168`, commit `760517cc90e16495620e920a51d0d0bd666c0996`. This is a strict consolidation and extension of prior exact scalar inventories, not a new scalar enumeration and not a claim that the new atlas is complete.

For the **one-dimensional binary** branch at (z,d_+)=(15,7), total positive vertices r=8. The complete scalar exclusions at z<=15 in §§67–92 retain exactly the prior geometrically resolved rows, binomial replacements (still valid since z>=r) and rank-independent failures. No new scalar role-budget is allowed merely by increasing positive rank. Extract the actual potentially nonlattice rows from their checked expected outputs:
```
pure §67                              3
active L7 §69                        43
L6 §70                               24
L5 four groups §71                  116
L5 two groups §72                    19
L5 final group §74                   18
L4 §78                               33
L3 small mass §81                    38
L3 low residual §82                   7
total                               301
```
For all active rows, both factors have mandatory positive s,2s,t with t/s nonintegral, so each has at least three raw positive vertices. The original complete three-side checks have maximum opposing support at most7 throughout the eight exact expected replays (at most6 in all but §§69,71). In particular no case ever reached the 15-slot opposing support cutoff, which would record a maximum of16. Thus all those old three-side eliminations were already independent of the opponent count and apply also to 3+5. This deduction uses the recorded actual maximum, not just an assumed absence of cap rejections. Only 4+4 needs new traversal for active rows; for the three pure profiles the new adapter conservatively traverses both three/four-side orientations.

The §47 atlas has no dependency on the outer length L once the geometry key
```
(n; h,k; u,v; first row; second row; overlap row)
```
is fixed; n gives the first positive-cross lattice failure and bounds t/s by n/2. Exact equality of this key is an equivalence of its necessary geometry systems, even when a scalar pair occurs at two different outer budgets. Deduplicate301 entries to265 distinct keys; 31 exactly match the complete prior rank-seven §47 atlas (same total r=8, so its opponent cap is still valid). The remaining **234** new keys are all that require new checks for the one-dimensional binary branch. For active 4+4 it suffices to test a single selected four-side orientation, using the positive overlap side where available. The old §47 exact projective kernel enumerates all nine four-node forests and all necessary distinguished raw ideals; §97 resumes via matched event-prefix snapshots rather than restarting.

Matched new first-row control (L7,h5,k6,u28,v701):506 initial four-side systems,2356 exact regions,1850 alternative branches, maximum opposing support12; identical rejection counts (A support1538, prefix583, empty row29, A top206) with restart and persistent engines; event steps12669→6009, zero survival or truncation. The independent extraction/cap audit and this control are complete. The other new key traversals are underway; no unfinished check constitutes an exclusion. Higher-dimensional binary and four-factor arity also remain to be checked at (15,7). D>=22 remains the global proved bound in the normalized reciprocal witness model, not unrestricted intrinsic complexity.


## 103. Sparse congruence transitions, a depth-uniform thin-scale obstruction, and fifteen-zero planar rank-seven exclusion (1 January 2027 UTC)

**Bounds synthesis / existing-idea and proof-overlap audit.** At `479c6400fc455e21b859d14734baaa1f0e8` checked THEORY.md, both topical indexes, fixed-defect rank shells, canonical digit/shell map, weighted normal-form README, general state/feasibility packet, §§44,93,100,102 here, saturated forest §§60,62–64,87 and the byte-pinned cap and thin-replay dependencies. Section44 gave the finite integer carry graph, but its replay scans every q from0 to K per transition. Strict extension: congruence-index its outgoing edges, obtain an all-depth infinite scale family obstruction, exhaust all arbitrary u for h<=10,m2..8 independently of any zero budget, and close the z<=15 thin m2/3 branch. [Exact congruence replay](../code/thin-carry-congruence-replay.py), blob `fd7c91a04542fdd59f8622d4b2a9302dca7055ad`; [fifteen-zero menu replay](../code/rank22-z15-thin-replay.cjs), blob `c2561831eaf5e14bd695b907be6c125057b26924`.

### Congruence-indexed exact carry graph

Use §44's definitions D=3^h, K=D/3, U=−u with gcd(u,3)=1, T=sum_(j=0)^m (j+1)U^j D^(m−j), and digit recurrence
```
D c' = U c + K p U^m − T q,   0<=q<=K, p in {0,1}.
```
At the initial transition q>0; the first m+1 p bits are all1. Let g=gcd(T,D)=gcd(m+1,D), since T≡(m+1)U^m mod D and U is a unit. Put d=D/g. For a given c,p write n=U c+KpU^m. There is no transition unless g divides n. Otherwise the exact allowed q are
```
q = r + j d,  r = (n/g)(T/g)^(-1) mod d,  j integer,
```
intersected with the required closed integer interval (use r=0 when d=1). There are at most floor(g/3)+1<=floor((m+1)/3)+1 such q. Each next carry is (n−Tq)/D. Thus at fixed m, the per-node successor count and the number of exact arithmetic operations are bounded independently of h; one inverse is computed per parameter tuple with polynomial bit complexity. This replaces the exponential-in-h per-transition scan, not the possibly large graph itself. The finite carry bound and terminal-zero criterion of §44 apply unchanged. After the forced prefix visit the entire reachable graph with p=0/1, merging exactly equal integer carries. Empty search or complete graph exhaustion without zero certifies no finite relaxed identity, independently of support degree. Any imposed guard that truncates must remain unknown.

**Uniform analytic restriction.** At c=0,p=1 the necessary equality modulo D is (m+1)q≡K mod D. If m≡1 mod3, m+1 is a unit congruent2; the unique q modulo D is 2K, outside1..K. Consequently **every scale m≡1 mod3 is impossible at every ternary depth h**, with arbitrary reduced reciprocal numerator and no zero-budget assumption. Also if 3^h divides m+1 the required congruence has no solution, since D does not divide K. In general h>v3(m+1) is necessary. These are exact first-transition obstructions, not empirical bounds.

Independent execution compared 79,360 arbitrary signed-carry transitions against the full q scan for h<=4,m2..9; all agree. Complete graph search for each 1<=h<=10, 2<=m<=8, 0<u<3^h prime to3 gave:
```
m  cases   forced-prefix empty   complete graph exhausted   transition calls
2  59048           26                    59022                   1958796
3  59048        57673                     1375                    149164
4  59048        59048                        0                     59048
5  59048        59048                        0                    118103
6  59048        58982                       66                    146643
7  59048        59048                        0                     59048
8  59048        58994                       54                    768412
```
All 413,336 parameter tuples excluded, 3,259,214 transition calls, zero accepted and zero truncated graphs. Max visited graph/prefix length5643, so guard100000 never matters; 60,517 cases really required optional-tail graph exhaustion. Hence thin rays of these scales at reduced depth<=10 are excluded **without any zero-count or positive-rank bound**. Higher h with m not covered by the analytic obstruction are not claimed impossible by this finite sweep.

### Complete z<=15 scale-2/3 thin-ray extension

Reuse the exact §44 scalar depth/interval/monotone inverse algorithm with budget15, E10/O11 extended caps from state §38, and L2..14. Pure larger beta is impossible for m2/3 since its numerator exceeds1. A pure smaller alpha at L2 is impossible by the product floor; at L3 it must be h1, already independently excluded for both scales. More generally pure h<=floor((L−1)/2) by §67, hence h<9 throughout. Thus it suffices to enumerate nonpure menus at high h>=9; all low pure states with L>=4 are covered by the extended menus or the budget-independent low-depth proof above. At L>=15 the two subunit pure caps cannot have first sum>=1; L14 is even and has insufficient active budget to make that sum. This avoids omitting a pure depth family because of missing larger active cap tables.

Exact low h<=8:13120 direct (h,m,u) tests,306 positive small-mass complements,44 matching menu/L visits,19 distinct profiles, all empty in the original carry scan within four digits. Exact high complement inventory by L and maximum tested depth:
```
2  336 / 388       3   19210 / 516
4  109514 / 387    5  700764 / 136
6  386042 / 100    7  222147 / 57
8  24524 / 27      L>=9 zero
```
1,462,537 complement visits,1,697,930 scale-specific inverse tests, six exact prime-to-three numerator roots before individual canonical-cap checks, **zero passing roots** after those necessary checks. Exact depth lists and actual cap tests, no probabilistic factoring.

Therefore both thin scales2/3 are impossible for any reciprocal component at z<=15. At (15,7), Newton dimension>=2 implies t=2,k=2 by saturated forest §60's grouping reserve d_+>=(2k−1)t; both factors have at least four positive vertices and their total is nine. The larger factor has at most five, so some common independent origin ray has at most two free positive blocks by §62 (the two preimage spans intersect only in zero). Section63 forces a smaller binomial ray and scale2 or3, which the new complete table forbids. Equal-depth homothety is separately impossible as in §14. Thus **every higher-dimensional (15,7) case is excluded**. Together with §102, that allocation has only one-dimensional binary and four-factor possibilities left. This is a general local normalized reciprocal-witness theorem, not an unrestricted intrinsic integer complexity bound.


## 104. Rational-base transducer synthesis: reverse carry index, signed invariant hull, and a uniform scale-three interval obstruction (1 January 2027 UTC)

**Literature synthesis / existing-idea and proof-overlap audit at `44d819c12701db255d5ec8124f34e0647d733bd5`.** Checked THEORY.md, both topical indexes, §§44,100,103 here, state/feasibility packet, general weighted normal-form packet and the exact forward congruence replay from §103. The prior graph is finite by a symmetric carry bound and uses forward divisibility. Strict extensions are an exact two-sided invariant hull for the signed contraction, sparse reverse indexing of the same graph, a terminal-state obstruction independent of all budgets/depths, and a context separation observation. [Reverse replay](../code/thin-carry-reverse-replay.py), blob `07327d23b8ee7cf2efd016c1539bdcf2cff3312b`.

**Literature reference matrix.** Akiyama–Frougny–Sakarovitch, [Powers of rationals modulo 1 and rational base number systems](https://perso.telecom-paristech.fr/jsaka/PUB/Files/RBNS-rev.pdf), Israel J. Math.168 (2008), 53–91: Theorem1 unique rational-base integer representation is not a regular language in general; §3.3 Proposition13 proves finite digit conversion by a bounded carry transition qz+d=pz'+a; Lemma6 identifies right-context congruences. Frougny–Klouda, [Rational base number systems for p-adic numbers](https://www.numdam.org/item/ITA_2012__46_1_87_0/), RAIRO 46 (2012), 87–106 studies p-adic finite/periodic representations and finite transducers. These provide the prior automata method, not a published claim excluding reciprocal arithmetic-tree witnesses. Our signs, paired digit restrictions, mandatory prefix, and terminal zero are different; neither the regularity of all integer-base representations nor any unrestricted integer-complexity bound follows.

### Signed contraction hull and exact reverse graph

Use §103's D=3^h, K=D/3, U=−u, 0<u<D with gcd(u,D)=1, T and the carry transition. Write A=K U^m, a(p,q)=pA−Tq with p in {0,1}, q in [0,K]. Set
```
a_- = min(0,A)+min(0,−KT), a_+ = max(0,A)+max(0,−KT),
L = (D a_- − u a_+)/(D²−u²),
H = (D a_+ − u a_-)/(D²−u²).
```
The interval [L,H] contains zero and is invariant since its least possible next carry is (−uH+a_-)/D=L and largest is (−uL+a_+)/D=H. It is sharp for the relaxed real input process with the full extreme digit choices: alternate extreme inputs to approach the two endpoints. All finite integer carries from0 belong to the smaller interval [ceil(L),floor(H)], whether or not the relaxed endpoints are integers.

Given next carry c' and p the predecessor is
```
c = (D c' − pA + Tq)/U .
```
Since T≡D^m mod u, gcd(T,u)=1, so the exact integrality condition is q≡−D c' T^(-1) mod u, independent of p. List this residue class intersected with [0,K], at most floor(K/u)+1 possibilities per p, and retain only c in the signed invariant interval. For u=1 the congruence is unconstrained. In particular u>K gives at most one q per p, even when the forward transition count is larger. Reverse reachability from zero within this finite hull is exact for optional-tail completion, not a heuristic. Intersect that reverse closure with the exact forward carries after the mandatory m+1 prefix; nonempty iff there is a finite relaxed digit identity. Complete absence on either direction suffices. This permits selecting the more sparse direction or bidirectional reachability; a guard-hit is not absence. For words of length n admitting the same paired labels from two carries, the carry difference at the end is (U/D)^n times the initial difference. Hence admissibility requires D^n to divide the initial difference, analogous to the prior rational-base context lemma. If both paths end at zero their starting carries coincide; distinct coaccessible integer carries therefore have disjoint accepted-suffix languages in this deterministic labelled graph (after the prefix). This prevents merging distinct coaccessible carries just because some sampled numerical features agree.

### A depth-independent scale-three terminal obstruction

Let m=3, x=u/D. If x>1/3 then u>K. Any reverse edge into zero has q=0 by the congruence; p=0 gives only the zero loop and p=1 would require c=−K u². Normalize carries by K D², and put F(x)=1−2x+3x²−4x³. If F>=0 the normalized lower endpoint of the hull is −(x³+F)/(1−x²); if F<=0 it is (−x³+xF)/(1−x²). Thus the required predecessor −x² is strictly below the hull respectively when
```
f(x)=−1+2x−2x²+3x³−x⁴ >0    (F>=0);
g(x)=1−x+2x²−5x³ >0           (F<=0).
```
Both inequalities hold throughout [601/1000,609/1000]: f is strictly increasing there (its derivative has lower bound 2−4(0.609)+9(0.601)²−4(0.609)³>0), and f(601/1000)=377240599/10^12>0. Also g' = −1+4x−15x²<0 everywhere and g(609/1000)=685871/200000000>0. The reverse zero closure is therefore just {0} with only the zero-digit loop, so a nontrivial forced prefix cannot reach terminal zero. **Every scale-three thin ray with reduced constant in [601/1000,609/1000] is impossible, at every reduced depth and arbitrary positive rank and zero budget.** The casewise polynomial inequalities provide a slightly broader exact open region than the simple rational interval. This is a new analytic restriction, not an extrapolation from the finite §103 h<=10 sweep.

Exact replay:34,720 independently enumerated reverse transitions agree with scanning all q including negative carries; 4,251 eligible ternary constants through depth12 satisfy the analytic zero-only conclusion. For each scale2..8 and h<=9, use the reverse graph only when the forced prefix is nonempty and u>K (otherwise retain the existing forward test). There were 13,515 new complete reverse closures disjoint from the corresponding exact forced-prefix states:
```
m    reverse closures   reverse calls   max reverse graph
2         13104             578460               158
3           356              10686                56
4,5,7         0                  0                 0
6            16               8226              1423
8            39              88660              3942
```
No guarded reverse run, no accepting intersection. The other h<=9 cases retain their previous §103 certificates; this matched alternate method does not double-count them as a stronger finite range theorem. It supplies a transferable bounded-state exact decision and genuinely all-depth scale-three interval obstruction under the normalized reciprocal-ray hypotheses, not an unrestricted intrinsic cost assertion.


## 105. Balanced depth partition obstruction and fifteen-zero arity-four reductions (1 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit.** At `c4493be0dd3ae23257170e14682bdf371ad7a917` checked THEORY.md, both indexes, §§45–46,66–68,102–104 here, saturated forest §§60,63–69,86, canonical §§17.141,159,165, fixed-defect rank shells, sparse digit chambers and ranked residue windows. Prior §45–46 closes four-factor modes at z<=14; common monoid and homothety, two-root price §65, and the Jacobi order lemma are prior. Strict extension: rule out every two-atom four-factor eight-vertex geometry at z<=15, close all pure arity-four cases and active L2,L>=8, and all even-one/two L3 cases without any new factorization. [Exact rational controls](../code/rank22-four-factor-cap-replay.py), blob `a6c62c66945310a83ad69010eb23d0211a0c5482`.

### Balanced complementary groups in dimension one

Let a positive normalized almost-unit product have at least three nonconstant subunit factors. Group them into two nonempty complementary factors A,B. If their leading degrees are equal, both leading coefficients are one and the coefficient at that degree is >=A_0+B_0. The common minimal positive exponent s (by canonical §17.165 or the first-row predecessor argument) has coefficient 1=A_s B_0+B_s A_0<=A_0+B_0. Thus the constants sum to exactly one and both first coefficients are one. If s were below the common leading degree e, the coefficient at s+e would receive two distinct unit contributions, impossible. Hence both groups must be binomial. But at least one group contains at least two original nonconstant positive factors, whose product has at least two distinct positive exponents. Contradiction. By the depth/degree ratio of canonical §17.159 this shows that **no nontrivial complementary equal-depth partition is possible at arity>=3** in dimension one. This is weaker than all-subset dissociation in dimension>=2, but holds on the univariate line. It is an exact necessary scalar screen, not a claim that every set of unequal depth sums is feasible.

At (z,d_+)=(15,7), for dimension-one arity4 all four factors have exactly two positive vertices (r=8 and §64 removes binomials). Each factor's projected monoid is generated by at most two positive ideal weights, and grouping with the other three gives the same common monoid. Suppose there are two distinct atoms s<t. In each chain factor its two occupied positive positions must be s,t with monic endpoint t. In each antichain factor they must be s,t,s+t with monic endpoint s+t. If the count of antichains is even (0,2,4), partition into two complementary groups of two with equal total degree, impossible by the preceding lemma. Independent small-integer control checked 912 such support-type partitions.

If there is exactly one antichain and three chains, writing their constants as alpha_1,alpha_2,alpha_3, the coefficient at total top minus t receives at least alpha_1+alpha_2+alpha_3 from deleting one chain's endpoint. Hence their sum <=1. The coefficient at the first exponent s is <=e3 of all four constants, and the fourth is <1. By the elementary product/pair-sum bounds for nonnegative triples of sum<=1,
```
e3 <= alpha_1 alpha_2 alpha_3 + alpha_1 alpha_2 + alpha_1 alpha_3 + alpha_2 alpha_3
    <= 1/27 + 1/3 = 10/27 < 1 .
```
Contradiction. If there are three antichains, saturated forest §65 charges at least four zero vertices to each two-atom antichain. The outer chain uses L>=2, leaving at most one zero for the remaining chain when z<=15; L2 is excluded below, L3 leaves zero (pure) likewise excluded below, and L>=4 exceeds budget. This closes every two-atom case at arity4 with eight positive vertices and z<=15. Only a common monoid with one atom can remain, so all exponents are multiples of its least positive generator.

### Complete pure four-factor and short/long outer modes at z<=15

Use the prior parity-specific caps O2=O3=7/9, O4=25/27, O5=79/81 and the harmless upper bound1 for higher odd costs; E1=E2=2/3, E3<=8/9, higher even<=1. Enumerate integer size budgets as exact rational products (allow dominated sizes). At L2 all factors must be nonpure and odd; budget13 gives maximum at (2,2,4,5), cap96775/177147<5/9, contradiction.

At most one pure factor gamma=3^-g by saturated forest §68. L3 pure requires gamma=1/3; with three other odd nonpure depths>=2, d>=7, their product 1−3^(1−d)>80/81 implies each has at least six active zeros, exceeding the remaining12. For L>=4 the first-sum bound after grouping the three others gives product P>=1−gamma>=2/3. Exact maximum product caps for L4,5,6,7,8,9 are 13825/19683,175/243,3871/6561,49/81,343/729,98/243 (no active tuple for L>=10). Thus L>=6 impossible. At L4 and5 the cap<8/9 implies g=1, so c=P/3>=2/9, while c<7/27 at L4 and c<20/81 at L5. The outer L reciprocal complement b=1−c must have exactly two depth-one primitives: three already exhaust1, while with at most one depth-one and at least one primitive of depth>=d (d>=7, as otherwise the three active factors' required reduced depths cannot sum to d), its mass gives c>=1/3−3^-d for L<=5. With exactly two first-thirds, any remaining ninth forces b>7/9, contradicting c>=2/9. At L4 the two remaining terms are <=1/27 each, giving c>=7/27. At L5 three are <=1/27 and one is <=1/81 (actual maximum primitive depth>=reduced d), giving c>=20/81. Both contradictions. In the L5 case the sole even active factor may have depth1, so the relevant total d>=6 instead of7; the same inequality and deep-primitive argument use only d>=4 and remain valid. No pure branch remains.

All-active L>=8 also impossible: for even L need four odd nonpure size budgets>=2, for odd L need one even>=1 and three odd>=2. No such allocation has sum<=15−L for L>=8. Thus active L3–7 only.

### Complete even-one/two active L3 arity-four elimination

Dominating E2 by the same even-one canonical mass/value family, the maximal odd triples at budget11 are (2,2,7),(2,3,6),(2,4,5),(3,3,5),(3,4,4). Exact product caps times2/3 are all <5/9−3^-7. As in §45 there must be exactly two outer thirds, a=3^(d−1)−1, d>=7. The even-one order argument of saturated forest §72, used already in §45 with the grouped odd product, forces alpha=2/3 and N=d−1 odd. The three odd constants have product P=(1−3^-N)/2 >=1093/2187.

Dividing by the other two caps gives for the selected lowest-budget odd constant:
```
(2,2,7),(2,3,6) : >=1093/1701 >13/27
(2,4,5)         : >=1093/1975 >13/27
(3,3,5)         : >=1093/1659 >47/81
(3,4,4)         : >=1093/1875 >47/81 .
```
An O2 three-token strict constant >13/27 either has two thirds (numerator 2*3^(h−1)+1, h>=2, congruent7 mod12), or is5/9 (numerator5). The high O3 menu of §45 above5/9 consists of dominated O2 and 5/9+2*3^-h. Above47/81 the latter allows only h=2,3, numerators7 and17. Thus in all cases the odd reduced numerator u has Jacobi symbol (3/u)=−1. But u divides 3^N−1 with N odd, so each prime factor has odd multiplicative order of3 and symbol +1, contradiction. This improves §45's cutoff above5/9 to above13/27 for O2 and handles the newly allowed O3 numerator17. No factoring required.

At (15,7) arity4 the only remaining lane is dimension-one single-atom all-active L3 with even size>=3 or active L4–7. Binary atlas remains as in §102; D>=22 unchanged. The rank-independent pure/L2/L>=8 and even-one/two statements concern general normalized reciprocal components and do not assert unrestricted intrinsic complexity.


## 106. Complete fifteen-zero arity-four L7 scalar exclusion (1 January 2027 UTC)

**Independent swarm / exact-state consolidation audit.** At `1e6fe7d922632f828b501925e0134d04ad589bab` checked THEORY.md, both indexes, §§45–46,102–105 here and the exact prior four-factor replay, blob `3d90e9d9771ef1947853902dd45bafee95dafc9b`. The prior L7 budget14 calculation covers E1/O2/O2/O2 only; at budget15 its strict extension is the maximal E1/O2/O2/O3 scalar box. [Source-pinned extension](../code/rank22-fifteen-zero-four-factor-l6-l7.cjs), blob `4009f339d62d2ceba523d87903fcc9254773b4fb`. No fixed numerical target.

For all-active arity4 L7 there are eight active zeros available. Even1+odd2,2,3 dominates every allowed allocation (even2 has the same even-one cap and canonical mass). The cap tuple is (2/3,7/9,7/9,7/9), raw mass product<=2*3*3*5=90 and d<=floor((90+7−1)/2)=48. Section46's fixed-product first-sum envelope applies identically: its component lower bounds are386/1323 for the even factor and145/399 for each odd. Thus the even-one reduced numerator lies in the complete prior E1 menu (indeed its constant exceeds2/9), every selected O2 has a first-third and its complete three-token word lies in the prior menu, and the final O3 is determined by quotient and remaining depth. Canonical mass<=5, cap7/9, prime-to-three and odd parity are necessary. The minimal total depth is7. Enumerate the exact outer complements of mass<=7 and odd parity in the cap interval via §46's digit recursion; no upper-depth heuristic. Sparse E1 and two O2 divisor chains and exact gcd/depth/cap tests are copied from the pinned source; final positive first row uses its unique bounded modular reconstruction (at most one small constant <=1/3, otherwise the sum e3<1).

Complete executed results:
```
max depth48; complements436582
first divisor visits800801; subsequent visits633534
final cap passes14; coprime first-sum passes8
exact positive first rows0
```
No scalar pair remains, so the arity-four L7 lane at z<=15 is completely excluded independent of positive rank or monoid geometry. The wrapper also stages the L6 E/O parity-appropriate odd allocation O2/O2/O2/O3 with max depth70; its computation is separate and no incomplete run is counted as exclusion. Combined with §105, remaining arity-four modes at (15,7) are one-dimensional single-atom all-active L3 with even size>=3 and L4–6. D>=22 unchanged, no unrestricted intrinsic complexity assertion.


## 107. Complete twelve-zero rank-ten exclusion by generic first-nonmultiple geometry, and fifteen-zero L6 closure (1 January 2027 UTC)

**Independent swarm / existing-idea and proof-overlap audit.** Checked the entire accessible project roster:762 records in16 pages,19 ordinary chats and one Work, zero supported direct sends. At `1d3056988d1f352f4f273314c90a0332be7627d4` checked THEORY.md, both topical indexes, canonical §§41–43,93,97,99–106 here and both earlier five-side source dependencies. The earlier §§41–43 exclude selected smaller-side five-vertex geometries; §101 closes six opposite-side rows. Strict extension closes the **last** (19,224) opposite-side row in (12,10), using a generic three-coordinate polytope rather than an unjustified shared-root condition. [Source-pinned final-five-side replay](../code/rank22-z12-final-five-side-replay.cjs), blob `2454583e7b55da75f0d580d68e280efb563040c7`, kernel SHA256 `f684274c0e45aeb41cb31a3fa83487467b9de0c2a4191888313482e79ebe29ea`, setup SHA256 `4cb97147228b47a918cc5f542524d1714b0649db0aca231ae612410f9afce10d`.

### Remaining numerator row and complete rank repair

At z12,d_+=10 the only remaining one-dimensional profile is smaller A with h3,u19 and six positive vertices, larger B with k5,v224 and five positive vertices. The scaled first, second and overlap rows are (9,9),(8,8),(7,7). The forced lattice fails at4, hence the first nonmultiple t after normalization satisfies 1<t<2 (§42). On B the strict shared-root LSM test is not available. However any raw ideal at t must lie in one root component, because its decomposition into multiple nonempty components would express t as a sum of earlier occupied integer weights. Thus enumerate all singleton S at1, connected T at t (not necessarily in S's component), proper X at2 and proper G at1+t; weights distinct. The exact equations are S.w=1, (X−2S).w=0, (G−S−T).w=0. The first two rows are independent, so the raw five-coordinate system has rank>=2 and at most three free weights.

For rank>=3 use the general projective closure with at most two genuine free coordinates. For rank2 there is an additional mandatory positive B-position at 3: by §41 the only extra first-band ordered-pair counts m are0,1,2,3, with exact third rows (3−m,57−m) (the unique row solves the residual1755−243m). The B coordinate is always positive and strictly less than its monic-grid endpoint81. Therefore a distinct proper Y at3 exists in B's raw-ideal list. Enumerate every such Y and add Y.w=3; retain even rank2 consistent cases rather than presuming the equation always independent. This loses no geometry. Enforce the oppposite A top >1+t, since its mandatory coefficient there is7/9<1, and all raw weights>=1, primitive weights positive. At every generated event before t require degree1; any noninteger generated support position before t contradicts its definition. All comparisons split exact sign regions, not sample-only screens.

### Generic exact projective partition and cached active normals

Homogenize the at-most-three free coordinates and the affine constant in a four-coordinate nonnegative simplex with constant coordinate positive. Start the tetrahedron, or its face where an unused third coordinate is zero. Each weak comparison clips this projective polytope. A clipped vertex is either an old retained vertex or an edge intersection. Endpoints of every old edge share at least two linearly independent active homogeneous normal constraints; canonical primitive normals modulo sign make independence equivalent to having two distinct keys. This criterion also includes all edges in lower-dimensional intersections (their additional ambient-face constraints remain active). For opposite-signed endpoint values a,b use the exact homogeneous combination |b|P+|a|Q, gcd-normalized. Extra feasible intersections, if any, are harmless. Strict feasibility holds iff each strict normal is positive at some vertex: the normalized sum of all vertices gives a simultaneous strict point.

One can cache exact active normal sets. On retention copy its old active set and add the new normal only if its value is zero. At a strict crossing the active set is exactly the common old active normals plus the new normal: every prior feasible halfspace has values of one sign at the two endpoints, so a positive combination vanishes iff both vanish. Merge duplicate vertices by union of truly active sets. For an already-applied strict inequality, feasibility is equivalent to some retained vertex not having its canonical normal active. Otherwise compute the exact dot-product test. This is an exact state invariant, not an approximate adjacency or feasibility test. Use the prior collected-ID coefficient event solver, §97's pre-event prefix continuation, and an opposing support cap63 for six positive vertices (never reached). No unprocessed branch or cardinality cutoff is treated as an exclusion.

Complete enumeration:20 unlabelled forests,38,778 raw distinguished visits,1,955 consistent rank2 bases and35,960 rank>=3 bases prior to extra repairs,32,922 consistent augmented rank2-case equations. Dedup after the necessary linear constraints gives1,437 distinct feasible initial systems (127 retaining a genuine third free coordinate). Full six disjoint shards:
```
indices       regions  event visits  splits   max opponent support
0..239         16426      35008       16186       12
240..479       18914      35292       18674       11
480..719       14928      26851       14688       10
720..959       22346      37870       22106       10
960..1199      15561      25102       15321       10
1200..1436      7694      12609        7457        8
total          95869     172732       94432
```
All initial indices once, zero truncation and zero survivors. Rejection counts: empty row19447, prefix1871, selected support67864, opposing top5919, opposing beyond768. The first25 cached and uncached clipping control matched exactly:2335 regions,5159 steps,2310 alternate branches, same reason counts and max opponent12. The standalone adapter reconstructed the identical source kernel hash and setup hash; its independent invocation of the first25 control matched. Full shard executions used those exact setup bytes. This establishes the sole outstanding (19,224) opposite-side impossibility.

Combined with §§93,101 and previous scalar exclusions, **the entire (12,10) allocation at D=22 is closed**, as are (13,9),(14,8) by §§99–100. The global necessary D>=22 remains, with only (15,7),(16,6) left. No original dyadic instance or unrestricted intrinsic complexity assertion.

### Fifteen-zero active four-factor L6 completion

The simultaneous source-pinned L6 execution staged in §106 has finished and the [replay](../code/rank22-fifteen-zero-four-factor-l6-l7.cjs) asserts its actual complete counts (updated blob `092f0b14933a535b46af9a5fa3274c5b0e543cd7`). At L6 all four active factors odd, budget9 dominated by O2/O2/O2/O3. Cap7/9 on every factor yields individual lower constant386/1323>2/9, so the same complete extended O2 three-token menu used by §46 includes both first-third forms and the two-ninth form. Raw product cap3³*5=135, hence d<=70. The remaining O3 determined by exact quotient, reduced depth, mass<=5 and cap. Full interval complement census1,023,979, first divisor visits891,848, subsequent visits377,862, final cap pass1, coprime first-sum pass0, positive first rows0; no incomplete factoring or geometry. Thus L6 completely excluded. Remaining four-factor modes at (15,7) are active single-atom L3 with even size>=3, L4 and L5. The binary atlas continues separately; no global D>=23 claim.


## 108. Uniform three-slot support reserve, finite one-atom four-factor geometry, and L5 E4 exclusion (1 January 2027 UTC)

**Bounds / existing-idea and proof-overlap audit at `ccf1b3944fc97b8e1ae76ea0df9d8dc194658773`.** Checked THEORY.md, both topical indexes, §§45–46,105–107 here, saturated forest §§64–69, common valuation-weighted monoid and Newton homothety canonical §§17.159,165, and the byte-pinned §46 four-factor replay. Prior first-sum cap and modular row methods are reused. Strict extension: a universal three-slot support reserve at arity>=3 giving a finite geometry model for the remaining one-atom rank-seven four-factor branch, plus complete active L5 even-four allocation exclusion. [Source-pinned L5 replay](../code/rank22-fifteen-zero-four-factor-l5-simple.cjs), blob `8896c64e57bdc9bb017fc21acc09505bec646fe4`.

### Uniform three-slot reserve

For an almost-unit product of k>=3 nonconstant positive factors, each having common least positive exponent s, suppose every factor has no further positive exponent <=3s. Write their constants alpha_i in (0,1), their first coefficients x_i>0, c=product alpha_i and a_i=x_i/alpha_i. At each j s for j=1,2,3 the product contains a positive term and the only contributing ordered support choices select j first terms from distinct factors. Thus all three elementary symmetric coefficients satisfy e1(a)=e2(a)=e3(a)=1/c. But e2²>e1 e3 for k>=3 positive variables. This follows either from Newton's inequalities with the strict binomial normalization factor or directly by expanding: the pair-square terms occur only in e2², the monomials with one repeated and two distinct other indices have coefficient2 there and1 in e1e3, and monomials on four distinct indices have coefficients6 and4. The proposed equalities are impossible.

Hence **some factor has a second distinct positive exponent no larger than3s**, without a reciprocal-depth or zero-budget assumption. The explicit coefficient inequality differs from the fixed-product constant e3 bound of §46; this is a support-spacing restriction on arbitrary positive coefficients. In the univariate single-atom common monoid all support points are integer multiples of s, so this second point is exactly2s or3s.

### Finite one-atom four-factor geometry for a given scalar tuple

For the residual arity4 at z15,d_+=7, r8 and all factors have two raw positive vertices (§105). In the remaining single-atom case scale s=1. A two-vertex chain has collected positive support {1,e}, integer degree e>=2; an antichain has {1,e−1,e}, possibly two equal singleton weights when e=2. The three-slot reserve forces at least one factor endpoint e in {2,3,4}. Newton homothety fixes e_i/h_i common across all reduced depths h_i. Thus for a given scalar tuple, enumerate at most12 ratios e/h_i, reject nonintegral endpoints or endpoints<2, then reject any complementary equal-degree partition (§105). For each remaining degree tuple test at most2^4 support-shape assignments; identical supports at e=2 merge. This is an exact finite support relaxation with no continuous weight arrangement and no arbitrary degree cap.

At every occupied sum of support positions, the positive product has coefficient1. Process these at most4^4 distinct positions in increasing order. The scaled residual after subtracting all terms with at least two positive positions (which use earlier already determined coefficients) is the necessary ordinary bounded coefficient row of §46. Pairwise coprime reduced numerators and the fact at most one constant can be <=1/3 fix the large-numerator coordinates uniquely by modular inverses; the remaining coordinate follows by subtraction. Enforce zero at an absent support, positive at an occupied one, exact unit at each monic endpoint, and nonnegative residual. This is complete for the supplied support relaxation, irrespective of further zero-node prices or laminar identities. A scalar tuple cannot be rejected from a guessed continuum geometry. If all the finitely many exact completions fail, no realization exists. Surviving tuples would still need their actual hierarchy, zero budget and canonical extraction audited. The result is a general positive product geometry reduction, not a numerical target computation.

### Complete active L5 even-four allocation

At z<=15, L5 the maximal all-active even-four allocation is O2/O2/O2/E4 (three odd2 and even4, total10 zeros). Its caps are7/9 on each O2 and26/27 on E4, raw maximum masses3,3,3,6 and total depth<=floor((3³*6+4)/2)=83. Section46's first-sum individual bounds for the selected O2 factors are913/4599>5/27. Thus their canonical three-token numerator word either has a first-third or two ninths: without a third and with at most one ninth its value is <=1/9+2/27=5/27. The complete extended O2 menu of §46 suffices; the final E4 numerator/depth is determined by exact quotient. Use the identical sharp fixed-product interval and all reduced outer complements of mass<=5, odd parity, and exact finite depth bound. All coprime and strict cap checks precede the unique positive coefficient row.

Exact completed counts:98,482 complements,93,771 first divisor visits,58,177 subsequent divisor visits, one final cap pass, one coprime first-sum pass, **zero positive first rows**. Thus the entire E4 group at L5 is excluded before support geometry. The alternate E1/O2/O2/O5 calculation in the wrapper remains separate; no unfinished branch is treated as exclusion. Remaining L5 maximal classes are E1/O2/O2/O5, E1/O2/O3/O4, E1/O3/O3/O3 and E3/O2/O2/O3. Active L3 with even size>=3 and L4 also remain. D>=22 unchanged; no unrestricted intrinsic integer complexity assertion.


## 109. Complete fifteen-zero rank-seven binary exclusion (1 January 2027 UTC)

**Bounds synthesis / existing-idea and proof-overlap audit at `d81285b84f57e8cb478d8fde90fab17b0e45951b`.** Checked THEORY.md, both indexes, §§14,47,67–92,97,102–103,107–108 here and the pinned prior eight scalar residual sources. The §102 scalar/key union and rank-independent three-side reasoning are prior. Strict extension closes every new four-side geometry, additionally reusing the all-depth symmetric obstruction rather than duplicating its proof. [Consolidated exact atlas with full per-profile count assertions](../code/rank22-z15-binary-atlas.cjs), blob `9ab92d31c2d5652bbff70eb82aa5b87891d41f4c`.

At z15,d_+=7 higher dimension is fully excluded by §103. For the remaining dimension-one binary model r=8, the complete §102 reduction retains 301 scalar records from the earlier z15 rank-six study. After exact geometry-key dedup (outer length changes no event equation) there are265 keys. Of these31 already belong to the complete §47 atlas for the same total r=8. The prior active 3-side checks had no opposing-support cardinality exclusion, so they apply to 3+5 as proved in §102. Only 4+4 remains for the active scalar profiles; the three pure profiles are conservatively rechecked with both three/four-side choices.

From the234 new keys, exactly32 have h>=5, k=h+1, u=3^h−1, v=2*3^h+1 and scaled first, second and overlap rows
```
w=(3^(h−1),3^(h−1)), q=(2*3^(h−2),2*3^(h−2)), gap=(3^(h−2),3^(h−2)).
```
These are precisely §14's uniform symmetric profiles after division by the respective coefficient grid. They require at least five positive vertices **on each side at every h>=5**, hence r>=10, impossible. This is an exact equivalent reuse irrespective of initial L or lattice failure time. The replay asserts the32 matched indices by checking all the displayed constant and row equalities; it skips them in new runs. Some were already completed by direct geometry too, but those redundant computations are not needed for the proof.

The remaining202 distinct nonsymmetric/new keys were fully traversed using the source-pinned §47 raw-ideal geometry and §97 persistent event-prefix continuation. For each active 4+4 key select one orientation, the positive overlap side where possible; pure rows use both orientations and three/four-side shapes. All disjoint index slices reconciled with actual completed per-key records and duplicate records byte-equal; no guarded or unfinished state counted. Counts over the202 key subset:
```
orientation records205
initial systems40896
exact projective regions255608
coefficient event visits561792
alternate sign branches214712
maximum opposing positive positions14
truncated0, surviving0
```
Rejections: selected support151880, prefix44299, empty row26323, selected top20382, opposing top12371, opposing beyond353. The updated adapter stores and verifies each key's full summary including reason counts; the previously matched restart/persistent first-row control from §102 and an independent final-profile replay (index221,1252 regions,2899 events,1147 splits) also agree. No arbitrary cardinality cutoff occurred. The certified 31+32+202 exact union covers every one of the265 geometry keys. All genuine binary one-dimensional witnesses at this allocation must pass one of those keys, or a prior rank-independent scalar condition/binomial replacement already excluded in §§67–92.

Thus **the entire (15,7) binary branch is excluded**, both dimensions. Only the active single-atom arity-four L3 with even size>=3 and L4–5 lanes from §§105–108 remain there (L5 E4 already excluded). The (16,6) allocation remains separate. Global D>=22 unchanged; no unrestricted intrinsic integer complexity or numerical target claim.


## 110. High-first band divisor enumeration and complete fifteen-zero L5 E1/O5 exclusion (1 January 2027 UTC)

**Literal-one theory / existing-idea and proof-overlap audit at `58c16b21cb4d6af53ec9173f9c5a10960891b2ad`.** Checked THEORY.md, both indexes, §§20,45–46,105,108–109 here, saturated-forest §§64–65,68,86, general state cap menus and the asymptotic polynomial canonical packet (including §17.159), sparse-digit chambers, fixed-defect rank shells and ranked-residue windows. Section46's E1/O2/O2/O4 proof and §108's O2/O2/O2/E4 closure are earlier specializations. The strict extension is an exhaustively checked high-first scalar reduction of the larger E1/O2/O2/O5 maximal budget at z<=15. [Source-pinned exact replay](../code/rank22-four-factor-L5-E1-O5-replay.cjs), blob `27a57a116b82ade8cc84e84a247ee371af429f09`; imports §46 code blob `3d90e9d9771ef1947853902dd45bafee95dafc9b` and supports exact disjoint depth slices.

For four active children, outer L5 and the allocation E1,O2,O2,O5 with total zero budget15, the relaxed caps are (2/3,7/9,7/9,79/81), with raw mass maxima (2,3,3,17). Positive first sum requires e3(alpha)>=1 as in §46. Individual lower bounds from its cap box are respectively 2690/13923,1081/4215,1081/4215,145/399. Thus the selected E1 has canonical two-token word 1/3+3^-h (h>=1) or2/9, and each O2 has a canonical three-token word 1/3+3^-i+3^-h (1<=i<=h) or2/9+3^-h (h>=3), using the same inclusion proof as §46 (individual lower bounds exceed4/27 and5/27 respectively). The last O5 uses only its conservative cap/mass/parity relaxation, while d<=floor((2*3*3*17+4)/2)=155. The minimum d is7 (one even child depth at least1 and three odd children each at least2).

**High-first band.** If both O2 constants were <=37/81, monotonicity of e3 in each nonnegative variable would give
```
e3 <= e3(2/3,37/81,37/81,79/81) = 497761/531441 < 1,
```
impossible. At least one of the two O2 lies strictly above37/81. The complete sparse menu in that band has size O(d): the second token must be at a third, or at a ninth with final depth h<=3; no-third words are too small. This is an exact high-first orientation, not a heuristic choice of large divisor. In general, for caps U_A,U_B,U_C,U_D and two equal-budget children, any cutoff x with e3(U_A,x,x,U_D)<1 guarantees one of those two children lies above x.

Generate every positive reduced complement b of odd canonical digit mass <=5 within the exact §46 interval, and set a=3^d−b. First select a dividing O2 with normalized value H>37/81 from the high menu, then a coprime dividing E1 with normalized value E. Write O for the other O2 and D<=U=79/81 for the last child. Orient the O2 pair so O<=H (equality at reduced positive numerators cannot pass coprimality). Necessarily
```
O >= (1−E H U)/(E H+E U+H U),    O >= (a/3^d)/(E H U).
```
The first follows by monotonicity after increasing the last child to its cap, the second is the fixed product. These rational lower bounds permit sorting the full residual O2 menu by normalized value and excluding the smaller interval. Determine last numerator and depth exactly from the residual product; retain only cap, mass, parity, coprimality and e3 compatible rows. The first-sum modular solve and second-row rejection are unchanged from §46. Every actual tuple has a high orientation passing the necessary inequalities, so this alternative enumeration is complete within the prior conservative relaxation. The two selected factors' sorting by reduced numerator is used only to match prior row keys, not to reject a feasible orientation.

**Completed exact census** (all depths7–155, disjoint slice counts asserted in the adapter):620,435 complements,287,735 high first-divisor visits,786,952 subsequent even-divisor visits,16 final cap passes,11 coprime first-sum passes,2 positive first rows. The unaccelerated direct enumeration at depths7–32 independently matches all15 final-cap passes,11 first-sum passes and both first rows; its completed 33–64 range agrees on one cap pass and no first rows. The accelerated full range yields
```
d=12, b=357211:       u=(2,7,19,655),      h=(1,2,3,6), y=(1,1,4,107)
d=23, b=66248903621:  u=(2,7,118099,16871), h=(1,2,11,9),y=(1,1,22143,4971)
```
The first is exactly §46's already excluded row (reused); the second is new. Their cross sums at 2s are60314 and12179270309; the second-row scaled residuals 3^(d−1)−3 sum_(i<j)(a/(u_i u_j)) y_i y_j are −3795 and −5156751318, respectively. Both strictly negative, so no additional positive coefficients can repair either. All depth slices completed with zero pending second rows. The entire E1/O2/O2/O5 allocation is therefore excluded independent of further support geometry.

Together with §108, L5 at (15,7) now has only E1/O2/O3/O4, E1/O3/O3/O3 and E3/O2/O2/O3 maximal groups. L3 even>=3 and L4 remain, as does (16,6). Global D>=22 unchanged; the scalar result is for the canonical normalized fractional improving-witness extraction, not an unrestricted intrinsic integer-complexity lower bound.


## 111. Complete fifteen-zero L5 E3/O3 exclusion using unequal-cap conditioning (1 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at `c618e077acd47b4a6a46862fbdb2784714caa06c`.** Checked THEORY.md, both indexes, §§20,45–46,105,108–110 here, state §32 cap menus and saturated forest §§64–65,68,86. Section46 handles the smaller E3/O2/O2/O2 group; §110 establishes high-first selection for a different enlarged E1/O5 allocation. The strict extension closes all E3/O2/O2/O3 at outer L5,z<=15 using unequal-cap endpoint conditioning and a complete conservative even-three numerator menu. [Exact combined replay](../code/rank22-four-factor-L5-E3-O3-replay.cjs), blob `b1c4fc61d26e591abe8f8ab9d331c6ecc43a10f7`, with §46 source pin.

The maximal raw caps for E3,O2,O2,O3 are 4,3,3,5, value caps 8/9,7/9,7/9,7/9. Section46 yields d<=floor((4*3*3*5+4)/2)=92 and d>=7, and lower bounds E3>=386/1323 and O2>=337/1449>5/27. If both O2 constants were <=37/81,
```
e3(8/9,37/81,37/81,7/9)=19277/19683<1,
```
so the high-first variant of §110 suffices. Enumerate the same exact outer digit complements, orient the high O2 as H, and choose a coprime dividing other O2 O<=H. Let the residual product w=C D where C is E3 and D is O3. Necessarily w<=56/81.

For unequal caps U=8/9,V=7/9, hold H,O,w fixed. Since CD=w and 0<C<=U,0<D<=V, the admissible interval is w/V<=C<=U. The first-sum
```
e3=H O (C+D)+(H+O) w
```
has maximum at an endpoint of that interval, by convexity of C+w/C. Therefore reject whenever both H O(U+w/U)+(H+O)w and H O(V+w/V)+(H+O)w are <1. This unequal-cap extension of §46's equal-cap test is exact on the relaxed interval; no irrational operations enter the replay. It leaves only 2,705 pair records.

### Complete residual E3 menu

Any even-three normalized numerator is a reduced ternary word of even mass2 or4 (canonical mass <=raw4). Given the necessary value lower bound 386/1323>22/81, a word without any first-third token must have at least two ninths and two twenty-sevenths, hence is exactly 8/27. Indeed the next largest such word is at most 2/9+1/27+1/81=22/81, or lower if there are fewer than two ninths. In the other cases a first-third is present and a last-depth token is present by reduction. Thus enumerate first-third plus last token at depth h for mass2, or first-third plus last token and two arbitrary intermediate tokens for mass4, checking actual canonical digit mass, reduced denominator, parity and cap. Include h=1 mass2 and 8/27 explicitly. This is a complete conservative value-menu without requiring raw-origin realization. The replay builds 125,492 distinct words across h1–90 and independently checks equality with direct dense numerator enumeration at every h<=7.

For each retained O2 pair, apply both
```
C >= (1-H O V)/(H O+H V+O V),   C >= w/V,
```
then exact divisor test and compute D's numerator/depth. Check its conservative odd-three mass5/cap, pairwise coprimality, and exact first-sum inequality; use the same unique bounded modular first-coefficient row §46. The E3 menu bound h<=90 exceeds every possible residual depth, so no candidate is omitted. Direct all-depth census over four disjoint completed slices:
```
outer complements                  129730
high O2 divisor visits               60322
second O2 divisor visits             37599
conditioned pair rows                 2705
eligible E3 divisor tests           273161
exact E3 divisors                      974
last O3 cap passes                       7
coprime first-sum passes                 6
positive first rows                      0
```
All four slice totals and replay menu counts are asserted; the combined adapter was rerun on depths7–30 and matched the separate stage and residual runs. No pending row or guarded case. This excludes the entire E3/O2/O2/O3 group before geometry.

At (15,7), active outer L5 now remains only in E1/O2/O3/O4 and E1/O3/O3/O3; active L3 with even>=3 and L4 still remain, as does (16,6). The global normalized-witness D>=22 bound is unchanged. No intrinsic C(n) or fixed dyadic claim.


## 112. Exact high odd-three origin catalogue and complete fifteen-zero L5 E1/O3 cubed exclusion (1 January 2027 UTC)

**Literal-one theory / existing-idea audit at `428ef6cbdddbe635b988be66b35a333861460fbb`.** Checked THEORY.md, both indexes, §§20,45–46,105,108–111 here, state §32's sharp raw count and parity caps, saturated-forest §§64–65,68,86 and the pinned earlier §46 adapter. Section46 uses a broad raw-five canonical digit menu for its smaller prior allocation; §110 and §111 use high O2 selection. The strict extension supplies a much smaller actual odd-three raw-origin menu above the necessary constant floor, including a uniform high-band classification, and excludes the complete E1/O3/O3/O3 L5 allocation. [Exact replay](../code/rank22-four-factor-L5-E1-O3-replay.cjs), blob `0432a4b98ebea832fdf99cc8a466f6dc723f12b8`.

For E1 and three O3 the value caps are 2/3 and three copies7/9, raw maxima2,5,5,5. Section46 gives lower bounds E1>=386/1323>2/9 and every O3>=145/399>1/3, and total reduced depth7<=d<=127. At least one O3 must exceed16/27, because if all three were at most x=16/27 then
```
e3 <= 2 x^2+x^3 =17920/19683<1.
```

### Exact useful odd-three origin lists

By state §32 an odd child at at most three active zeros has either raw-three chain origin or raw-five origin (one primitive added to a product of two one-zero children). After factoring out the first reciprocal depth of each two-token child, every raw-five root is of form
```
alpha=3^(-j)+3^(-r)(1/3+3^(-u))(1/3+3^(-v)),
j,u,v>=1, r>=0.
```
Allowing all such scales is a safe relaxation of any further hierarchy conditions; both child constants are strict, so the normalized factors are <=2/3.

**High band alpha>16/27.** Raw-three chain necessarily has two first-thirds (otherwise <=5/9), giving 2/3+3^-h,h>=2. For a raw-five root, j>=2 gives alpha<=1/9+4/9=5/9, and r>=1 with j=1 gives <=1/3+4/27=13/27, both too small. Thus j=1,r=0 and the two-child product exceeds7/27. Each factor exceeds7/18 and so must be either2/3 or4/9 (next value <=10/27). Both4/9 are too small; at least one2/3. Raw-five high roots are therefore 7/9 and17/27. Combining, the high-band menu is exactly the conservative raw-three family 2/3+3^-h plus the one exceptional17/27. This replaces a high-depth digit search by O(d) possible values.

**Residual band alpha>=145/399.** Raw-three origin must have a third, with arbitrary other two depths. For raw-five j=1 there is no last-depth cancellation: r+u+v>=2 is greater than primitive depth1, and the product numerator is coprime to3. Thus at reduced depth h enumerate u<=v, u+v<=h, r=h−u−v, with numerator 3^(h−1)+(3^(u−1)+1)(3^(v−1)+1). If j>=2 the product contribution must be at least145/399−1/9>2/9, so r=0. For j=2, dividing the required product by2/3 forces each factor above10/27 and excludes both4/9. This gives 5/9 or11/27. For j>=3 the required product exceeds8/27, forcing both normalized factors2/3, yielding 4/9+3^-j. Consequently the residual catalogue at each h consists of
```
3^(h−1)+3^(h−i)+1,              1<=i<=h
3^(h−1)+(3^(u−1)+1)(3^(v−1)+1), 1<=u<=v, u+v<=h
4*3^(h−2)+1,                    h>=2
11,                             h=3
```
with exact reduced cap, parity, mass and lower-band checks. These are possible values from the relaxed raw menu; satisfying the list alone does not ensure an actual polynomial hierarchy. The finite replay independently enumerates unrestricted raw origin parameters (two independently scaled two-token children) for each h<=7, allowing unreduced depths h through h+2. At most two carries can shorten a raw-five word's trailing depth, because every ternary carry removes two raw tokens and each eliminated terminal level requires one such carry. The two origin lists match exactly in the band for every tested h. Symbolic classification is independent of this finite check.

### Complete scalar exclusion

Generate all outer reduced complements b of odd mass<=5 in §46's exact cap interval. For a=3^d−b select a dividing high-band O3 H, then the coprime E1 from the complete two-token menu. If several O3 are high, retain the greatest normalized one for the residual comparisons (the first stage conservatively enumerates all). For residual O3 product w use the equal-cap first-sum endpoint test §46 at U=7/9. The two remaining O3 may be oriented by smaller reduced depth h<=floor(residual depth/2), hence h<=63; generate the complete raw-origin catalogue for that selected factor. Impose O3<=H on both residual children, exact product and first-sum lower bounds, quotient cap, parity, digit mass and coprimality. The second residual factor uses only the conservative scalar cap, not a stronger origin assumption. Every actual tuple has one such maximal H, and one smaller-depth remaining O3 represented in the catalogue. The first-coefficient row is exactly §46's bounded modular solve.

All six completed depth slices 7–32,33–50,51–70,71–90,91–110,111–127 reproduce the following census:
```
outer complements                  15851
high O3 divisor visits               4595
E1 divisor visits                    8451
conditioned pair rows                3387
distinct selected O3 words           2137
eligible residual O3 tests         114517
exact residual O3 divisors            765
last cap/order passes                   2
coprime first-sum passes                1
positive first rows                     0
```
No pending rows; combined adapter independently rerun at depths7–32, with exact slice assertions and dense raw-origin controls. This closes the entire allocation before geometry.

At (15,7), L5 now has only E1/O2/O3/O4; L3 even>=3, L4 and (16,6) remain. Global D>=22 unchanged. The exact constants and origin reductions are for the canonical normalized reciprocal witness, not unrestricted intrinsic integer complexity or fixed dyadic targets.


## 113. Exact quadratic residual intervals and complete fifteen-zero L5 exclusion (1 January 2027 UTC)

**Exact algorithm / literal-one synthesis and existing-idea audit at `3a9b9a238405755201cf0afc7bec26c8d10b06d7`.** Checked THEORY.md, both indexes, §§20,45–46,105,108–112 here, saturated forest §§64–65,68,86 and state §32 raw-count caps. Sections110–112 establish high-band selection and raw odd-three origins for other maximal groups. The strict extension is a different mixed-type high band, complete residual origin menu below one third, and an exact two-interval conditioned divisor search closing the remaining E1/O2/O3/O4 group. [Exact replay](../code/rank22-four-factor-L5-final-replay.cjs), blob `cf35f0761585a4562791d4ae76f5dba9d96559bf`, source-pinned to §46.

For E1,O2,O3,O4 at L5,z<=15 the caps are (2/3,7/9,7/9,25/27), raw maxima (2,3,5,9). Section46 gives d<=137 (and d>=7), E1>=962/4473>4/27, both O2 and O3>=379/1353>7/27. At least one of the O2/O3 pair exceeds13/27, because
```
e3(2/3,13/27,13/27,25/27)=18967/19683<1.
```
We select the greater normalized value H, remembering whether its type is O2 or O3, and allow both orientations in the early stage. This orientation does not presume their budget labels are interchangeable.

### Mixed high-band and residual origin menus

A raw-three word above7/27 must have a first-third: without one its maximum is7/27 (two ninths and one twenty-seventh). Above13/27 the list narrows to 2/3+3^-h,h>=2, or5/9, since with exactly one third and fewer than two ninths the largest possible value is13/27. Thus the high O2 list is complete; the high O3 also admits raw-five roots of the form in §112.

For that raw-five root, alpha>13/27 implies either j=1,r=0 or j=2,r=0. Indeed j>=3 gives at most1/27+4/9=13/27, j=1,r>=1 gives at most13/27, and j=2,r>=1 gives still less. At j=2, the product must exceed10/27, forcing both normalized two-token factors equal2/3, giving5/9 already in the high raw-three list. At j=1, the product must exceed4/27, so at least one of u,v is1 or2 (if both >=3, product <=(10/27)^2<4/27). Thus high O3 extends the raw-three high list solely by j=1,r=0, min(u,v)<=2. This is O(d) menu size, including both high-type alternatives.

In the residual band alpha>=379/1353>7/27, use all raw-three words with a first-third and terminal token. Raw-five j=1 is the §112 exact reduced-denominator family (r+u+v=h). For j>=2, if r>=1 the value is at most1/9+4/27=7/27, impossible. For r=0 with both u,v>=3, the value is at most1/9+(10/27)^2=181/729<379/1353. Hence enumerate j>=2,r=0,min(u,v)<=2, using unreduced depth max(j,u+v)<=h+2 as in §112 (at most two carries can eliminate terminal levels). Normalize by removing powers of3, then use exact digit, cap, parity and reduced depth checks. With selected residual depth <=135 this gives 9,179 O2 and216,476 O3 states. The replay independently checks equality to direct low-depth raw origins through h=7, including possible denominator cancellation. This proof of coverage uses actual raw-count origins, not an arbitrary restriction of the canonical digit words.

### Exact two-interval conditioned divisor search

Generate the entire complement interval as in §46, select a dividing H from one of the mixed high lists, then a coprime dividing E1 with normalized value E. The remaining product w is shared by C (the other O2/O3) and D (O4). Necessarily C<=7/9, D<=25/27 and w<=175/243. Apply §111's unequal-cap endpoint test, leaving176,964 records. For a fixed pair E,H,w, orient C<=H, and require
```
C >= (1-E H V)/(E H+E V+H V),    C >= w/V,  V=25/27.
```
These give an exact rational interval for C, together with the cap C<=H. There is also a stronger exact first-sum test than just the endpoint bound:
```
E H (C+w/C)+(E+H)w >= 1.
```
Because C+w/C decreases up to sqrt(w) and increases thereafter, the acceptable part of this interval is a union of at most two outside subintervals. Sort the residual menu by exact normalized rational value once. Locate the lower/upper endpoints by binary search and split at C^2>=w (no square root computed). On each monotone part binary-search the displayed inequality after cross multiplying positive denominators; retain both outer slices. If H=A/X, E=B/Y, w=q/T, C=u/p, its integral comparison is
```
A B (T u^2+q p^2)+(A Y+B X) q u p >= X Y T u p.
```
This makes the later divisor scan lossless and avoids testing every residual word against every pair. It is a general four-constant exact state reduction for fixed two constants and remaining product, not tied to these particular cap values. All intervals are conservative until actual division; after checking reduced numerator divisibility, determine depth/numerator for D, enforce cap, mass, parity, distinct pairwise coprimality and the exact first row. The code checks the binary searches against direct predicate scans on initial nonempty intervals. No floating-point decisions.

**Completed census over disjoint depth intervals7–137:**
```
outer complements                  428369
high divisor visits                 418280
even divisor visits                1144107
conditioned pair rows               176964
nonempty initial residual interval  126725
eligible quadratic-slice tests     1198288
exact residual divisors              30946
last O4 cap passes                      20
coprime first-sum passes                11
positive first-row orientation records  2
```
Both first-row records are the same previously excluded §46 tuple after relabeling H: d=12,b=357211, u=(7,2,19,655), h=(2,1,3,6), y=(1,1,4,107). The second-row residual is −3795, exactly as in §46 and §110, irrespective of the two type orientations. Therefore no second row exists. Combined adapter reran depths7–32, including raw-origin equality and quadratic interval controls, and matched every count and both row records. All eight original slices completed, no pending rows.

**Consequent closure of L5.** The five maximal L5 allocations from §108 are now excluded by §§108,110–113, with smaller allocations dominated by those caps/raw-mass menus. Together with §§105–107, at z15,d_+=7 every arity-four outer length except L3 with even size>=3 or L4 has been excluded. Binary and higher dimensions were already closed by §§103,109; (16,6) remains separate. The global D>=22 normalized improving-witness theorem is unchanged. This is not a claim about arbitrary intrinsic integer complexity or a fixed numerical target.


## 114. Complete fifteen-zero arity-four L4 exclusion by high-band orientations (1 January 2027 UTC)

**Bounds/cross-lane synthesis and existing-idea audit at `572cd6510f8eba8a466a68c5da4bc5a94d8badb7`.** Checked THEORY.md, both indexes, §§20,45–46,105,108–113 here, state §32 parity caps, saturated-forest §§64–68,86 and fixed-defect rank shells. Section46 closes L4 at z<=14; §113 supplies the exact conditional quadratic interval algorithm, but does not cover enlarged L4. Strict extension closes every maximal L4 allocation at z<=15, including the additional one-third outer complement family. [Independent exact replay](../code/rank22-four-factor-L4-replay.cjs), blob `159bb4f0052727c59f7df4766f3193ca633f2a9f`, uses the same proved interval recurrence but independently implements the cap/word enumeration.

At L4 all four children active and odd, total child zero budget<=11. The maximal allocations are
```
A: O2,O2,O2,O5    B: O2,O2,O3,O4    C: O2,O3,O3,O3.
```
Every smaller allocation is covered by one of the three cap/raw-mass menus. The product caps are27097/59049,8575/19683,2401/6561, respectively. By the digit-complement identity (§46) the total reduced depth d is at least8 and at most231,204,189 respectively.

Write c=a/3^d and b=3^d−a for the canonical reduced outer complement. Its digit mass is even and <=4, with nonzero terminal digit at depth d. Since c<=27097/59049, b/3^d>1/2. At d>=8 a two-token reduced complement has value <=1/3+3^-d<1/2; hence the mass is exactly4. If it has no third its value is <=2/9+2/27. If it has exactly one third and not two ninths, its value is <=1/3+1/9+2/27=14/27, also below the necessary lower bound 1−27097/59049. Thus either it has two first thirds or one third and two ninths. The precise possible numerators are
```
a=3^(d−1)−3^(d−j)−1, 2<=j<=d;
a=4*3^(d−2)−1.
```
The second family has c>=4/9−3^-8, above the caps of B,C, so occurs only in A. No truncated depth or approximated comparison is involved.

Every O2 or O3 factor is at least c divided by the other three caps, hence at least
```
(2/9−3^-8)/[(7/9)^2(79/81)] =1457/3871>145/399>29/81.
```
For raw-three this forces a first-third, and the earlier of the two other terms has depth<=3 (otherwise value<=1/3+2/81=29/81). The complete selected O2 list is therefore 1/3+3^-i+3^-h with 1<=i<=min(3,h), reduced and capped. For selected O3 use the exact residual origin menu of §112. In its j=1 raw-five family the scale r<=2 suffices, since r>=3 gives alpha<=1/3+4/243<145/399. The exact j>=2 catalogue (4/9+3^-j and11/27) is reused without relaxation. Scalar caps alone are retained on the final unselected factor.

### High-band selection and exact residual search

In A,B at least one of the first three children exceeds13/27, since
```
e3(13/27,13/27,13/27,79/81)=15548/19683<1.
```
Choose their largest normalized constant H (either O2 or O3) from the complete high list, then choose another O2, E. If both nonspecified O2s have the same type, orient the larger as E; otherwise leave the O3 residual in the exact origin menu. The residual of the first three has C<=H, and also C<=E if the last two have equal type and were oriented. In C the largest two exceed5/9 because e3(7/9,5/9,5/9,5/9)=650/729<1. At least three exceed13/27 because e3(7/9,7/9,13/27,13/27)=6188/6561<1. Orient all four in decreasing normalized value, trying every position of the single O2, select the first two from their respective high menus and impose the order on both residuals. Enforcing the third high bound where used is just a necessary condition; omitting it in the O2-last orientation conservatively enlarges that search.

For each a first test high H divides a, choose coprime E dividing the remaining numerator within the exact depth sum, then compute product w of the two remaining normalized constants. The product cap, lower bound (1−EH V)/(EH+EV+HV), lower bound w/V, and required orientation give an exact sorted candidate interval for C, where V is the last menu cap. Apply §113's exact quadratic two-interval filter using EH(C+w/C)+(E+H)w>=1. All possible selected C values in their complete origin lists are tested in those intervals, then last numerator and depth are fixed by exact division. Only cap, mass, parity and ordering compatible last values remain; none do. All actual tuples admit one of the stipulated orientations, and all pruning is by proved necessary conditions.

**Completed exact census** (complements, first dividing high visits, second dividing visits, nonempty initial intervals, eligible quadratic-slice tests, exact candidate divisors, last cap/order passes, coprime first-sum passes):
```
A, d=8..231: 26768,10965,3105,92,13249,3,0,0
B, d=8..204: 20685,19243,5390,76,689,10,0,0
C, d=8..189: 17745,20082,1435,8,8,2,0,0
```
Selected O2/O3 menu counts689/27253,608/21313,563/18328. Every disjoint depth slice completed, then all three entire depth ranges were rerun independently with the full-count assertions. Each replay additionally checks exact menu equality against direct raw origins through depth7 and matches its first nonempty quadratic intervals against direct scans. No cap pass, first row, pending geometry, or guarded state.

Together with §§105–107,108,110–113, **all arity-four at (15,7) is excluded except L3 with even size >=3**. The binary and higher-dimensional branches are already exhausted by §§103,109. The (16,6) allocation remains independent. The global necessary normalized collision-rank bound D>=22 is unchanged. No intrinsic complexity claim or fixed dyadic target.


## 115. Complete fifteen-zero rank-seven exclusion via the L3 single-complement family (1 January 2027 UTC)

**Bounds/cross-lane synthesis and prior-idea audit at `d1da1ad8c0b554ee9a7cee8b2b346d12a7b081a8`.** Checked THEORY.md, both indexes, §§20,45–46,93,103,105,108–114 here, the sharp parity/raw caps in state §§32–33, saturated-forest §§64–68 and the pinned interval replays. Prior §105 eliminates L3 even-one/two, §114 eliminates L4 and §§108,110–113 eliminate L5. Strict extension: close every larger-even L3 allocation by a single complement family and exact sparse odd and even-four raw-origin catalogues. [Complete exact replay](../code/rank22-four-factor-L3-replay.cjs), blob `821332cdb2f547ae7f5789897e285aa5b47acca8`.

At (15,7), the only still unexcluded scalar geometry is arity four, single atom, L3, all children active and even size>=3. The maximal allocations under the remaining child zero budget12 are
```
E3/O2/O2/O5, E3/O2/O3/O4, E3/O3/O3/O3,
E4/O2/O2/O4, E4/O2/O3/O3, E5/O2/O2/O3, E6/O2/O2/O2.
```
Use the prior E3=(4,8/9),E4=(6,26/27),E5=(10,80/81),E6=(18,728/729) (raw cap,value cap), and the O2–O5 caps of §§46,108–114. Each allocation's product cap is <=31850/59049<5/9−3^-7. Total reduced depth d>=7 and the seven upper bounds via the complement digit identity are307,271,251,244,226,226,244, respectively. The reduced outer complement b must have odd canonical digit mass<=3 and terminal depth d. With mass1 its value is3^-d; with three tokens and no first-third its value is <=7/27; with exactly one first-third and another depth>=2 its value is <=4/9+3^-d. All contradict c<=31850/59049. Hence exactly two first-thirds and a terminal token, giving the single family
```
b=2*3^(d−1)+1,   a=3^(d−1)−1.
```
This is an exact structural depth family, not a specific dyadic input.

Combining c>=1/3−3^-7 with the caps of the other three factors gives universal floors over the seven groups (for the respective types): O2>=12/25>37/81; O3>=13/25>13/27; E3>=312/553>5/9; E4>=104/175>16/27. Therefore the O2 list is 2/3+3^-h (h>=2) or5/9 or13/27; the O3 list is precisely the conservative high origin list above13/27 in §113. For E3 a mass-two word above5/9 is exactly2/3. A mass-four word above5/9 has two first thirds and two later tokens, or one first third and two ninths plus one later token (otherwise <=14/27). The latter is5/9+3^-h for h>=3. This gives O(d²) even-three words, without arbitrary origin constraints.

### Even-four raw-origin compression

At four active zeros even parity has at most raw6; the genuine raw6 root is a unary primitive above an odd-three raw5 child (state §32 and its child-size partition argument). Indeed the other partitions of three active child zeros have raw products3*2 and2^3, both even, hence odd root numerator. Up to pure scales, every raw-six value is consequently in
```
alpha=3^-j+3^-k+3^-r(1/3+3^-u)(1/3+3^-v),
j,k,u,v>=1, r>=0.
```
This independently relaxed shape contains every allowed hierarchy; reduced mass<=4 is already included in the E3 canonical list with the stronger E4 cap/floor. In the necessary band alpha>16/27, split as follows.

- Both primitives at thirds: j=k=1. Product terminal depth h=r+u+v>=2 is not canceled by either shallower primitive, so enumerate h, u<=v, u+v<=h exactly.
- Exactly one third: say j=1,k>=2. If r>=1 then alpha<=1/3+1/9+4/27=16/27, impossible. Thus r=0. If both u,v>=3 then alpha<=1/3+1/9+(10/27)^2<16/27, impossible. Hence min(u,v)<=2. Enumerate k,u+v up to h+2, and reduce the resulting denominator exactly. At most two carries can shorten terminal depth for a raw-six even positive numerator, since canonical mass is at least2; every eliminated depth requires one carry costing two raw tokens.
- Neither primitive at thirds: if r>=1 the cap is2/9+4/27<16/27, and if one normalized factor is <=4/9 the cap is2/9+8/27<16/27. Both normalized factors must therefore equal2/3 with r=0. If one primitive is below a ninth, alpha<=1/9+1/27+4/9=16/27, so j=k=2 and alpha=2/3.

The full even-four high catalogue has 1,248,113 reduced states at depth<=244. Its construction by raw terms ensures canonical mass <=6 automatically; the replay independently reran both with and without the redundant repeated digit-mass test and every count matched. Other selected lists use the same raw-term principle. Low-depth direct enumeration checks equality of all selected menus to their independent canonical digit/raw-origin supersets through depth7, allowing the two terminal carry steps.

### Exact full scalar closure

Always select two of the O2/O3 factors first, with identical type sorted by normalized constant, then either the remaining O2/O3 (if present) or the E3/E4 raw-origin value. Apply exact divisibility, pairwise coprimality, total depth and product caps; the remaining factor is determined by the quotient, so only its conservative cap, raw mass and parity are needed. For each pair apply the exact §113 lower/upper and quadratic two-interval filter on the sorted selected menu. There is no assumed factorization of the large outer numerator; exact sparse divisor candidates suffice. Every actual tuple lies in an enumerated orientation. The following exact results were independently rerun for all seven full depth ranges with assertions. Counts are complements, first divisor visits, second divisor visits, nonempty initial intervals, candidate divisor tests in the exact quadratic slices, exact divides, last cap passes, coprime first-sum passes:
```
E3/O2/O2/O5: 301,259,156,58,376204,205,1,1
E3/O2/O3/O4: 265,228,296,107,378628,291,0,0
E3/O3/O3/O3: 245,212,117,13,13,0,0,0
E4/O2/O2/O4: 238,204,123,85,3872578,260,0,0
E4/O2/O3/O3: 220,189,242,32,3629,13,0,0
E5/O2/O2/O3: 220,189,112,18,1839,11,0,0
E6/O2/O2/O2: 238,204,123,18,2262,6,0,0
```
The sole final-cap/first-sum row in E3/O2/O2/O5 has **no positive first coefficient solution** by the exact §46 modular grid solve. No first row, second row, truncated state or untested depth remains. Total1727 complements,1485 first-divisor visits,1169 second visits,331 nonempty intervals,4,635,153 candidate divisor tests,786 exact divides,1 cap/first-sum pass,0 positive rows. The direct interval comparisons on initial nonempty slices and independent raw origin controls also match.

**Consequences.** This closes the last L3 arity-four case at (15,7). With §§103,105–109,110–114 all higher-dimensional, binary, triple, pure and active four-factor geometries there are excluded. Therefore **the entire (15,7) allocation at total actual collision rank D=22 is impossible** under the canonical normalized fractional improving-witness extraction hypotheses. Combined with §§99–101,107, the only remaining equality allocation is (16,6). The global D>=22 inequality is unchanged until this last allocation is settled; no unrestricted intrinsic integer-complexity or particular dyadic exponent claim.


## 116. All-arity grouped atom deficit reserve, distinct subset depths, and pure arity-three removal (1 January 2027 UTC)

**Literal-one theory / existing-idea and proof-overlap audit at `29b5e12740aefc88579cb0ff47b231661f9b4c57`.** Checked THEORY.md, both indexes, this packet §§1–2,20,46,48–66,105,113–115, saturated forest §§60,63–65,68 (grouping reserve, common monoid, two-block shape screen), canonical asymptotic §§17.140–148,159,165, sparse-digit chambers, fixed-defect rank shells and ranked-residue windows, state §§32–36. The earlier first-sum condition e_(k−1)>=1 and §20's cap-box product relaxation, the binary grouping argument for a pure reciprocal, and the complementary equal-degree obstruction §105 are prior. The strict extension is a stronger all-subgroup atom-row polytope, an atom unit gap eliminating every pure factor at arity>=3 under the canonical coefficient grid, and full subset-depth dissociation even in dimension one. [Exact finite controls](../code/arity-grouped-atom-deficit-replay.cjs), blob `5f0236b4f7cb0e8d6a4b9cf3f96e82f873a4a6f0`. The first-row proof is independent of reciprocal arithmetic; the grid and depth consequences explicitly require canonical extraction.

### Exact grouped atom-row polytope

Let H=product_(i=1)^k A_i be a positive almost-unit polynomial product, each factor monic, nonconstant, constant alpha_i in (0,1), and every nonconstant occupied coefficient of H equal one. Use the common positive support monoid and its common atom s (or just common least positive exponent on the line), as in the canonical predecessor-support theorem. Define p=product alpha_i, x_i=[s]A_i, and
```
m_i = (p/alpha_i) x_i,   delta_i=1−alpha_i.
```
Every coefficient of every nonempty proper grouped product is <=1: transport that coefficient by choosing the complementary group's leading monomial of coefficient1, and use positivity. This applies to arbitrary groupings, not solely the full-factor first row. Since s is an atom, it cannot be the sum of two positive positions; every factor and group has only the single-term contributions at s. Therefore sum_i m_i=1 and for each nonempty proper subset S,
```
sum_(i in S) m_i <= product_(j notin S) alpha_j
sum_(i in S) m_i >= 1−product_(i in S) alpha_i.
```
The second inequality is the first on the complementary subset. In particular m_i>=delta_i, so the uniform necessary condition is
```
sum_i (1−alpha_i) <= 1,    equivalently sum_i alpha_i >= k−1.       (A)
```
This is strictly stronger than the earlier scalar e_(k−1)>=1 alone: three constants3/5 have e2=27/25 but fail (A).

In fact (A) is **exactly** the feasibility condition for the relaxed atom-row polytope with all grouped coefficient caps. Indeed if sum_i delta_i<=1, choose arbitrary nonnegative slack allocations t_i summing to1−sum delta_i and let m_i=delta_i+t_i. For any S, sum_(i in S) delta_i>=1−product_(i in S) alpha_i by multiplication of 1−delta_i (union bound). The complementary argument gives both displayed inequalities. Conversely every admissible row has this form. This is a local row characterization only; subsequent coefficients and tree origins are additional constraints. It also proves an exact coordinate interval in this relaxation:
```
(1−alpha_i)/(p/alpha_i) <= x_i <=
[1−sum_(j!=i)(1−alpha_j)]/(p/alpha_i).                          (B)
```

For k>=3 the upper bound in (B) is **strictly less than one**. Indeed for at least two strictly positive deficits, product_(j!=i)(1−delta_j)>1−sum_(j!=i)delta_j. Thus no original factor has a unit coefficient at any common atom in arity>=3. In particular at k=3 the explicit gap bound is
```
x_i <= 1− (1−alpha_j)(1−alpha_l)/(alpha_j alpha_l).
```
This follows from exact grouped constraints, whereas the preceding scalar first-sum bound would allow x_i=1.

### Sharp cap-box price from the grouped reserve

For prescribed strict positive caps U_i<1, the relaxed grouped-row problem is empty if sum U_i<k−1. Otherwise the minimum product subject to 0<alpha_i<=U_i and (A) is exactly
```
min_i [(k−1−sum_(j!=i) U_j) product_(j!=i) U_j].
```
Proof: in deficit coordinates delta_i>=1−U_i, sum delta_i<=1; increasing a deficit decreases the product. On the boundary simplex with sum=1 the concave function sum log(1−delta_i) is minimized at a vertex (all extra deficit assigned to one slot). Since every U_j<1, each displayed residual alpha_i is positive. Vertex assignments attain each candidate in the relaxed row model. This is an additive-deficit simplex price, a complementary stronger necessary screen to the §20 e_(k−1) logarithmic box price. It does not assert the corresponding full product is realizable.

### Canonical ternary grid: no pure child at any arity>=3

Now require the exact coefficient grid from the canonical normalized reciprocal extraction used throughout this packet (e.g. §1 and §46): alpha_i=u_i/3^h_i reduced, positive first coefficient x_i on the grid y_i/3^(h_i−1) with 1<=y_i<=3^(h_i−1). In arity>=3 the strict unit gap above implies x_i<=1−3^(1−h_i). But (B) and p/alpha_i<1 imply x_i>1−alpha_i. Hence alpha_i>3^(1−h_i), i.e.
```
u_i>3,      h_i>=2.                                            (C)
```
In particular **every pure reciprocal u_i=1 is impossible at arity>=3, independently of zero budget or depth**; the full previous pure triple and pure four-factor case enumerations are now specializations of this uniform row obstruction. The same excludes reduced numerator2 and any depth-one factor. This is not an assertion about free arbitrary reciprocal coefficients outside the proved grid. It generalizes verbatim to radix B when the corresponding first-coefficient grid has denominator B^(h_i−1), giving u_i>B.

For a direct integer precheck, use a=product u_i,d=sum h_i. The first-row contributions m_i=(3 a/u_i)y_i/3^d satisfy
```
3 (a/u_i) y_i >= (3^h_i−u_i) 3^(d−h_i),
sum_i (a/u_i) y_i = 3^(d−1).
```
Ceiling the individual lower bounds before summation gives a divisor-free necessary rejection test; (B) provides matching integer upper bounds. These may be imposed before the existing bounded modular solve, with no excluded feasible row.

### Full subset-degree dissociation in dimension one

If A,B are products of disjoint nonempty groups of original factors and some original factor remains outside their union, group all remaining factors into C. By (A) for the three grouped factors, A_0+B_0>=2−C_0>1. Thus A and B cannot have a shared positive unit-coefficient position: the product AB would have coefficient at least A_0+B_0>1 there, contradicting the group cap. In particular their leading degrees cannot be equal. If the two groups exhaust all original factors, §105's complementary equal-degree argument applies unchanged: equality forces both grouped factors binomial, impossible when k>=3. Cancel a common intersection in any putative equality of two distinct subset degrees. The remaining disjoint groups either exhaust all factors or have a nonempty complement, and are therefore unequal. We conclude **all distinct subsets have distinct total leading degrees at arity>=3**, also in dimension one (the multidimensional canonical dissociation was already known). Homothety §17.159 transfers this to all subset sums of the reduced depths h_i. In particular all h_i are distinct. For reduced ternary constants with distinct h_i, their sum has reduced denominator 3^max h_i (the unique deepest numerator is a unit mod3), so cannot be the integer k−1. Thus (A) is strict in this canonical dimension-one case. Any sum of caps <=k−1 is immediately impossible. With (C), the triple total depth is at least2+3+4=9.

### Consequences at the remaining D=22 equality allocation

At (z,d_+)=(16,6), the only possible univariate arities/shapes remain §64's partitions 2+5,3+4,2+2+3. For arity3 with two distinct common atoms, a two-vertex chain has two positive positions s,t generating the same two-atom monoid; its monic endpoint t would be an atom with unit coefficient, violating (B). So both two-vertex sides must be antichains. Their common monoid has exactly the two singleton weights s,t, hence their leading degrees agree at s+t. Full subset-degree dissociation now contradicts that. Therefore **every residual arity-three seven-positive-vertex geometry has a single common atom**, and all exponents are integer multiples of it. The four-factor two-atom exclusion previously carried out using several shape cases at §105 also follows directly from these grouped lemmas.

All pure triple modes at z<=16 are eliminated by (C) without a denominator census. For active L>=12 there is not enough parity-conditioned active budget (even L requires three odd budgets>=2, odd L one even>=1 and two odd>=2). For L11 the only maximal active group E1/O2/O2 has E1<=4/9 by the depth-one exclusion, and sum caps <=4/9+7/9+7/9=2, impossible by strict (A). At L9 the active E1/O3/O3 allocation is excluded by the same cap sum. Thus the remaining active triple problem has L2–10, nonpure numerators>3, d>=9, all subset depths distinct, and a common single atom. Binary cases are unaffected by the strict arity>=3 unit gap. The global D>=22 remains; this is a structural reduction of the sole remaining (16,6) allocation, not its closure.

**Exact controls.** 5,000 positive rational cap triples through sextuples, 791 feasible relaxed atom rows,2,670 subset cap checks,618 strict unit-gap controls and693 pair-sum controls;500 cap-box fixtures with303 feasible grid points and463 infeasible cap boxes match the exact simplex price.3,000 distinct-denominator controls and22 pure-grid inequalities pass. The symbolic proof covers all cardinalities and depths; these are independent finite checks, not assumptions on the full polynomial product.


## 117. Sixteen-zero active triple L8–10 exclusion using the grouped atom intervals (1 January 2027 UTC)

**Swarm cross-lane / literal-one synthesis and overlap audit at `6d84bae7ad1c357e687e9a6ce3d7a066290d842f`.** Complete ordinary project roster checked (762 accessible records,20 project records,19 ordinary, zero eligible supported sends; independent theory only). Checked THEORY.md, both indexes, §§48–66 here (fifteen-zero triple precedents), §§112–116 (exact raw origin and new grouped reserve), state §§32–33 and saturated-forest §§60,63–68. The grouped atom theory §116 is prior; the strict extension closes every residual z<=16 all-active triple at L8,9,10 by smaller direct value menus and exact grouped intervals. [Exact direct/interval replay](../code/rank22-z16-triple-L8-L10-replay.cjs), blob `3c2309874922fedf0c4dffdc5ce144ccf1c8cb62`. Both complete modes executed, matching every group-compatible atom/second-row count. No factoring assumptions.

By §116 all active constants have depth>=2, all subset depths distinct, sum alpha_i>2, and every first coefficient nonunit. At L10,9,8 under total zero budget16, the maximal groups after E1/O3/O3 L9 exclusion are:
```
L10: O2/O2/O2
L9:  E1/O2/O4, O2/O2/E3
L8:  O2/O2/O4, O2/O3/O3.
```
E1 with depth>=2 has cap4/9. Apply sum>2 to get these individual strict lower floors, in the indicated orders:
```
L10 O2/O2/O2: 4/9,4/9,4/9
L9  E1/O2/O4: 8/27,17/27,7/9
L9  O2/O2/E3: 1/3,1/3,4/9
L8  O2/O2/O4: 8/27,8/27,4/9
L8  O2/O3/O3: 4/9,4/9,4/9.
```
For L9 E1/O2/O4 the odd-four high constant >7/9 has raw<=7: the odd raw9 three-singleton star has cap17/27 by state §32. Hence maximum total depths from the exact mass complement identity are18,25,22,44,41 in the corresponding order. All candidate numerator depths need at most dmax−4.

### Complete small constant menus

- O2 above8/27 has a first-third, since without one its three-token word is at most7/27; enumerate 1/3+3^-i+3^-h,1<=i<=h, reduce/cap. All larger lower bounds only trim this menu.
- E1 above8/27 must be 1/3+3^-h,h>=2. E3 above4/9 needs canonical mass4 with at least one first-third: mass2 at depth>=2 has value<=4/9. Enumerate first-third, two intermediate tokens and last-depth token, with reduced cap and parity.
- O3 above4/9 has the raw-three chain or raw-five fork from §112. In the latter, j=1 requires r<=1 (otherwise value<=1/3+4/81<4/9); if j>=2 then r=0 and product>1/3, forcing both normalized child factors equal2/3. Hence at each h the list uses the first-third raw-three word, primitive1/3 plus the scaled two-by-two product at total product depth h and r=0 or1, and 4/9+3^-h. This is a safe complete origin list.
- O4 above7/9 has odd canonical mass5 or7, two first-thirds, at least one ninth and a terminal-depth token. Indeed a mass<=7 word without two thirds has value at most53/81, and with two thirds but no ninth at most2/3+2/27+2/81+1/243<7/9. Enumerate remaining one or three reciprocal positions, check exact canonical mass.
- O4 above4/9 uses the complete raw3/5,raw7,raw9 origins from state §32 and §70. For a canonical five-token word, a first-third and one further term at depth<=2 are necessary (without the latter its maximum is1/3+2/27+2/81<4/9); enumerate the remaining terms freely. The three-token case is above. The raw7 value is one primitive plus a scaled product of normalized three-token and two-token factors,
```
3^-j + 3^-r (1/3+3^-u+3^-v)(1/3+3^-w),
1<=u<=v, w>=1.
```
Allowing the normalized three-token factor to attain one is safe. If j>=2 and r>=1 the value is at most1/9+2/9, too small; if j=1,r>=2 it is at most1/3+2/27, too small. Therefore r=0 or (j=1,r=1). The raw9 value has three normalized two-token factors instead; j>=2 caps it by1/9+8/27, and r>=1 with j=1 caps it by1/3+8/81. Both are <4/9. Thus only j=1,r=0. All raw depths need be at most the reduced depth plus three, because raw count<=9 and a high odd nonpure canonical word has mass>=3, so at most three carries can remove terminal levels. Normalize afterward. The replay independently tests the O4 high menu equality at reduced depths2–6 against unrestricted raw polynomial origins (including terminal carry).

### Exact grouped interval enumeration and matched result

For a chosen pair A,B with depth h_A,h_B and each possible third depth h, all grouped first-sum bounds and strict (A) of §116 are equivalent to requiring C at least the three inclusive floors
```
1−AB, (1−A)/B, (1−B)/A
```
and strictly greater than 2−A−B. The floors impose only the relaxed necessary first/grouped constant inequalities. At fixed h, translate each to an exact integer numerator lower bound (ceil for inclusive, floor+1 for strict). A sorted numerator list uses one binary search to restrict the third factor; this is an alternative lossless scalar pruning to the fixed-product quadratic interval of §113. Exact outer b=3^d−u_A u_B u_C must have positive terminal digit, mass<=L and correct parity; require pairwise coprime reduced numerators, distinct disjoint depth sums, positive first coefficient grid excluding unit, then the grouped atom lower rows of §116, and second row. All selected constants exceed1/3, so every coordinate in the first and second row has a unique bounded residue representative.

Completed interval-mode counts (eligible first pair visits, eligible third candidates, coprime tuples, complement mass/parity passes, strict sum passes, positive nonunit first rows, grouped atom row passes, second rows):
```
L8  O2/O2/O4    1717,423973,350487,39,39,3,1,0
L8  O2/O3/O3    1525,4067,3268,9,9,0,0,0
L10 O2/O2/O2    56,44,34,2,2,0,0,0
L9  E1/O2/O4    35,8324,7005,15,15,0,0,0
L9  O2/O2/E3    311,1865,1539,19,19,0,0,0
```
The direct mode omits all third-coordinate grouped bounds but keeps exact sum and row checks; it enumerates 5,692,402 eligible third candidates for the largest L8 group and matches all five final sum/first/grouped/second counts. Both full modes completed independently. The one grouped first row is d9, u=(7,37,25), h=(2,4,3), y=(2,21,4), b=13208. Its exact positive cross sum is1934, giving second-row residual R=3^8−3*1934=759. The only bounded modular coordinates (3,24,1) have weighted sum7234, not759. No second row can exist. Thus no positive geometry remains for these allocations.

Combining §116, **all z<=16 triple outer lengths L>=8 and all pure modes are closed**. The only active triple lengths left at (16,6) are L2–7, one atom, distinct subset depths; the binary case is independent. Global D>=22 unchanged. No intrinsic complexity lower bound or fixed dyadic target is asserted.


## 118. Low-zero rooted atom price and sixteen-zero even-one/two triple L7 closure (1 January 2027 UTC)

**Literal-one / exact structural synthesis and existing-idea audit at `b4b84092b6cc5758edbd8492aa659c9ee56a376e`.** Checked THEORY.md, both indexes, §§25,53–54,62,64–66,116–117 here, saturated-forest §§60,64–65, canonical active-zero grammar §17.140, exact state §29 formal ideal expansion and reciprocal token price, and §55 all-order atom reserve. Previous E1/E2 equivalence is only a constant-state cap equivalence and cannot be used as a statement about hidden zeros or first-coefficient prices. The strict extension makes that distinction, proves a low-zero atom coefficient bound based on **total** child zero count, and eliminates the entire E1/E2 part of L7 at z<=16 in the remaining seven-positive-vertex, single-atom triple geometry. [Exact small-forest replay](../code/low-zero-rooted-atom-price-replay.cjs), blob `a02be831b6d7dd0e9df0ad1b22e8b104d25691`.

### Low-zero atom price in a rooted factor with two or three positive vertices

Let a strict subunit coefficient factor in a genuine arity-three reciprocal witness have r_i in {2,3} positive vertices, an even reduced constant numerator, and at most two **total** zero vertices. Use the canonical positive-subtree forest grammar, where original primitive labels are single reciprocals of three and formal ideal coefficients are products of omitted-frontier primitives summed over projected ideals (state §29). The first atom coefficient x is strictly below one by §116.

The factor cannot split into independent nontrivial rooted components: with only two or three positive vertices at least one component would have exactly one positive vertex, a binomial. Flattening this component into the exposed product would trigger saturated §64's direct progression replacement at z>=r, as holds at the remaining D=22 allocation. Unit nonconstant factors are excluded by canonical §17.140. Thus in a genuine bad witness the factor is represented by a single rooted component. Its root cannot be positive, because a positive root has a pure reciprocal constant and §116 excludes it. There is therefore a zero root above all its positive vertices.

With one total zero this root is the only zero. With two total zeros, if the second zero is also constant-active (no preceding positive vertex), both active zeros are nested in this rooted factor. Its raw constant count is exactly three: one root primitive, plus the two raw terms of the remaining active zero times aggregate single reciprocal factors. Since ternary carries preserve parity, that would make the reduced numerator odd, contrary to the even type. Consequently the second zero, if present, is hidden below a positive vertex. This is why a constant cap for E2 alone is not a first-coefficient bound.

Let t be the number of positive roots immediately below the sole active zero frontier, after noting that any other zero is hidden below a positive vertex. The projection of an ideal at the least positive exponent s must contain exactly one positive root of weight s and no other positive vertex: a preceding positive vertex along a path would give a strictly smaller positive ideal exponent. Thus the atom coefficient is a sum over those root-singleton ideals and their allowable hidden zero choices.

- With only one total zero, the active root is included in every nonempty positive ideal, and there is no further zero choice. Each singleton root contributes one reciprocal term. If at most two roots have weight s, the strictly subunit coefficient with at most two terms is <=2/3. If three roots have weight s, all three positive vertices are independent root leaves of equal weight. The coefficient at total degree minus s is the sum of their three primitive reciprocals; it is <=1, hence each <=1/3. The first coefficient is the sum of pair products of these three primitives, at most1/3. Thus in all cases x<=2/3.
- With two total zeros and one hidden zero there can be at most two positive roots, because the hidden zero must have a positive descendant. If there is a sole positive root, its singleton may have at most two raw reciprocal contributions (the hidden zero included or excluded). For two positive roots and three total positives, one of those roots contains the remaining positive descendant and the hidden zero. Choosing the other singleton cannot access that hidden node, so the sum has at most three raw reciprocal terms: at most two for one singleton and one for the other. If there are only two positive vertices the only possible hidden arrangement is along a sole-root chain, giving at most two terms. Since x<1, a three-token sum is <=7/9, a two-token sum <=2/3.

We have proved the uniform necessary prices
```
total zero count <=1, or r_i=2 with total zero count <=2: x<=2/3;
r_i=3 with total zero count <=2:                         x<=7/9.
```
The argument is entirely in the actual rooted ideal grammar, not inferred from the scalar constant menu. It also holds if the available coefficient profile has fewer reciprocal terms than the stated maximum. By §116's lower bound x >=(1−alpha)/P_other, these give exact new companion product floors. Since the even-one/two constant menu has depth>=2, alpha<=4/9, the floors are respectively
```
P_other >=5/6,    or P_other>=5/7.
```
More finely, alpha=1/3+3^-h (the two-ninth possibility has numerator2 and is excluded by §116), so the one-zero bound gives P_other >=(3/2)(1−alpha). At h>=3 this is17/18; at h>=4 it is53/54; at h>=5 it is161/162. These are strict budget-conditioned scalar improvements, independently of the outer length.

### Complete even-one/two part of the remaining L7 triple

At z<=16, active all-nonpure L7, the total child zero budget is9. We split actual even factor total zero count1 versus2, rather than dominating both by the same constant cap.

**Even total1.** Maximal companion types are O2/O6, O3/O5 and O4/O4. Their product caps for the first two are respectively <=(7/9)(2173/2187)<5/6 and (7/9)(79/81)<5/6. Only O4/O4 can pass. Its product cap (25/27)^2<17/18 forces alpha=4/9 (h=2), and each odd factor is at least (5/6)/(25/27)=9/10. An O4 value above23/27 has canonical mass<=5 (state §32 and earlier high origin lemmas); the value>=9/10 forces two first-thirds and two ninths, since any mass-five word without them is <=23/27. Hence 8/9+3^-h with h=3 or4. By distinct depths §116 both h=3 and4 must occur. The unique candidate then has d=9, a=4*25*73=7300 and b=3^9−7300=12383, ternary digits 121222122, mass15>7. Contradiction.

**Even total2.** Remaining companion budget7 gives O2/O5 or O3/O4. If the even factor has two positive vertices, the same P_other>=5/6 kills both. If it has three vertices, x<=7/9 and their cap products are553/729 and175/243. The lower alpha>=1−(7/9)P_cap is respectively2690/6561 or962/2187, both >10/27; hence alpha=4/9 at depth2. P_other>=5/7 forces the smaller odd-type factor above19/27: respectively (5/7)/(79/81)=405/553 or (5/7)/(25/27)=27/35. By the complete high menus O2 or O3 in this band must be7/9 at depth2 (the next O2 value19/27; the odd-three raw-five exceptional17/27 is smaller). This violates distinct depths. Thus every even-one/two L7 active triple is impossible, without a residual factor census.

### Additional reusable lower-length narrowing

The same proof gives useful exact restrictions in the remaining shorter lengths, though not a closure of all of them. At L5 (even actual total1), O2/O8 and O3/O7 are impossible (product<=7/9); O4/O6 forces h=2 and O5/O5 permits only h=2 or3. At L3 (even actual total1), O2/O10 and O3/O9 are impossible; O4/O8 forces h=2, O5/O7 h<=3, and O6/O6 h<=4, using the corresponding strict product floors above and harmless cap1 for higher odd sizes. At L5 or3 (even actual total2), every group with a companion O2 or O3 and the other companion cap at most1 is impossible: if r_i=2 then P_other<=7/9<5/6; if r_i=3 then alpha>=1−(7/9)^2=32/81>10/27 forces h=2, and P_other>=5/7 forces that O2/O3 constant to be7/9 also at depth2. These lower-length implications are uniform bounds only; other allocations remain open.

**Exact small-tree controls.** 34,704 rooted normalized forests of two or three positive vertices and one/two total zero vertices, with positive shifts1 or2 and primitive depths0..2 (zero primitives strictly subunit), expanded by every ancestor-closed raw ideal. After positive-subtree, strict subunit/even numerator, coefficient cap and nonunit atom filters,4,508 exact atom-price inequalities pass (1,196 one-zero,3,312 two-zero;136 with two positive vertices). The maxima2/3 and7/9 are attained in these local fixtures. The symbolic argument handles all depths and does not infer the entire exposed product from these local examples.

The remaining rank22 L7 triple groups have even child total>=3. Other active L2–6 triple groups and binary remain. Global D>=22 unchanged; no ordinary intrinsic complexity or fixed dyadic claim.


## 119. Complete sixteen-zero active triple L7 exclusion by raw-origin interval and complement congruence census (1 January 2027 UTC)

**Exact-state / existing-idea and proof-overlap audit at `3d3b3d2186647dba64113a0cf417e3b6676de8fc`.** Checked THEORY.md, both indexes, §§22–23,53–56,66,112–118 here, state §§32–36 and §55, saturated forest §§60,64–65, and the prior sparse odd-pair complement replay (verified §56 blob `20cc587569e2b7c1277f5cdb566aa14d85692a34`). Section118 already excludes E1/E2 at z<=16,L7. The strict extension closes the four remaining higher-even groups using the same grouped inequality floors from §116, complete selected origin menus, and a refined integer complement census for E5. [E3/E4 exact origin replay](../code/rank22-z16-triple-L7-E3E4-replay.cjs), blob `3058947c6f3db5d592e96a31f6d0872b660f8e82`; [E5 checked C++/GMP replay](../code/rank22-z16-triple-L7-E5-replay.cpp), blob `fcb63594e47f0801dfb7659eb0ff7022d5cfb22a`. The latter can be built with g++ -O3 -std=c++17 and linked with -lgmpxx -lgmp.

For active L7,z<=16, maximal remaining allocations E3/O2/O4,E3/O3/O3,E4/O2/O3,E5/O2/O2 have raw product caps108,100,90,90 and reduced depth limits57,53,48,48. Every h_i>=2, d>=9, all subset depths distinct, and sum alpha_i>2 by §116. The strict individual scalar floors from that sum are respectively
```
E3/O2/O4: 8/27,5/27,1/3
E3/O3/O3: 4/9,1/3,1/3
E4/O2/O3: 4/9,7/27,7/27
E5/O2/O2: 4/9,19/81,19/81.
```
In E3/O2/O4 the greater of E3 and O2 exceeds29/54, and in E3/O3/O3 the larger O3 exceeds5/9. Enumerate both E3/O2 orientations with that strict high band, and the high O3 then other O3 in the second group. The E4 group uses O2,O3 first and even residual. As in §117, all selected depths use exact residual feasibility intervals, modulo divisor or explicit selected value menus, proper grouped constraints and strict nonunit first row.

### Complete conservative selected origin menus

The O2 lower floor >5/27 forces a canonical first-third or two ninths, giving 1/3+3^-i+3^-h or2/9+3^-h. For O3 >7/27, raw-three needs a first-third; its raw-five form from §112 is 3^-j+3^-r (1/3+3^-u)(1/3+3^-v), u<=v. If j>=2,r>=1 then value<=7/27, so j>=2 requires r=0. If then u,v>=3, value<=1/9+(10/27)^2<7/27, so min(u,v)<=2. For j=1 all allowed scales and gaps are enumerated with depth bound. Reduce exactly, with at most two trailing carry steps in a raw-five origin. These restrictions also cover the higher floor >1/3, with no assumption of actual tree hierarchy beyond the origin family.

For E3 above8/27 a canonical even word of mass2/4 must contain a first-third (without one its value is <=8/27), so use first-third, terminal and either zero or two arbitrary additional tokens. For E4 above4/9 use the mass<=4 sublist plus the raw-six origin of §115:
```
3^-j+3^-k+3^-r (1/3+3^-u)(1/3+3^-v), j<=k,u<=v.
```
If j=1 allow k,r,u,v subject to raw depth<=reduced limit+2. If j>=2, r>=1 would give value<=2/9+4/27<4/9, and with r=0,u,v>=2 the cap is2/9+16/81<4/9. Hence r=0,u=1 for the other family. All origins reduce to actual denominators and exact mass/value caps.

For O4 above1/3, raw3 or5 canonical words need a first-third (mass<=5 without one gives <=25/81); enumerate all remaining positions. For raw7, the origin in §117 has primitive depth j and scaled product of normalized three-token and two-token factors. At j>=2, r>=1 the cap is1/9+2/9=1/3, so this branch requires r=0, while j=1 permits arbitrary scales. For raw9, the normalized three-singleton product with primitive j has r arbitrary for j=1. For j>=2, r>=1 would be too small, and at r=0 the product must exceed2/9. If any two-token child is <=4/9, product <=16/81<2/9; thus all equal2/3. With j>=3 total <=1/3, leaving only j=2, constant11/27. Raw denominators through reduced limit+3 suffice (high odd canonical mass>=3, raw9 thus at most three carries). These are complete safe origin menus, not arbitrary compact truncation.

### E3/E4 direct matched interval census

The E3/E4 replay compares all grouped lower bounds at each third-factor depth with the exact numerator bins, then checks coprimality, outer complement digit mass/parity and the exact first/second rows. No residual group order is excluded except the high-first orientation or identical-type order. Direct low-depth origin controls for O3,E4,O4 compare the full unpruned raw origin formula (all primitive depths and scales through the carry depth) against the selected catalogues through reduced depth5. Four completed searches:
```
orientation      candidate pair visits   eligible third   coprime   complement   strict sum   first   grouped   second
E3,O2,O4                58189              18787632       15990990      72          72          3       1        0
O2,E3,O4                55091              16161612       13596699      46          46          2       1        0
O3,O3,E3                20430                145909         124125      17          17          0       0        0
O2,O3,E4                31200               1167069         981288      54          54          4       0        0
```
The two E3/O2/O4 scans permit the correct single-small-coordinate modular solve if the O2 constant is <=1/3; sum>2 precludes two such constants. All four fast scans independently reran with exact origin-menu equality and full count assertions, and the two E3/O2/O4 orientations independently match the earlier full scans. The O3/O3/E3 direct mode (without the third-coordinate bounds) independently matches final row counts. No first-row grouped survivor has a second row.

### E5/O2/O2 complement congruence census

Here the larger O2 exceeds41/81 (sum of odd constants >82/81). Its high three-token list is 2/3+3^-h or5/9 since one third with one further token beyond a ninth reaches at most13/27. The other O2 is above19/81, so its three-token list has a third or two ninths as above. Both are odd nonpure and hence canonical mass3. The remaining even factor's canonical mass is m_E in {2,4,6,8,10}, with safe caps respectively 2/3,8/9,26/27,80/81,566/729 (the mass10 cap from §22: raw10 carry-free two primitive ancestors plus triple two-token product, or root over two strict size-two factors; see the exact preceding mass-conditioned menu of §56). Complete depth range9–48; for outer complement b of mass m=1,3,5,7 the identity requires9 m_E>=2d+1−m. For each d,m take the union of all feasible cap-box product intervals via §116's additive deficit minimum and the elementary product cap. Generate every reduced complement in that containing interval by exact descending canonical digits.

At each d, precompute high O2/other O2 pairs with coprime numerators u,v, sorted normalized values, and all distinct subset depths. The remaining even depth l=d−h−k is fixed. The grouped constant inequalities and strict sum give exact inclusive integer bounds on its numerator w, hence on a=u v w. For each enumerated a test high numerator divisibility, then the preindexed pair range and exact second divisor. Determine the even mass and its actual refined cap; require coprimality and product identity. Arithmetic in the complement and divisor phase uses unsigned128 exactly: d<=48 implies 3^d has <77 bits; pair numerator/product depth sums never exceed d, and the small cap rational products and cross multipliers stay below2^128. No probable-prime or factorization assumption. The first/second rows are independently exact GMP integers. The one-group proof uses the known safe odd/even cap menus, not a statistical association between numerator mass and properties.

Seven completed disjoint depth slices9–20,21–30,31–36,37–40,41–44,45–46,47–48:
```
complements                           3190739
first high divisor visits              1349695
conditioned pair interval visits      21785614
exact second divides                    86362
coprime strict residuals                 67677
actual cap/mass passes                    126
positive nonunit first rows                 7
grouped atom row passes                     0
second rows                                 0
```
Both selected lists (990 full odd words,44 high words) are generated directly; the 126 rows match a separate JavaScript exact modular first-row replay. All seven ranges recomputed with the integrated C++/GMP row checks and expected-count assertions. A separate dense exact low-depth enumeration through d13 gives exactly the same46 cap-compatible candidate records (not only the same rejection count). Thus even the seven positive first rows cannot meet the necessary group atom constraints. This is a complete finite scalar exclusion within the relaxed grammar.

**Consequence.** Together with §118, all L7 active triple modes at z<=16 and r=7 are closed. With §117 and §116 the remaining (16,6) arity-three modes have only L2–6; their even-one/two lower-length restrictions from §118 continue to apply. The binary branch is separate. Global D>=22 unchanged. No fixed dyadic target or unrestricted intrinsic complexity assertion.


## 120. Complete sixteen-zero active triple L6 exclusion by pair carry compression and high-origin divisibility (1 January 2027 UTC)

**Bounds synthesis and existing-idea audit at `9e8dccc06c7437beb03390e73f10b757f35515b2`; pre-proof HEAD `573b276238336c993856f3e12077fceb0a4f177b`.** Checked THEORY.md, both indexes, §§23–24,36,46,53–60,108,116–119 here, state §§32–36,55–56 and prior saturated forest §64 and canonical extraction §§17.141,147,159. The refined canonical mass/value tables of §36 and exact modular rows of §§46,116,119 are prior. The strict extension combines high-value origin classification with an exact submultiplicative **paired** digit-mass bound, reducing the maximum necessary depths and completing every L6 triple at z<=16. Replays: [O2/O2/O6](../code/rank22-z16-triple-L6-O2O2O6-replay.cpp) blob `c6bfc9f851dff19d336c130d632251de068b855e`; [O2/O3/O5 and O3/O3/O4](../code/rank22-z16-triple-L6-O3-pairs-replay.cpp) blob `bd7d0ff242da78c14a01fa9b2851d960f8e6e7c1`; [O2/O4/O4](../code/rank22-z16-triple-L6-O2O4O4-replay.cpp) blob `90e4d12867095a0bbdf85e87fc24b3f056a90bba`. Each was compiled with g++ -O3 -std=c++17 and GMP, run to completion, then independently rerun with full expected-count assertions and byte-equal retained records. No fixed numerical target or factoring assumptions.

### Complete allocations and pair-mass clipping

At L6 there are <=10 child zeros, all three children odd and nonpure by §116. The maximal dominated allocation list is (2,2,6),(2,3,5),(2,4,4),(3,3,4). Write h_i>=2 for distinct reduced depths, d=sum h_i>=9, constants alpha_i=u_i/3^h_i with u_i>3 pairwise coprime. All subset depth sums distinct and sum alpha_i>2 by §116. Set a=prod u_i and b=3^d−a. The outer complement has even canonical digit mass 2,4 or6 and nonzero units digit. Thus 2d+1−s3(b)=s3(a)<=s3(u v)*s3(w). This paired mass is exact to compute; it can be smaller than s3(u)*s3(v) from a carry even before multiplying w.

For O2/O2/O6, the first two masses are3 and caps7/9, with the smaller of the two constants <=19/27 (both cannot equal7/9 by coprimality). O6 has cap2173/2187 through mass11,21/27 at13,2/3 at15,4125/6561 at17/19; masses>=21 have cap<=4/9, impossible by strict sum. The O2 constants exceed2/9 and the larger exceeds1/2. Their exact conservative three-token words are 1/3+3^-i+3^-h and 2/9+3^-h; the high word needs two thirds or is5/9. For residual mass>=15, both O2 constants strictly exceed5/9, hence both are 2/3+3^-h. Their numerators (2*3^p+1)(2*3^q+1) have digit mass<=7 (expand the leading coefficient4=3+1), rather than9. Thus d<=69: for mass<=13 use floor((9*13+5)/2)=61, and >=15 use floor((7*19+5)/2)=69.

For O2/O3/O5 the residual mass<=11, since at>=13 its cap<=4/9. It has cap79/81 through7,183/243 at9 and2/3 at11. Both selected alpha_i>2/9, at least one >1/2, and the smaller <=19/27 by the same coprimality (odd-three has the same next cap, saturated §68). For O3/O3/O4 the residual mass<=7 since mass9 cap323/729<4/9; cap25/27 through5,2/3 at7. The selected O3 constants exceed8/27, at least one >1/2, and the smaller <=19/27. The O3 conservative menu used for both includes the canonical mass-three O2 list and all mass-five raw origins
```
3^-j+3^-r(1/3+3^-u)(1/3+3^-v),
j>=1,r>=0,1<=u<=v.
```
Polarity, reduced depth, exact mass5 and cap7/9 are checked. Lower >2/9 allows j1 with any r, or j>=2,r0, or j2,r1 (all other j>=2,r>=1 have cap<=5/27 or13/81). No carry at mass5 so raw depth equals reduced depth. For mass<=3 the canonical list covers all possible carries. Independent raw enumeration through depths2..6 matches every menu entry.

If the residual cap is2/3 (O5 mass11 or O4 mass7), both selected exceed5/9. For an O3 mass-five root in this band j1,r0 and one child=2/3, so its numerator is 5*3^p+2; for mass-three it is 2*3^p+1. For O2 times O3, digit mass of the product is at most9 (expand 10*3^(p+q)+4*3^p+5*3^q+2, digit masses2+2+3+2). For two O3 the maximum is at most11 (expand 25*3^(p+q)+10*3^p+10*3^q+4, masses5+2+2+2). The O2/O3/O5 high residual mass11 therefore gives d<=52; lower residual masses give d<=70 via 3*5*9. The O3/O3/O4 mass7 gives d<=41, and lower mass gives d<=65 via 5*5*5. All these bounds are symbolic consequences of the canonical raw origin and digit carries, not observed cutoffs.

### High O4 classification for the final allocation

For O2/O4/O4 select the larger of the O4 constants (call it beta), and leave the smaller as exact residual gamma. Since O2<=7/9 and beta>=gamma, beta>11/18. The selected canonical mass is3,5 or7; mass9 cap323/729 is too low. O2>4/27, so its three-token word has first token depth1 or2; all remaining depths are enumerated. For beta mass3 the high word is exactly 2/3+3^-h. For beta mass5, either it equals17/27 (one third, two ninths and two twenty-sevenths), or it has two thirds and three further tokens of depths>=2 in nondecreasing order, with the deepest at h. To see the one-third case, no third gives value<=25/81; one third with fewer than two ninths, or two ninths but not both remaining tokens at depth3, gives at most49/81<11/18.

For selected canonical mass7, §36 cap2/3 implies O2>2/3. Such a mass7 origin at four active zeros is raw7 with no carries or raw9 with one carry (§23). Raw9 is a primitive plus scaled product of three two-token children. To exceed11/18, the primitive must be1/3, the scale1, and each child2/3 (one smaller has cap4/9 and product<=16/81). But the resulting17/27 has canonical mass5. For raw7 the product is one three-token strict subunit child and one two-token strict child. If primitive<=1/27 or scale<=1/3 the cap is too small; with primitive1/9 and scale1 the product must exceed1/2, forcing both maxima7/9 and2/3 (next values19/27 and4/9), again17/27 of mass5. Hence only primitive1/3 and scale1; the product must exceed5/18, forcing the three-token child to have a third (without it its cap<=7/27) and the two-token child to have a third (without it cap2/9). Thus the complete selected mass7 family is
```
1/3+(1/3+3^-u+3^-v)(1/3+3^-w), 1<=u<=v, w>=1,
```
filtered by exact reduced mass7 and beta in (11/18,2/3]. Independent canonical enumeration for mass3/5 and exhaustive raw7/raw9 enumeration with depths h,h+1 for mass7 through h6 matches both selected menus.

If gamma has mass9, then beta>7/9 and O2>5/9 by sum>2 and gamma<=323/729. Beta must have mass5 with two thirds, and O2 is the high two-thirds mass3 word. In their product the leading coefficient4 has digit mass2 instead of4, so paired mass<=13 instead of15. Hence d<=61 in the selected mass3/5 branch (residual <=7 gives d<=55, mass9 gives floor((13*9+5)/2)=61). If selected mass7 then residual mass9 is excluded by cap sum (7/9+2/3+323/729<2), so d<=76 via 3*7*7. These two branches cover the sorted O4 allocation.

### Exact indexed census

All replays use the sharp cap-box product interval of §116. For fixed selected pair u,v at assigned depths h,k, the residual numerator w at l=d−h−k is constrained by strict alpha+beta+gamma>2 and all grouped constant inequalities alpha+beta gamma>=1, beta+alpha gamma>=1, gamma+alpha beta>=1. Use exact inclusive integer interval endpoints (strict sum uses floor+1), and the maximum eligible residual cap after the paired digit-mass clipping. For O4/O4 additionally require residual value no greater than the selected O4. For every generated complement b of permitted parity/mass, only actual divisibility by u and then v produces a residual. Require coprimality, actual residual digit mass and refined cap, and exact first coefficient row, grouped atom inequalities and second coefficient row as in §119. The exact second row is mandatory because the positive atom cross produces 2s. No survivor is dropped by a primality result, arbitrary depth cap or numerical tolerance.

The replays use unsigned128 only for integer quantities with bounds <2^128: maximum d76 gives 3^76<2^121 and multiplication by the small outer digits or cap factors is decomposed into quotient and remainder first. Pair powers and cross-depth products are bounded by a small multiple of 3^d; rational row inversions and cross terms use GMP. Checked counts (complements, first divisor visits, conditioned interval visits, second divisor visits, strict coprime residual, actual mass/cap, first row, grouped atom row, second row):
```
O2/O2/O6         1000726 238903   2594920 9005 7178 141 13 3 0
O2/O3/O5         1047571 162239   3346937 3507 2797  88  6 2 0
O3/O3/O4          805782  56400    126224  338  266  17  2 1 0
O2/O4/O4 m3/5    1368160 725424 146912761 2950 2348  67  8 3 0
O2/O4/O4 m7      1344949   8235     14423   37   31   4  0 0 0
```
For O2/O3/O5 both possible high orientations are included; an overlapping mass-three state may therefore have two visits. Dense independent exact low-depth complement/quotient enumeration through d13 matched the retained complete records (35,52,13,40,4 respectively), not just aggregate counts. Both nontrivial high origin lists also independently reconstructed through depth6. No grouped first-row survivor has a second row; all allocations close.

**Consequence.** All active L6–10 triple modes of the sole (16,6) equality allocation are now excluded (with §§117–119). Remaining arity-three outer lengths are L2–5; the binary branch is separate. The general D>=22 actual normalized collision-rank lower bound stands, not a proof of unrestricted intrinsic integer complexity or a fixed-exponent claim. The paired carry compression is separately reusable whenever high structural words force a leading positional carry before a remaining factor is multiplied.


## 121. Top-atom parity exclusion of every low-even child and complete even-mass-two closure at L3 and L5 (1 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at `bd5ac35c754521a45322a57e600a1d91bd5e170d`; pre-proof HEAD `2b69b9acd2baebddd7bba32c8bc5db04580cbed3`.** Checked THEORY.md, both indexes, §§23,36,46,116–120 here, saturated forest §64–65, canonical asymptotic §§17.140–148,159,165, state §§28–30,55–57, fixed-defect rank shells, sparse digit chambers and ranked residue windows. Section118 previously proved atom price <=2/3 for one total zero or two positive vertices with two zeros, and <=7/9 for a three-positive factor with two zeros. It did not impose the complementary antichain's top-atom contribution or parity of the exact first-row grid. Strict extension: lower the latter atom bound to2/3 in the remaining 2+2+3 skeletons and use the parity of the first row to remove **every** even factor of total zero cost<=2 at every remaining outer length. Independently remove all even canonical-mass-two states at L3 by an exact order/2-adic obstruction, and at L5 by a complete small-depth complement census (including even total>=3). [Exact L5 replay](../code/rank22-z16-triple-L5-E3mass2-replay.cpp), blob `a3cdbed8cc16b135313ff092547c8338b329729c`. No numerical target.

### Strict top-atom price for the formerly exceptional small rooted factor

In the sole (z,d_+)=(16,6) triple equality allocation, the three remaining skeleton tuples of saturated §64 have sizes2+2+3, and at least one two-positive side is an antichain. Section116 proves a common single atom s and that all individual first atom coefficients x_i lie strictly below one. Use the even factor considered in §118 with at most two total zero vertices. The only case not already covered by x<=2/3 there is r_i=3, two total zeros, one active root and one hidden zero (two active nested zeros would give odd raw constant count). The small factor is a single rooted component as in §118.

If there is just one positive root, or if two positive roots exist but only one has weight s, the atom has at most two raw reciprocal contributions and x<1 implies x<=2/3. Three roots are impossible with a hidden zero below one of them, since a hidden zero requires a positive descendant. The remaining arrangement has two roots of weight s; call them U,V, with U containing the third positive vertex and hidden zero, and V an independent positive leaf. Write a,b for the original reciprocal primitives of U,V and C for the constant of the hidden child subtree below U. Exact ideal expansion gives
```
x = a + b C,
[degree−s] of this factor >= b .
```
The first equation selects V alone (omit U at cost a) or U alone at cost b C. The second selects all positive vertices except V, a valid term of cost b. C<=1 by the coefficient cap for every subtree (state §30). Because x<1, a<1, hence a<=1/3. The OTHER two-positive antichain factor has a positive coefficient at its own degree−s: an antichain root of weight s may be omitted while all other vertices are selected. All leading coefficients are one, so at total degree−s these two contributions add; consequently b=1 would force a coefficient greater than one. Thus b<1 and b<=1/3 by the original reciprocal primitive menu. Hence x<=a+b<=2/3. This sharpens the exceptional price, using actual root origins and an independently necessary top row rather than assuming the earlier scalar cap implies an atom bound.

This proof works equally at any arity if the small rooted even factor has the indicated size/zero count and a distinct factor has a positive degree−s coefficient. Outside that shape hypothesis the older 7/9 bound remains.

### Exact odd grid constraint

For exactly one even reduced numerator u_E, write the normalized depth h_E=h>=2, a=prod u_i and atom coordinates x_i=y_i/3^(h_i−1). The exact first row
```
sum_i (a/u_i)y_i = 3^(d−1)
```
has odd right-hand side, all odd-factor terms even, and coefficient a/u_E odd. Therefore **y_E is odd**. Suppose x_E<=2/3 and its canonical constant mass is two. The group lower bound from §116 gives x_E>1−alpha_E because the complementary product is strictly below one. If the two canonical reciprocal tokens have no first-third, then alpha_E<=2/9 and x_E>7/9, impossible. Otherwise alpha_E=1/3+3^-h (depth h>=2), and
```
2*3^(h−2)−1/3 < y_E <= 2*3^(h−2).
```
The sole integral possibility is the even upper endpoint, contradiction. Both the atom price and grid parity are essential; neither a canonical mass-two value cap alone nor the continuous grouped simplex gives this exclusion.

By the active-zero grammar, an even factor with total zeros<=2 has canonical mass2 (its even raw constant count is2). Combined with the strengthened price above, this removes **all** E1/E2 actual even-total modes at every L in the remaining triple branch (including the previously open L3 and L5 cases of §118). It is not an unrestricted statement about even numerator factors of larger positive rank or higher hidden-zero count.

**Exact control.** Reuse the original §118 replay (blob `a02be831b6d7dd0e9df0acb16c6cd8b104b25691`) through all34,704 rooted origins. In the exceptional r=3,z=2 class discard any origin whose collected coefficient at its own degree−s equals one (it cannot coexist with the opposing antichain). Exactly472 of the earlier accepted origins are discarded; all4,036 remaining origins satisfy x<=2/3, with attained maximum2/3 in both classes. For each existing even constant row also check the necessary strict atom lower x>1−alpha and odd scaled numerator (parity unaffected by multiplying by a power of three): zero rows meet both. This is an independent exact finite check of the strengthened local bound, not the proof of the general-depth exclusion.

### Complete even-mass-two obstruction at L3, arbitrary child zero allocation

Suppose even canonical mass2 at L3 (not necessarily low total zeros). Since u_E>3 and h>=2, alpha_E<=4/9; thus c=prod alpha_i<4/9. A reduced positive complement b/3^d=1−c with canonical mass<=3 and odd parity must have exactly two first-thirds: with at most one it is <=5/9, whereas three first-thirds are not a positive strict complement. Hence
```
c=1/3−3^-d,  a=3^(d−1)−1, d>=9.
```
As alpha_E>c>2/9, its two-token canonical word must contain a first-third, with u_E=3^(h−1)+1. Set N=d−1. Because u_E divides 3^N−1 and 3^(h−1)≡−1 modulo u_E>2, the multiplicative order of3 modulo u_E is even, so N is even. Then 3^N−1 is divisible by8. But u_E is congruent2 or4 mod8, while every complementary numerator is odd. Their exact product cannot be divisible by8. Contradiction. This uses the parity-conditioned unique even numerator and the exact scalar product, not the total zero count. Thus L3 needs canonical even mass>=4.

### Complete even-mass-two obstruction at L5

For any even factor of total>=3 the remaining two odd budgets are dominated by O2/O6, O3/O5 or O4/O4 (total child budget11). For even canonical mass2 use cap4/9 (h>=2 and u_E>3). The strict sum >2 gives alpha_E>2/9 in the first two groups; in O4/O4 it gives alpha_E>4/27, and a two-token word without a third is either2/9 with forbidden numerator2 or <=4/27. So in every group the even numerator is u_E=3^(h−1)+1, h>=2.

- O2/O6: O2>5/9 by the sum and O6 cap2173/2187, so the O2 word is2/3+3^-k. O6>7/9, hence its canonical mass<=11 by §36 (mass13 cap7/9 and higher caps smaller). The raw mass product bound gives d<=35.
- O3/O5: O3>47/81, so the high O3 menu is the same two-thirds family plus the sole raw-five value17/27 (the general >5/9 family is5/9+2*3^-k, and k>=4 fails the strict threshold). O5>7/9, so canonical mass<=7 by §36. Thus d<=37.
- O4/O4: select the larger O4; since their sum>14/9, it exceeds7/9. It has canonical mass5 with two first-thirds and at least one ninth (one third yields at most17/27, two thirds without a ninth at most61/81; mass3 and mass7 caps also fail). All such words have form 2/3+1/9+3^-i+3^-k, 2<=i<=k, with actual reduced mass/cap verified conservatively. The other O4>17/27, so its mass<=7 (mass9 cap323/729). Again d<=37. The other value is bounded by the selected larger one.

All depth bounds use s3(a)+s3(b)=2d+1 with s3(b)<=5 and the indicated exact canonical mass ceilings. Use the exact conditioned group intervals, cap-box complement generation and positive coefficient rows of §120, with selected even numerator first and the specified high odd word second. The residual odd numerator and depth are determined by exact division; check coprimality, canonical mass/value cap and paired mass capacity. Every complement uses mass1,3 or5 and nonzero units. Exact completed counts in existing replay order:
```
group          complements  first divisor  conditioned pair  second divisor  strict coprime  final cap
E2/O2/O6          7028           6448           860               21             14              0
E2/O3/O5          8293           1644           169                5              4              0
E2/O4/O4          3182           2219          1747                4              3              0
```
All three full modes reran with exact count assertions and identical retained records; independent direct dense low-depth enumeration through d13 agrees (no cap-compatible records). There is no final scalar pass, so first/second rows need not be reached. The E2 label denotes **canonical mass two**, irrespective of actual even total cost. These are all maximal odd budgets when even total>=3; even total<=2 already excluded by root parity.

**Consequence.** Every active L3 and L5 triple now has even child canonical mass>=4 and actual total zero cost>=3. All L6–10 closed by §§117–120, pure and multi-atom modes removed at §116; L2 and L4 active triples and the binary branch are unchanged. Global D>=22 unchanged. The top-row/first-parity and L3 2-adic statements are symbolic independent-depth exclusions; no arbitrary intrinsic complexity bound or numerical target is claimed.


## 122. Top-unit and parity-refined capacity close the rooted-fork triple and force injective factors (1 January 2027 UTC)

**Bounds synthesis / existing-idea audit at `a5385bacb65547b0fe2fa0f888bdaf2f03ad69b8`; pre-proof HEAD `f44cc67022eb5c6b6ed01178e23f114823b84ec3`.** Checked THEORY.md, both indexes, saturated forest §§53,64–65, reciprocal frontier §§108,116–121, canonical asymptotic §17.168 (Universal44) and state §§28–29,55–61. The earlier unit-concentration and label-count bound is saturated §§53,64; state §61 gives exact formal parity-profile generation and minimal zero count. Strict extension combines first/top unit exclusion with a parity-refined tuple-capacity bound and exact shape replay. This eliminates one of the last three triple skeleton tuples outright and forces every remaining factor to project its raw ideals injectively, a new constraint for the remaining scalar/geometry work. [Exact enumeration replay](../code/parity-support-capacity-shape-replay.cjs), blob `cbdb56208c1fbd08309748a4b2c55a628a316d3a`. No numerical target.

### Uniform top and first unit exclusion in the triple shapes

In the remaining common-single-atom arity-three model r=7, all individual first coefficients are strictly subunit by §116. A two-positive chain has at most three collected positions and at most one unit coefficient (the endpoint). A two-positive antichain has at most four positions; if its two weights are equal, it too has at most one unit coefficient by the first-row restriction. Otherwise its smaller singleton weight is s and the other singleton is at degree−s. If another factor is an antichain (of any size), its degree−s coefficient is positive, obtained by omitting one least-weight root in its full ideal. Hence the considered two-positive antichain's other singleton coefficient must also be strictly below one: if it were unit, the product coefficient at total degree−s would be >1, by transporting it and the opposing positive contribution along the other factors' monic tops. Thus with another antichain present a two-positive factor has **exactly one unit position**, independently of its positive scalar origins.

All three residual tuples in saturated §64 have this property for both two-positive sides:
```
()() + ()() + (())()        (raw ideal counts 4,4,6)
()() + ()() + (()())        (4,4,5)
(()) + ()() + ()()()        (3,4,8)
```
Parentheses denote unlabelled positive rooted forests. In the last tuple the three-antichain supplies the opposing top contribution for the two-antichain. The third factor always has at most m_3−2 unit positions (strict constant and first atom).

Already from the old unit bound, the rooted-fork third tuple of raw counts (4,4,5) has M<=80 and unit tuple count P<=3; hence |supp H|<=floor((80+3+1)/2)=42. Universal44 replaces it at the supplied reciprocal budget, with no further scalar census. This excludes the **entire rooted-fork third shape** at every remaining L.

In the chain-and-singleton third tuple (4,4,6), if a two-antichain has m<=3 or the third factor has m<=5 then M<=80 and the same necessary unit bound gives at most42 (or at most38 with a small two-antichain). Thus all three factors must attain their raw counts (4,4,6).

In the chain / antichain / three-antichain tuple (3,4,8), any loss of the two-antichain's positions or third count<=6 yields M<=72 and the support bound <=39. If the third factor has m=7, exactly one collision of its eight formal ideals would occur. Its minimum singleton weight s must be unique: a repeated minimum would give at least two distinct collision fibers at s and degree−s by complementary subsets of the antichain, which are distinct since total degree>=3s. When the minimum is unique both its singleton and complementary ideal are singleton fibers (any collision at the latter would give one at s by complementation). Neither coefficient is unit: the singleton by the strict first rule, and the complement by the opposing two-antichain top contribution. The same two exclusions hold at m=8. By saturated §53 every formal unit ideal has some common positive root. Among the two excluded complementary ideals, exactly one contains that root. It removes one of the four possible containing-root singleton unit labels. Thus p_3<=3+(8−m), giving p_3<=4 at m7. Then M<=84,P<=4 and |supp H|<=floor((84+4+1)/2)=44. It too is replaceable. At m8, p_3<=3.

Consequently **the only residual triple geometries have fully injective projection inside every factor**, with exactly the (4,4,6) and (3,4,8) raw-count tuples. This does not assert injectivity between factors' product sums; those collisions are central to the almost-unit condition. The remaining scalar tuples now require the exact formal hierarchy of each factor with no inversion of internal collision fibers. In the first shape p_3<=4, in the second p_3<=3.

### General parity-refined tuple capacity

For any such monic positive almost-unit product over rational odd-radix reciprocal coefficients, let m_i be collected occupied count, u_i the number of collected unit coefficients, o_i the number of collected coefficients reducing to one modulo2, and epsilon_i the constant parity. Set M=prod m_i, P=prod u_i, O=prod o_i and epsilon=prod epsilon_i. Each of the P unit tuples is an isolated positive unit position, consuming one odd tuple. Every other tuple has coefficient strictly below one; the unique constant consumes one tuple of parity epsilon. So the remaining odd / even tuple capacities are
```
O0=O−P−epsilon,     E0=M−O−(1−epsilon).
```
Every nonunit positive occupied bin has sum one, hence requires at least two tuples and an odd number of odd tuples, at least one. If such a bin has no even tuple it consequently needs >=3 odd tuples. At most E0 bins can have any even tuple. Therefore their number t obeys
```
t<=min(O0, floor((O0+E0)/2), floor((O0+2 E0)/3)).
|supp H| <= 1+P+t,  with |supp H|−1+epsilon ≡ O mod2.
```
For the third inequality use O0>=t+2 max(0,t−E0); it also follows when t<=E0. This is sharper than the old isolated-unit count when one parity is scarce. It is independent of the arithmetic valuation of the odd tuple (only its nonzero parity and coefficient cap); do not infer existence from attaining the relaxation.

For a fixed positive skeleton with M_i raw ideals and a formal parity profile with N_i odd ideals, the collected odd count lies between max(epsilon_i,N_i−2(M_i−m_i)) and min(N_i,m_i−(1−epsilon_i)), with o_i congruent N_i modulo2 (every merge can reduce odd count by at most two). Let U_odd,i be the maximum, over roots, of the number of odd formal ideals containing that root. By root concentration, a singleton collected unit needs an odd ideal containing the distinguished root, and at most M_i−m_i nonsingleton fibers can supply other units. Thus
```
u_i <= min(m_i−1,o_i−epsilon_i,U_odd,i+M_i−m_i).
```
The preceding first/top exclusions further tighten u_i as specified. With an even child, the first row (§121) requires odd first coefficient in that child, so it needs at least one odd positive singleton root in its formal parity profile; with all odd constants at least one child needs such a root by the first-row parity. These are conservative necessary atom masks, allowing extra positions when weights are unknown.

Enumerate formal parity profiles by §61's sibling-partition/product/toggle recurrence, retaining minimum supplied zero budget for each profile and using the count restrictions above. For actual nonpure triple child require at least two zeros for odd numerator, at least three for even by §121; minimum parity-profile budget and these lower bounds can only underestimate feasible cost, so the enumeration safely relaxes total budget 16−L. The number of allowed count states remains finite even over arbitrary depths; increasing upper unit count cannot decrease the support bound with fixed parity counts. This is a cheap structural screen rather than a scalar geometry solve.

### Verified exact count reduction

The replay independently generates all parity tables on each fixed positive skeleton up to five vertices (across sizes2,3,4,5 there are12,104,1296,21408 distinct tables respectively, counted per skeleton). For the three residual triple tuples, enumerate the collected (m,o,u) state intervals, respecting the child-budget and necessary first-atom masks. Before the new parity capacity the column 'old above44' uses the saturated §64 unit/position bound on the same admissible states. After the strengthened unit caps and parity bin inequality:
```
L     topology (raw counts)   all relaxed states   first-mask rejects   old above44   additional excluded   new max
2,4        4,4,6                  1372                    44                130               118              48
2,4        4,4,5                   980                    40                 51                51              41
2,4        3,4,8                   756                    44                175               164              48
3,5        4,4,6                  4116                  1323                270               250              49
3,5        4,4,5                  2940                  1050                 99                99              41
3,5        3,4,8                  2268                   902                337               323              49
```
All states with new bound >44 have every m_i=M_i, as independently asserted in the source. This is not a proof that remaining state maxima are realizable. The analytic 42/44 reinforcements above establish the topology and injectivity exclusions without reliance on the parity enumeration; the latter gives reusable narrower count profiles and exact bounds48/49.

**Consequence.** Only two injective-factor triple shapes remain in outer L2–5 of the sole rank22 equality allocation; all L6–10 and even mass-two L3/L5 already excluded. The global normalized collision-rank theorem remains D>=22. Binary geometries and actual scalar closure are separate. No unrestricted intrinsic integer complexity claim.


## 123. Complete sixteen-zero triple exclusion by common-atom block endpoint capacity (1 January 2027 UTC)

**Literature / cross-lane synthesis and existing-idea audit at `ddc49d7ad2ddab6d2e804d56bd3ff85b7b217cc6`; pre-proof HEAD `2bfadf37d861f9e7aac87bc7a51a398a6975d3ea`.** Checked THEORY.md, both indexes, §§64,108,116–122 here, saturated forest §§53,64–65, canonical asymptotic §§11,17.159,165,168 (Universal44), and state §§28–30,55–61. The raw tensor-label count and unit-position bounds (§§53,64,122), common atom/strict first coefficient (§116), and exact injective remaining triples (§122) are prior. Primary-literature context: [Hasanbegović, Structural Results on the Unfair 0–1 Polynomial Conjecture](https://arxiv.org/html/2611.14596v1), §4, studies separated coefficient blocks of unit outputs; that argument does not bound the number of *overlapping* collected common-atom blocks in a fractional-constant product. Our use of formal ideal grouping is the already-established forest grammar; new here is the designated deficient endpoint capacity **after** combining the repeated atom choices within blocks. This closes every remaining dimension-one triple at (z,d_+)=(16,6), without further scalar numerator enumeration. [Exact finite overlap controls](../code/triple-atom-block-endpoint-capacity-replay.cjs), blob `5e8e755dec8cfb0f4a7baa99ca7e1b315440422e`. No fixed target.

### General positive block endpoint capacity

Suppose H is a positive polynomial sum of finitely many positive blocks Q_j (they may overlap in support), H has strict positive subunit constant and every positive occupied coefficient of H equals one. Count a *visit* for each collected position within each block. Let V=sum_j |supp Q_j|, and designate K distinct visits at positive exponents whose coefficient **within that block** is strictly less than one. If a designated visit falls at exponent x>0, it cannot be the sole block visit there, by positivity and the full unit coefficient. Writing m(x) for number of block visits and k(x) for designated visits at x, whenever k(x)>0 we have m(x)>=2, hence m(x)−1>=m(x)/2>=k(x)/2. Summing over occupied x gives
```
|supp H| <= V−ceil(K/2).                                 (1)
```
The constant is not designated (its coefficient is allowed to be fractional). The count uses the coefficients of already-collected intra-block products, not raw tensor assignments; an intermediate coefficient may be difficult to estimate but a unique block endpoint is an exact product of endpoint coefficients. This lemma applies to declared positive real coefficient interfaces as well as the rational model. It is complementary to the old raw-label counting and parity-bin bounds; grouping repeated atom choices **before** counting prevents paying the same forced overlap twice or counting a unit interior whose value is unknown.

### Application to the last two injective shapes

By §122, the only remaining triples are the fully injective positive-skeleton tuples
```
(two-antichain) + (two-antichain) + (chain of two + isolate)
(chain of two) + (two-antichain) + (three-antichain).
```
Each factor has least positive position equal to the common atom s. Every original factor's first atom coefficient is strictly below one by §116. In every two-antichain side, the two singleton weights are s,t with t>s by injectivity. Both singleton coefficients are subunit by §122 (another antichain gives a positive degree−s term). Thus each such factor has two positive binomial blocks indexed by selection of the other root:
```
A = (alpha+x X^s) + X^t (y+X^s),
0<alpha,x,y<1.
```
Both block lower endpoints are strictly subunit, and the upper endpoint is strictly subunit when the other root is absent, unit only when present. For a three-antichain, fixing the other two root selections also yields a positive two-term block separated by s, whose coefficients are both <=1. Injectivity ensures all these formal coefficients equal their collected values. For a two-positive chain its formal nonzero positions are s and s+v (v>0); the lower chain states (absent, root alone) give a two-term block, while the full chain state gives a shifted monomial. All block endpoint statements are exact because the atom root can be selected or omitted independently when the specified other vertices are fixed, except the indicated chain dependency.

**Case A: two antichains + chain/isolate, with isolated-root weight s.** The chain has three ideal choices (absent, root alone, both); fixing one leaves the isolated s-root independently selectable. Fix also the other-root choice in each two-antichain. There are 2*2*3=12 blocks, each a product of three positive two-term polynomials in X^s, and therefore exactly four distinct positions 0,s,2s,3s relative to its shift. V=48.

Every block's lower endpoint is subunit since it includes a two-antichain lower endpoint. Exactly one block begins at exponent0 (all fixed choices absent); the other11 lower endpoints are designated. Thus K>=11 and (1) gives support<=48−6=42. No assumptions about relative offsets, equalities between block shifts, or internal coefficients are needed.

**Case B: two antichains + chain/isolate, with chain-root weight s.** Fix the other-root choices in the two antichains, and the isolated-root choice in the third factor (8 combinations). For each such combination use two blocks: the lower chain branch (absent or root alone, length4 after multiplying the two anti binomials), and the full chain branch (length3 after multiplication). Thus V=8*(4+3)=56. In the third factor, if the isolated root is absent, the upper endpoint of the lower-chain linear block is its first atom coefficient, strictly subunit; if the isolate is present we only use the cap <=1. The upper endpoint of a product block can be unit only if the two antichain upper endpoints are both unit (both other roots selected).

- All16 lower endpoints are subunit because each includes an antichain lower endpoint; exactly one is at exponent0. This supplies15 designated visits.
- Of the8 upper endpoints of the lower chain branch, at most one can be unit: both other roots must be selected and the isolate must be present, by the strict first-atom coefficient when absent. This supplies at least7 more.
- Of the8 upper endpoints of the full chain branch, at most two can be unit: both antichain other roots selected, isolate arbitrary. At least6 more are designated.

Upper and lower endpoints are distinct visits within each block (each block has at least three positions). They can coincide across blocks, which is handled by (1). Thus K>=28 and support<=56−14=42.

**Case C: chain + two-antichain + three-antichain.** The chain root has weight s; each antichain has a unique root of weight s because of the injective factor projection. Fix the remaining one root of the two-antichain and the remaining two roots of the three-antichain (8 choices). Again divide the chain into the lower two-state branch and full-state branch. V=56 from 8 length-four and8 length-three blocks. All lower endpoints include a strictly subunit lower endpoint of the two-antichain, giving15 positive designated visits. Every lower-branch upper endpoint contains the chain's strict first coefficient, giving8 more. For the full-chain upper endpoints, at least four have the other root of the two-antichain absent; its upper endpoint is then the strict first-atom coefficient. Hence at least4 more, regardless of the three-antichain's upper coefficients. Total K>=27, so support<=56−14=42.

This exhausts the two remaining tuples and all possible choices of the common atom root (the two roots in the chain/isolate cannot both have weight s by injectivity). In each case the 42 bound is below Universal44. The same replacement argument as saturated §64 and §122 removes the exposed unit component at its supplied reciprocal-node budget. In particular **all dimension-one arity-three cases with (16,6) are excluded**. The previous higher-dimensional exclusions and binomial replacement remain in force. No scalar type, outer length L2–5, denominator range or parity allocation is left in the triple branch. We did not need to assume any scalar menus exhausted beyond what led to the injective shape reduction.

### Finite exact block controls and scope

The replay directly enumerates four positive integer residual weights through12 for the three indicated structural cases, retaining injectivity of each raw factor. It enumerates all collected positions of the 12 or16 blocks, designates exactly the guaranteed endpoints above, and rejects any designated positive bin occurring in only one block. Counts (case, injective fixtures, pass overlap necessity, largest support among passes):
```
A    14641    2009    37
B    13310    2258    33
C    11880    2042    33
```
All measured block visits equal 48/56 and designated counts11/28/27 respectively, with exact multiplicity-capacity assertions. The smaller observed maxima are not asserted at arbitrary weights. Passing the endpoint test does not imply coefficients can be chosen. The symbolic 42 bound, not this sampling, proves the closure.

**Global consequence.** At the sole (16,6) equality allocation for D=22, **ONLY the binary 2+5 and 3+4 geometries remain**. All other positive-rank allocations, higher dimensions and every triple have now closed. This does not yet raise the global normalized collision-rank bound D>=22, and is not an unrestricted intrinsic integer complexity theorem. The common-atom block capacity is separately reusable for any supplied positive almost-unit product with formal atom-root choices and known strict endpoint coefficients, without importing a literal-one cost conclusion unless the canonical replacement hypotheses hold.


## 124. Local predecessor relation generators sharpen primitive geometry bounds (1 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit at `489c6ef0ea3ac40838298f88db3824f136584231`.** Checked THEORY.md, both topical indexes, saturated-forest §§61–65 (especially §62 equation (6)), canonical asymptotic §§17.130,159,165,168, state §§28–30,55–61 and this packet §§97,102,109,122–123. Saturated §62 already gives bounded predecessor forms and a primitive cofactor bound with row height 1+r_B(n_B−1). Strict extension: replace that height with 2(n_B−1) via an equivalent local relation generating system. The parity replay §122 and endpoint grouping §123 are independent necessary tests. [Exact general-input replay](../code/local-predecessor-relation-replay.cjs). No fixed target.

Let A,B be monic positive almost-unit factors with strict positive subunit constants, supported by positive rooted ideal forests with a,b original positive vertices. Put n_B=|supp B|, K=n_B−1. Use the predecessor property of saturated §62: every nonzero B position y has an earlier B position y−x with x a positive A position. Choose a particular A ideal for each step and recurse. This defines one integer form F(y) in a A-coordinates for each distinct B position; F(0)=0, entries in [0,K], and evaluation at A's actual weights equals y. No compatibility with the forest is imposed on these choices.

Write P_v for the B path ideal ending at vertex v, p_v for its position, and p_parent=0 at roots. Map A coordinates identically and B vertex v to T_v=F(p_v)−F(p_parent). Let R be the rational span of actual full-product collision rows (differences of raw ideal indicators at equal occupied positions). As in §62, if dim R=a+b−t then dim T(R)=a−t: every B ideal J is congruent to the embedded A-vector F(y_J) modulo R by the chosen predecessor edges (at each step use any B ideal for the predecessor, and recurse). Subtract adjacent path congruences to obtain the b independent relations e_v−T_v in R; they span ker T.

The following two families generate exactly T(R).

1. For every collected product equality x_I+y_J=x_I'+y_J', use 1_I+F(y_J)−1_I'−F(y_J'). Each coordinate has absolute value <=K+1. Comparing each occupied position with one representative suffices. These rows belong to T(R) by the predecessor congruences and actual collision.
2. For every B ideal J and every maximal v in J use
```
F(y_J) − F(y_(J−v)) − F(p_v) + F(p_parent).
```
Each coordinate has absolute value <=2K. It belongs to T(R) because the four B indicator vectors satisfy J−(J−v)−P_v+P_parent=0, and each ideal is congruent to its chosen predecessor form.

Conversely induct on |J|, removing a maximal vertex. Type 2 gives T(1_J)−F(y_J) in the span of deletion rows, since T(1_J)=T(1_(J−v))+F(p_v)−F(p_parent). Every original collision image is its type 1 row plus two such differences, so the families span T(R). This is an exact rational row-space equality, including internal collisions. All coordinate heights are <=2K, irrespective of b.

At actual dimension t=1 choose a−1 independent local rows. The nonzero cofactor vector spans their perpendicular and is proportional to A's positive weight vector. Its primitive integer version has each coordinate bounded by Hadamard:
```
max primitive A weight <= (2(n_B−1) sqrt(a−1))^(a−1).
```
A's gcd is also the gcd of all weights because every B weight is an integer difference of A forms. For a=1 the primitive coordinate is1. For a=2 the cap is 2(n_B−1); for a=3 it is 8(n_B−1)^2. At the last rank22 binary allocation (16,6), choose A by positive vertex count, not numerical degree:
- 2+5, n_B<=32: primitive A labels <=62 (old <=156). If B is not an antichain, n_B<=24 and the cap is46 (old116).
- 3+4, n_B<=16: cap1800 (old7442). If B is not an antichain, n_B<=12 and cap968 (old4050).

This is a finite geometry cap independent of denominator depths; it includes both single and multiple atoms. It can combine with exact homothety and coefficient-event recurrence. It does not assert coefficient realizability, close either binary branch or raise D>=22. No unrestricted intrinsic complexity claim.

**Matched exact controls.** 35,000 generated small parent-before-child forest fixtures, 3,463 satisfy the necessary predecessor-support rule, 2,129 have projected rank a−1. Direct collision-image rank, local-generator rank and combined rank agree in every accepted fixture (72,846 collected collision and 36,967 deletion rows); all coordinate and cofactor cap assertions pass. These are geometry controls only. The symbolic span proof supplies completeness.



## 125. Exact valuation bound for the first gap and uniform nonrenewal of a terminal binomial prefix (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `100b8d546e97949fd19ebef312d280d36c008d07`.** Read 762 active thread records in 16 pages, including all20 project records (19 ordinary, one Work; zero supportsSendMessage); no new chats or sends. Checked THEORY.md, both topical indexes, this packet §§8,14,67–70,97,104,109,116,123–124, saturated forest §§62–65, canonical asymptotic §§17.2,13,18,29,159,165,168, and state §§55–61. Previous binomial-removal theorem and finite renewal checks (§67 and §68) are prior; §104 concerns a different signed thin-ray carry. Strict extension gives a symbolic arbitrary-depth first-gap bound, and proves nonrenewal for **every** terminal binomial prefix in prime radix p>=3, even where a second positive term has not yet been ruled out. [Exact arithmetic replay](../code/first-gap-nonrenewal-replay.cjs). No fixed target.

Work in the positive almost-unit binary model with monic A,B, strict constants alpha=u/p^h,beta=v/p^k in reduced prime radix p; p does not divide u or v. Assume the canonical uniform nonconstant coefficient grids 1/p^(h−1),1/p^(k−1). Let s be their common least positive position and A_s=w/p^(h−1)>0, B_s=z_1/p^(k−1)>0. The first row reads
```
v w + u z_1 = R = p^(h+k−1).
```
In particular gcd(u,w)=1. Suppose the second positive A position is t>s (or infinity if A is a binomial). By the predecessor theorem every positive B position less than t is an integer multiple of s: choose an A predecessor step, which must be s, and iterate. For j>=2 with js<t and previous B coefficient positive, the mandatory product row gives
```
u z_j = R − p w z_(j−1),  0<=z_j<=p^(k−1).
```
This recurrence is only asserted while the previous coefficient is positive. If a zero is attained, no B position can restart below t, by the same predecessor rule.

### Two exact prefix-price obstructions

Write ell=1+v_p(w) in [1,h]. The first row gives v_p(z_1)=ell−1 because v is a p-unit and R is divisible by a strictly higher power of p. Induct along every positive prefix row: v_p(z_j)=j ell−1. Indeed the preceding term pw z_(j−1) has valuation j ell−1; when this is smaller than h+k−1 it dominates R, while if it is at least h+k−1 the numerator is divisible by that power and a positive z_j cannot fit the grid, whose largest value p^(k−1) is smaller. Thus
```
j ell <= k;
if j ell = k then z_j = p^(k−1) (a unit coefficient).
```
This is a general prefix-length valuation ceiling, valid even for a proper initial segment of A's support.

For a simultaneous numerator test, put E_j=(u+p w)z_j−R. The affine recurrence gives E_j=−p w E_(j−1)/u and E_1=w(p z_1−v). Since gcd(u,p w)=1, integrality entails
```
u^(j−1) divides p z_1−v,   0<|p z_1−v|<p^k .
```
The absolute difference is nonzero because p does not divide v. This is often stronger than grid size when the first normalized constant has a large numerator; it is exact and independent of any floating logarithm.

### Uniform nonrenewal in odd prime radix

A zero row after a positive prefix requires (w/p^(h−1))*(z_(j−1)/p^(k−1))=1, so both coefficients are units. More generally suppose A_s=1 and B reaches a unit at Js<t. Then ell=h, and the valuation equality (or the fact that a unit must have valuation k−1) gives k=Jh. Backward from B_(Js)=1 the recurrence implies
```
beta = sum_(i=0)^J (-alpha)^i,
y=B_s = sum_(i=0)^(J−1) (-alpha)^i.
```
No later B coefficient occurs before t: at (J+1)s the cross is already one, hence any additional B coefficient would exceed one (if this position equals t, the positive A_t already gives a contradiction). For all remaining positions below t use predecessor support. Thus if a genuine later A position t exists, t cannot equal (J+1)s, and there is **no earlier positive-positive contribution at t**. The row there is the original first row. Indeed v=sum_(i=0)^J (-u)^i p^(h(J−i)) is coprime to u and p; and at least one of alpha,beta exceeds 1/p since alpha+beta>=1 and p>=3. The bounded coefficient row is unique by reduction modulo its larger-than-grid numerator. Hence A_t=1, B_t=y.

At t+s the two cross terms A_s B_t and A_t B_s already sum to 2y. If y>1/2 this contradicts the unit cap. For odd J, y=(1+alpha^J)/(1+alpha)>1/2. For even J>=2, y>=1−alpha; if alpha<=1/p<=1/3, again y>1/2.

It remains even J and u>W=p^(h−1). At t+s write the possible A coefficient as a/W with a integer in [0,W]. Even ignoring other positive cross contributions, there are no others: before t, A has only s; B has only the prefix; any extra A position between t and t+s would need a B position strictly between0 and s, impossible. The exact overlap row is
```
v a + u b = R − 2 p W z_1.
```
Since v congruent p^k modulo u and p z_1 congruent p^k modulo u (from the displayed binomial sums), the first row implies a congruent −W modulo u. Thus a>=u−W and its normalized value is >=p alpha−1. A necessary condition is beta(p alpha−1)<=1−2y. But beta=1−alpha y and p>=3, so
```
1−2y−beta(p alpha−1)
 <= 2−3alpha−(1−alpha)(3alpha+2)y
 <= 2−3alpha−(1−alpha)^2(3alpha+2)
 = −alpha(2−4alpha+3alpha^2) < 0.
```
The quadratic is strictly positive everywhere. Contradiction. Thus for prime p>=3, **a monic first position followed by a unit opposing prefix before the next selected-factor position forces A to be a binomial**, with the standard full progression support by saturated §64. No finite numerator/depth enumeration or assumption that a binomial coefficient profile implies a binomial shape was used. Radix two is not included in this nonrenewal assertion.

### Consequence for finite geometry and rank22

In any nonbinomial A split, all rows js<t reached from the first row stay positive: a zero would imply precisely the excluded terminal prefix. Every such j satisfies j ell<=k, u^(j−1)|p z_1−v, and j<=n_B−1. Therefore the second A exponent obeys the exact independent ceilings
```
t/s <= 1+min(floor(k/ell), n_B−1, 1+max{q>=0 : u^q divides p z_1−v})
```
with the last ceiling omitted for u=1. If A_s=1 and h divides k, the stricter t/s<=k/h holds, because the unit at Js=k s/h would force binomial removal if t were strictly later. These statements include off-lattice t. Use either orientation; symmetry provides the other bound. They combine with §124's primitive-ratio caps and exact degree homothety, and uniformly replace earlier individual renewal-gap proofs in §§67–70. They do not close the binary (16,6) allocation or raise D>=22; they concern the normalized reciprocal grid, not unrestricted integer complexity.

**Exact controls.** 101,026 first-row trials across primes2,3,5,7, including1,026 explicit binomial profiles; 7,121 first rows, 11,596 positive prefix states, 4,103 unit landings,3,620 zero landings and3,501 grid failures. All valuation, coprimality, numerator divisibility and zero-landing identities agree. Independently161,376 binomial profiles in primes3,5,7, h<=5,J<=8 checked the exact bounded restart row; none has a solution. The symbolic nonrenewal argument covers all depths and J, not merely the controls.



## 126. Mirror-atom terminal equality and binary block capacities remove five forest tuples (1 January 2027 UTC)

**Swarm / cross-lane synthesis and prior-idea audit at `e972f5620b7c2f87c7a272d78a512b9ac5b8312f`.** Inspected762 active thread records across16 pages, all20 project records (19 ordinary, one Work), zero supported sends. Checked THEORY.md, both topic indexes, saturated forest §§53,61–65, this packet §§116,121–125, canonical asymptotic §§17.2,159,165,168 (Universal44), and state §§28–30,59,61–63. Prior §122's strict atom inequality applies to arity>=3, NOT general binary products; §123's endpoint capacity and state §28's exact frontier inequality are reused. Strict extension establishes a binary mirror-atom equality, uniform strictness for genuine two-root antichains, and new binary shape exclusions including a conditional isolated-atom block. [Exact replay](../code/binary-mirror-atom-capacity-replay.cjs). No fixed target.

### Mirror-atom terminal equality

Let H=AB be positive almost-unit with strict constants alpha,beta, monic factors, common first atom s and degrees e,f. Suppose A has a positive position e−s and NO occupied positions strictly between e−s and e. Then the coefficient at f+e−s is
```
A_(e−s) + B_(f−s) = 1.
```
Indeed only the two indicated top contributions can reach it, since all earlier A positions are too small, and B cannot exceed degree f. If B_(f−s)=0, A_(e−s)=1. But at e the mandatory product includes beta from A's top and B_s times this unit A position. The first row 1=beta A_s+alpha B_s<beta+B_s, contradiction. Thus both displayed coefficients are strictly positive and strictly below one. This requires only A's terminal gap exactly s, not a matching terminal gap in B. It applies to arbitrary positive real scalars. In particular when A is a positive antichain, its least root weight equals s and terminal gap equals s.

### Two-positive antichain and two-positive chain

For two incomparable A vertices, if their weights coincide at s then A support is the full three-term interval {0,s,2s}; B lies on sZ by predecessor completeness and all B gaps are <=2s. Thus union of translates of A gives progression H, directly replaceable by the argument in saturated §64 whenever z>=r. For distinct weights s<t write
```
A=alpha+x X^s+y X^t+X^(s+t),  xy<=alpha
```
by the log-supermodular ideal inequality. The mirror-atom equality gives y+B_(f−s)=1 and y<1. If x=1 then the coefficient at f contains alpha+B_(f−s), giving alpha<=y. Consequently y=alpha and A=(alpha+X^s)(1+X^t). Group the unit binomial with B (its resulting constant is beta<1 and all coefficients <=1 by monic transport). Saturated §64's binomial removal replaces the exposed component. Hence every genuinely improving two-positive antichain branch has **both proper singleton coefficients strict**, exactly one unit position, at arbitrary depths and for either number of common atoms. No arity>=3 assumption is used.

Similarly if A is a two-positive chain and B a positive antichain, B has terminal gap s. Mirror equality with swapped roles forces A_(e−s)>0, which for support {0,s,e} means e=2s. The same three-term interval replacement applies. More generally any two-positive chain with an opponent having B_(f−s)>0 must have e<=2s: if e>2s the product position f+e−s has only A's top contribution, forcing B_(f−s)=1, and H_f>=alpha+A_s>1. In the single-atom case this again forces e=2s. Thus remaining chain/chain-isolate geometry at r=7 cannot have an opponent leaf of weight s (omitting such leaf gives B_(f−s)>0).

### Exact shape capacity consequences

For the first five 2+5 tuples of saturated §64 the selected A has m=4,p=1. With opponent raw ideals M, common-root cap U, collected count n and unit count<=min(n−1,U+M−n), the old bound becomes
```
N_H <= floor((4n+min(n−1,U+M−n)+1)/2).
```
The maximum is attained at n=M (the expression is nondecreasing). In the three indicated shapes M,U give caps42,44,42 respectively:
```
()() + (())(())()       18,12
()() + (()()())()       18,16
()() + (()()()())       17,16
```
Universal44 replaces all three. The anti2+fork3/two-isolates and anti2+chain/three-isolates have tightened caps48 and56. The chain2+anti5 tuple is entirely removed by the mirror interval proof above.

### Removal of the three-antichain / two-chain tuple

In A=three-antichain (M=8), B=two disjoint two-chains (M=9,U=6), if A has m<=6 then the unit bound gives <=floor((6*9+5*6+1)/2)=42 (the maximum over opponent sizes is at9). At m=7 or8 the least s is a unique root: a repeated minimum causes two distinct collisions by complementing subsets. Its singleton and complementary subset are singleton fibers. Their formal coefficients are both strict in a genuine witness. The complement by mirror equality. If the singleton coefficient is1, H_f>=alpha+B_(f−s) yields complement coefficient>=alpha; the log-supermodular lattice inequality for the two complementary ideals gives <=alpha. Equality forces no nonsingleton frontier containing that root and any other root (state §28 cross-ratio identity, every interaction strength>1). Thus A factors as a strict binomial times a monic constant-one complement and is directly removable. This proves strictness without assuming general binary atoms subunit.

By root concentration the two nonunit complementary ideals exclude one of four common-root-containing potential units, so p_A<=3+(8−m). At m7 the upper support bound is floor((7*9+4*6+1)/2)=44. At m8 and n_B<=8 the bound is <=floor((8*8+3*7+1)/2)=43. Only fully injective factors (8,9) remain.

The common s-root of B lies in one chain, uniquely by injectivity. Fix A's two other root choices (four settings) to obtain four s-binomial blocks. Fix B's other chain ideal (three settings) and divide its chosen chain into lower branch (absent or root alone, s-binomial) or full branch (monomial). Products give 12 length-three and12 length-two collected blocks, V=60. Count unit endpoint visits: let a_0,a_1 be unit counts over lower/upper A block endpoints; a_0+a_1<=3. Also a_1<=2, since the upper singleton {s} is strict and the two upper ideals formed by adjoining one other root cannot both be units (their intersection is {s}, and log-supermodularity forces intersections of unit ideals to be unit). Let b_i count unit B positions across the three other-chain states for i=0,1,2 selected-chain vertices. Then b_i<=3,b_0<=2 (constant strict), b_0+b_1+b_2<=6 by root concentration. Exactly
```
U_endpoint = a_0(b_0+b_2)+a_1(b_1+b_2) <=15.
```
If b_1+b_2<=5, both sums <=5 immediately. Otherwise b_1=b_2=3,b_0=0 and U<=3 a_0+6 a_1<=15. Of the48 endpoints at most15 are unit, and exactly one is the exponent-zero visit; K>=32 deficient endpoint visits. Section123's block lemma gives support<=60−16=44. Thus the entire three-antichain/two-chain tuple is removed.

### Additional isolated-atom closure in anti2 + fork3/two isolates

If B's s-root is one of the two isolated vertices, select it as the shared s-root. Fix the remaining fork ideal and other isolate choice (10 possibilities); each B block is a binomial. A has its two s-binomial blocks, with both lower endpoints strict and first upper endpoint strict. There are20 blocks of length3, hence V=60, and the only possible unit endpoint visits are upper endpoints of the shifted A block (upper coefficient1) times B's upper unit positions. Let U be the count of these B formal upper units. All raw coefficients are positive <=1 even with internal collisions.

If the formal singleton {s} of B is subunit, U<=8: all the unit upper ideals have unit intersection by log-supermodularity, which must contain another root beyond the isolate; the maximum containing such a root is8 (fork root) or5 (other isolate). Then K>=40−8−1=31 and support<=44 directly.

Otherwise c_B({s})=1; in particular B_s=1 because an additional contributing label would exceed one. Put b=c_B(F_B minus {s}), the lower endpoint in B's last block. By log-supermodularity b<=beta; if equality holds, no zero frontier joins s with another root (state §28 exact cross-ratio), so B factors as a strict binomial times a monic constant-one complement and the component is replaceable. In the remaining case b<beta. First row gives alpha+x beta=1. In the initial shifted-A block the middle coefficient is y+beta (B first coefficient1), hence y+beta<=1. In the two products with the last B block, the middle coefficients alpha+x b and y+b are therefore both strictly below one; these are positive-exponent visits distinct from the endpoint visits. Now U<=10, so K>=40−10−1+2=31 and again support<=44. All choices of s as an isolated B root are closed even with internal collisions or other min-weight roots. The fork-root atom mode is not proved excluded by this argument.

### Frontier and matched checks

The 16 binary forest tuples from saturated §64 are narrowed to **11**: three 2+5 and eight 3+4, with the stated additional isolated-atom exclusion. All prior triple exclusions remain; global D>=22 remains unchanged. No numerical complexity target or unrestricted intrinsic complexity theorem. Exact replay checks the five updated raw capacity maxima; 245 admissible formal unit-set pairs for anti3/two-chains give maximum endpoint unit count15; 52 closed upper masks of fork/isolate/isolate excluding {s} give max8. An independent small rational grid pair census (727,676 ordered pair visits,76 nearly-unit products) checks the mirror equality whenever its hypothesis holds. Symbolic proofs establish arbitrary-depth completeness, not the finite samples.



## 127. Canonical unit-component stripping closes three further binary forest tuples (1 January 2027 UTC)

**Bounds synthesis / existing-idea and proof-overlap audit at `2543b11fed43b7290815c1c003c0fa29c64269ba`.** Checked THEORY.md, both indexes, this packet §§105,116,122–126, saturated forest §§53,62–65, canonical asymptotic §§17.138,140 (unit-factor stripping),159,165,168 (Universal44), state §§28–30,59–63. Prior §126 removes five binary shapes and isolated s in the anti2/fork3/two-isolate tuple; §123 supplies deficient endpoint capacity. Strict extension uses canonical stripping to enforce interaction with every isolated root, and a Boolean unit-set saturation obstruction; a separate first/top-unit argument removes the two extremally saturated low-count tuples. [Exact replay](../code/binary-unit-saturation-capacity-replay.cjs). No fixed target.

### Complete anti2 + rooted fork3 / two isolates

By §126 the only atom mode in this tuple not yet excluded has common s as the fork root of B (if an isolated root also has s the prior proof applies). A's distinct antichain weights s,t have
```
A=(alpha+x X^s)+X^t(y+X^s), 0<alpha,x,y<1.
```
For each of four choices I of the two B isolates, separate the fork into the lower binomial (root absent or root alone, a block with weights s apart) and three monomials with root and at least one child selected. This is a partition of the raw ideal expansion, retaining formal positive coefficients even if actual exponents collide. With A's two binomials the products give8 length-three blocks and24 length-two blocks, V=72. Lower endpoints are all strict; the only possible unit endpoint visits are upper endpoints involving A's shifted binomial (upper coefficient1) and a B raw unit ideal containing the fork root. Let U count these raw B units. All64 endpoints except the exponent-zero one can be designated when strict, giving K>=63−U.

If the formal root-only coefficient c_B({s}) is strict, U<=8: any collection of unit ideals has unit intersection (log-supermodularity and cap1), hence the intersection of the root-containing unit ideals must contain a further vertex besides the root. Among the16 such ideals forming the Boolean cube of the two fork children and two isolates, exactly8 contain any fixed extra vertex. With U<=8 the endpoint bound gives K>=55 and N_H<=72−28=44.

Otherwise c_B({s})=1 implies B_s=1. By state §28, the maximal zero-frontier clusters among the three positive roots give independent multiplicative components (unclustered roots are singleton components); every raw coefficient is the product of the corresponding component coefficients. If an isolate does not share a nonsingleton frontier with the fork root, its component is disjoint from the root component by laminarity. The root-only formal coefficient equals one, and every component coefficient is <=1 by positive monic transport. That disjoint, positive-degree component must have constant1. Canonical §17.140 forbids any nonconstant unit-constant factor in this reciprocal almost-unit product. Thus **each isolate shares a positive-strength frontier with the fork root**; this argument is restricted to the canonical reciprocal ring, not arbitrary real coefficients.

Write b_I,c_I for B's lower pair coefficients with isolate choice I (root absent/present, no children). Exact log-supermodularity from state §28 with root singleton and any nonempty isolate choice has strict cross-ratio (their meet misses the shared frontier). Hence b_I<beta c_I for each of the three nonempty I. The first product atom gives alpha+x beta=1; the middle of the shifted A binomial times the B root-only branch at I empty gives y+beta<=1. For every nonempty I both block middle coefficients are strictly below one:
```
alpha c_I+x b_I < c_I <=1,
y c_I+b_I < (y+beta)c_I <=1.
```
They supply six additional deficient positive visits distinct from endpoints.

Furthermore U<=14. If at least15 of the16 fork-root-containing ideals are unit, all16 must be unit: unit ideals are closed under union and intersection, the empty and full subsets of the four additional vertices already represent unit ideals, and any single missing proper nonempty subset is a union of two other proper subsets (when size>=2) or an intersection of two larger ones (when size1). Yet mirror equality from A's tail gap (§126) requires B_(f−s) strictly positive and subunit. Omitting the fork root entirely loses its weight s plus both positive children, so any raw ideal at position f−s includes the fork root. U=16 would make it unit or give coefficient>1, impossible. Therefore if 9<=U<=14,
```
K >= 63−U+6 >=55,
N_H <=44.
```
The prior isolated-atom mode and this rooted-atom mode exhaust the tuple. Universal44 replaces it at the supplied reciprocal-node budget.

### Two saturated binary tuples

We use a general first/top incompatibility for the following exact unit patterns. If both factors have first unit coefficient at common s, first row gives alpha+beta=1. Reduced prime-radix depths must then be equal (if unequal, the unique deepest numerator is a p-unit and cannot sum to an integer). Newton homothety makes their degrees equal e. For nonbinomial factors e>s; at e+s the cross terms A_s B_e and A_e B_s both equal one, contradiction. If one first coefficient is unit and the other factor's top−s coefficient is unit, the position at the latter's top already contains that unit pair plus the other factor's strict constant times top, impossible. If both top−s coefficients are unit they collide at total degree−s. Thus the pattern “each factor has a unit first coefficient OR unit top−s coefficient” is impossible in the canonical nonbinomial binary grammar.

1. A rooted fork3 (M=5,U=4) and B chain2 plus two isolates (M=12,U=8). The old capacity is <=44 except both fully injective with p_A=4,p_B=8. For completeness at n_B=11 the bound p_B<=9 from root concentration improves to8: attaining9 would need at least two excluded-chain-root ideals to lie in the sole collision fiber (the distinguished root must be the chain root to have9). Those ideals are empty, the two isolated singleton choices and their pair; only the two singletons can coincide in positive weights. Adjoin the chain root and obtain a second collision, impossible. At n_B<=10 or m_A<=4 the original count bound is already <=44. At fully injective m=5,n=12 p_A=4,p_B=8 are required to exceed44, so all positive A coefficients are units and all B ideals containing its chain root are units (an isolate has only6 containing ideals). A's least atom coefficient is unit. The B first position is a unique positive root: if it is the chain root its coefficient is unit, otherwise an isolated root, and its complementary full-except-isolate ideal has coefficient1 and weight f−s. Either is the forbidden pattern above.

2. A chain2 plus isolate (M=6,U=4) and B fork3 plus isolate (M=10,U=8). The old count cap exceeds44 only at both injective with p_A=4,p_B=8: any m_A<=5 or n_B<=9 gives <=44 by the same size/unit bound. The common unit root must be the chain root in A and fork root in B (the isolated-root containing counts are respectively3 and5). All ideals containing that distinguished root are units. In each factor its unique least root is either the distinguished nonleaf root (unit first) or isolate (unit complement at degree−s). This forces the forbidden first/top pattern regardless of atom weights or denominator depths.

### Frontier and controls

Of the11 binary shapes from §126, three more are now completely removed: anti2 + fork3/two isolates, fork3 + chain2/two isolates, chain2/isolate + fork3/isolate. Remaining eight tuples are:
```
2+5: anti2 + chain2/three isolates; chain2 + chain2/three isolates
3+4: anti3 + chain2/two isolates; anti3 + fork3/isolate;
     anti3 + rooted four-star; chain2/isolate + anti4;
     chain2/isolate + chain2/two isolates; fork3 + anti4.
```
All triple branches remain excluded; D>=22 remains the global necessary bound. No unrestricted intrinsic complexity claim.

Exact replay enumerates all65,536 upper Boolean masks:500 unit-closed masks containing full,355 containing root alone; strict-root maximum8,57 large unit-root masks, and exactly one mask at size>=15 (full cube). All U=0..14 endpoint bounds <=44. Exact size/unit enumeration of the two saturated tuples leaves precisely (5,12,4,8) and (6,10,4,8); 15,302 reduced ternary-depth tests through7 find2,186 complementary sums all at equal depth. These are finite controls of the inequalities, not numeric complexity tests.



## 128. Reflected atom mass reserve and complete antichain3 / rooted four-star exclusion (1 January 2027 UTC)

**Literature / cross-lane synthesis and prior-idea audit at `4541493038454f3897628574d3ebc51303930276`.** Checked THEORY.md, both indexes, saturated forest §§53,61–65, this packet §§116,122–127, canonical asymptotic §§17.140,159,165,168, state §§28–30,59,61–63. Literature comparison: Emina Hasanbegović, [Structural Results on the Unfair 0–1 Polynomial Conjecture](https://arxiv.org/html/2611.14596v1), Theorem3 (section3), uses a palindromic support and a coefficient at the smaller polynomial's degree, with unit constants, to rule out shared positive slots. Here both constants are strict subunit, so that fairness conclusion is not applicable; instead this calculation yields a quantitative reflected mass constraint. Saturated §61 gives monoid-atom overlap, §126 mirror first/top exclusion, §123 block endpoint capacity. Strict extension: the joint reflected atom reserve and a complete additional binary shape exclusion, including multigenerator small-leaf cases. [Exact replay](../code/reflected-atom-star-capacity-replay.cjs). No fixed target.

### Reflected atom mass reserve

For positive almost-unit H=AB, strict constants alpha,beta, monic factors, write e=deg A. Suppose A's support is invariant under x↦e−x (no symmetry of coefficients is assumed). The common support monoid is generated by either factor; each atom t is an occupied position in both, and has no positive-positive decomposition. Thus
```
B_t=(1−beta A_t)/alpha >= (1−beta)/alpha.
```
At position e the H coefficient is one; the A-leading/constant-B term alone is beta. For every distinct atom t the contribution A_(e−t)B_t is present and distinct. Reflection guarantees these A slots. Positivity gives the joint weighted and unweighted reserves
```
sum_atoms A_(e−t)(1−beta A_t) <= alpha(1−beta),
sum_atoms A_(e−t) <= alpha.
```
Each reflected atom complement is strictly subunit (alpha<1). This is a simultaneous fractional-constant counterpart of the degree-row idea in the cited Theorem3; it does not assert fairness. It holds for positive real scalars with a common monoid and reflecting support. In a fully injective positive antichain of r>=3 all of whose root weights are monoid atoms, it excludes every co-singleton formal ideal from the unit set. For three roots this implies at most two unit ideals: full plus at most one singleton, since two distinct singleton units violate log-supermodular intersection with the strict empty coefficient.

### The anti3 / four-star tuple

Consider the remaining binary shape A=three independent roots (8 raw ideals) and B=one root with three independent positive leaves (9 raw ideals). Every antichain support is reflected. By §126 mirror equality, A_(e−s) and B_(f−s) are positive strict. If A collected count m<=6, p_A<=m−2 by that top−s exclusion; with n_B<=9,p_B<=8 the old unit-pair cap is at most43. If m>=7 the minimum root s is unique and its complementary ideal has a singleton fiber (complementation pairs collisions; see §126). Both formal coefficients are strict in a genuine witness by §126; root concentration limits the number of raw formal unit labels of A to3, because one of the two excluded complementary ideals contains the distinguished root. Thus p_A<=3+(8−m) as collected units, and at n_B<=7 the count bound is already <=44.

B has only one positive root, of weight s. Since B_(f−s)>0 and f−s>0, some nonempty subset L of its three leaves has total weight s (omit just that subset from B's top ideal). Choose L minimal in cardinality. For each choice of the other leaves group the L-absent/full pair as one binomial with spacing s, and each nonempty proper subset of L as one monomial. Include B's constant as one monomial. This is a partition of the original formal expansion, valid even with internal collisions. A partitions into four binomial blocks by the other two root choices. Put k=2^(3−|L|). There are k B bins, 8−2k nonconstant B monomials and the constant monomial. After multiplication the total block visits V=4(3k+2(9−2k))=72−4k. Endpoints number 8(9−k), with exactly one at exponent zero. A's at most3 raw units each appears either as a lower or upper endpoint of its unique binomial. B endpoints of each type can have at most 8−k raw units (the constant is strict).

**Case |L|=1.** k=4,V=56, endpoints40, unit endpoint visits<=3*4=12. Thus K>=27 and §123's bound gives N_H<=56−14=42. No B injectivity is needed.

**Case |L|=2.** Let a,b<s be the two leaf weights a+b=s. If a=b, B has at least two distinct collision pairs in its eight root-containing subsets (add or omit the third leaf), so n_B<=7, handled above. Otherwise s,s+a,s+b are three distinct common atoms because they belong to B support and lie in [s,2s); every positive monoid member is >=s. A has three roots generating the monoid, so these are exactly its three root weights. Their eight subset sums are injective: the singleton positions lie in [s,2s), pair positions are 2s+a,2s+b,3s distinct, followed by 4s. Every root is an atom, so the reflected reserve excludes all co-singleton unit ideals; at most one singleton unit can remain, giving only two formal units including full.

Now k=2,V=64, endpoints56, unit endpoints<=2*6=12. Thus K>=43 and N_H<=64−22=42. This closes the multigenerator two-small-leaf mode without assuming s divides any weight.

**Case |L|=3.** All three leaves are positive and less than s. If two coincide, n_B<=7 as before. If all distinct, the four B positions s and s+leaf_i are four distinct common atoms in [s,2s), impossible since the A antichain's three roots generate the monoid. This exhausts the possibilities.

Hence the whole anti3/rooted four-star tuple is replaceable by Universal44 at supplied reciprocal-node budget. The local reflected reserve and block count work for real positive coefficients; removal of the exposed component uses the original normalized cost hypotheses and prior §126. Seven of the sixteen original binary forest shapes remain:
```
2+5: anti2 + chain2/three isolates; chain2 + chain2/three isolates.
3+4: anti3 + chain2/two isolates; anti3 + fork3/isolate;
     chain2/isolate + anti4; chain2/isolate + chain2/two isolates;
     fork3 + anti4.
```
All triple branches remain eliminated, global D>=22 unchanged. No unrestricted intrinsic integer-complexity claim.

**Matched exact controls.** 71,802 ordered small rational grid pair visits with reflecting selected supports give32 almost-unit products; both joint reserves pass for each. On15,552 leaf-weight configurations, explicitly verified repeated-leaf support collapse and distinct two-leaf atom complement geometry; selected minimal subset cases:3,573 singleton,960 distinct pair,124 repeated pair,42 repeated triple,42 distinct triple,10,811 without subset. The endpoint ceilings42/42 and small-m cap43 are exactly asserted. Symbolic proofs, not these bounds on fixture weights, establish completeness.



## 129. Paired-top lower-unit exclusion and complete antichain3 / fork3-isolate shape (1 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit at `7ee982cced5e6cf39ab01504b23161887fdfe114`.** Checked THEORY.md, both indexes, saturated forest §§53,61–65, this packet §§122–128, canonical asymptotic §§17.140,159,165,168 and state §§28–30,59,61–63. Earlier block endpoint capacity §123 and reflected atom reserve §128 are prior. Strict extension: if the two supports admit same-step paired blocks containing their monic tops, raw lower endpoints cannot be units, even in collected-collision fibers. This tightens the binary block count and removes the full anti3/fork3-isolate tuple. [Exact replay](../code/paired-top-lower-unit-capacity-replay.cjs). No fixed target.

### Paired-top lower-unit exclusion

For positive two-term blocks of equal spacing s, (a+xX^s)(b+cX^s) has middle coefficient ac+xb. All its coefficients are <=1 when the block is part of a positive almost-unit product, by positive transport into a particular collected position. In particular x=1 implies b<1, and c=1 implies a<1. Hence if either factor has an s-binomial block ending at its monic top, every lower endpoint of every s-binomial block in the opposing factor is strict. If both have such top blocks, all their paired lower endpoints are strict. This does not require the factor projections, or blocks with different fixed choices, to be mutually injective; a raw unit with another positive contribution is even more restrictive.

In A a three-positive antichain, choose a root of min weight s and group its absent/present choices into four s-binomial blocks. Its first formal singleton coefficient is strict in a genuine witness for **any** collected size: if another root has weight s that raw singleton cannot be unit (would collide with another positive coefficient); if unique, its own slot and complementary slot are both singleton fibers by positivity and complement symmetry. The strict first proof in §126 via mirror equality and frontier separation then applies, independently of any other collisions. Thus among its four upper endpoints, at most two are unit: the first singleton is strict, and the two upper ideals obtained by adding one of the other roots cannot both be unit as their intersection is the strict singleton. With paired-top exclusion all four lower endpoints are strict as well.

### Exhaustive leaf modes of B=fork3 plus isolate

The mirror equality from A's antichain support gives B_(f−s) strictly positive and subunit. In the B forest this means some omitted set has total weight s. Omitting the entire fork component loses its root (weight>=s) and two strictly positive children, more than s. Thus an omitted set can use only its two fork leaves and its isolate, whose own root weight is >=s. Either one of these has weight s, or the two fork leaves a,b<s have sum s. Each case below partitions raw ideal expansions, so all positive formal coefficients are retained.

**Case 1: the isolate has weight s.** Group its absent/present choices for each of five fork ideals (five s-binomial blocks); multiply by A's four blocks. V=20*3=60, endpoints40. Both tops are paired, so unit endpoint visits only come from upper endpoints, at most twice the number of B upper units. If B's formal isolate singleton is strict, the intersection of any unit upper ideals must contain the fork root as well as the isolate (else their unit intersection contradicts the strict singleton). There are at most4 such upper units, giving U<=8, K>=40−8−1=31 and support<=44.

If the singleton coefficient c_B({s}) is one, B_s=1. By canonical §17.140 and the same root-component argument as §127, the isolate and fork root share a positive-strength zero-frontier cluster: otherwise an independent fork component has constant1 and positive degree, impossible. For each nonempty fork ideal I its absent/present-isolate coefficients b_I,c_I satisfy b_I<beta c_I by the exact cross-ratio formula of state §28. Write alpha,x for A's empty-choice block and y,1 for its last block. First row gives alpha+beta A_s=1 with raw x<=A_s; the middle of the last-A block times B's isolate-only block gives y+beta<=1. Consequently alpha c_I+x b_I<c_I<=1 and y c_I+b_I<c_I<=1 for every nonempty I. These eight deficient middle visits are distinct from endpoints. With at most5 B upper units, U<=10 and K>=40−10−1+8=37, support<=41. The case uses reciprocal unit-component stripping only for the stated interaction step.

**Case 2: a fork child has weight s.** With fork root present, fix the other child and isolate choices (four pairs), and group absent/present s-leaf into a binomial. With fork root absent there are two unpaired monomials (constant and isolate). With A's four blocks this gives V=4(4*3+2*2)=64, endpoints48. Lower paired endpoints are strict in both factors. B has at most4 upper pair units. If its unpaired isolate coefficient is strict, U<=2*4=8; if that coefficient is unit, all formal unit labels contain this isolate by intersection closure with the singleton, so at most2 of the upper pair endpoints are unit, and the single unpaired unit adds at most2 more endpoint visits. Then U<=6. Either gives K>=48−8−1=39, support<=44.

**Case 3: no singleton leaf weight s.** The two fork leaves a,b<s have a+b=s. If a=b their two raw singleton choices collide within each isolate setting, so n_B<=8 (indeed the four fork-root/unselected collected choices times two isolate choices). For m_A<=6 use p_A<=m_A−2 from mirror top−s strictness; for m_A>=7 use p_A<=3+(8−m_A) by the singleton/complement root concentration argument of §126. At n_B<=8 the old unit bound is at most43. If a≠b, the isolate has weight>s because it is a root but no singleton leaf equals s, so the fork root is s. Thus s,s+a,s+b are distinct atoms in [s,2s) and are exactly A's three root weights. Their subset sums are injective, and joint reflected reserve §128 forces all co-singletons strict. Group the B fork-root-present states with both children absent/full as two s-binomial blocks (two isolate settings), the partial states as four monomials, and the fork-root-absent states as two monomials. Both tops are paired. A lower endpoints are strict, its first singleton strict and the co-singletons strict; only the top unit remains (all other upper choices are co-singletons). With A's four blocks, V=4(2*3+6*2)=72, endpoints64; unit endpoints<=2+5=7 (B at most2 upper paired and at most5 monomial units since constant strict). K>=56, support<=44.

All three cases use §123's deficient-visit inequality, then Universal44 at the supplied reciprocal-node budget. Thus the complete anti3/fork3-isolate tuple is excluded. The remaining six binary tuples are
```
2+5: anti2 + chain2/three isolates; chain2 + chain2/three isolates.
3+4: anti3 + chain2/two isolates; chain2/isolate + anti4;
     chain2/isolate + chain2/two isolates; fork3 + anti4.
```
D>=22 remains unchanged. These are normalized witness statements, not unrestricted intrinsic integer complexity.

**Matched controls.** 6,984 positive small-grid binomial pair visits satisfying middle cap,1,308 forced lower-endpoint exclusions; all five endpoint-cap variants exactly give <=44. 10,368 positive leaf/root configurations verify the exhaustive subset cases, including164 distinct two-leaf and28 repeated-two-leaf visits after prioritizing singleton possibilities. Exact repeated-leaf shape capacity is43. The symbolic proof, not numerical fixture cutoffs, excludes the entire tuple.



## 130. Complete two-root antichain obstruction and fork3 / antichain4 removal (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `8db529e25ed6f0c9eb693e8781c640acd7534dcb`.** Checked all762 active thread records in16 pages, including19 ordinary project chats and one Work; zero supported sends. Checked THEORY.md, both indexes, saturated forest §§53,61–65, literal §§116,122–129, state §§28–30,59,61–63, canonical asymptotic §§17.2,140,159,165,168 (Universal44). Prior §126 gives mirror equality and excludes a unit first singleton in a two-root antichain; §128 provides reflected atom reserve; §129 provides paired-top lower-unit exclusion. Strict extension proves **every two-positive antichain factor directly replaceable** in this almost-unit model at z>=r, not just the small-count cases previously excluded, by a pair of exact opposing top-row inequalities and a two-term real prefix. It also closes the remaining fork3/anti4 tuple with a short block screen. [Exact replay](../code/two-root-antichain-complete-capacity-replay.cjs). No fixed target.

### Universal two-root antichain removal

If its weights coincide, A has interval support {0,s,2s}; predecessor completeness makes B's supports multiples of s and its gaps <=2s, so the full product support is a progression. Otherwise let A=alpha+x X^s+y X^t+X^(s+t) with t>s and xy<=alpha by trace log-supermodularity. Both constants alpha,beta strict; coefficients cap1. If alpha=xy this factors as (y+X^s)(x+X^t); grouping allows binomial replacement by saturated §64 (or unit-factor stripping if a coefficient is one). In a genuinely improving case alpha>xy; §126 also gives x,y<1. In the following argument no arithmetic grid or denominator-depth bound is required.

Let e=s+t,f=deg B,c=B_s. Mirror equality (§126) gives y+B_(f−s)=1; at position f the contributions of A's constant and first atom give
```
alpha+x(1−y) <=1.
```
At position e, the A-leading times beta contribution and A_t B_s term give beta+y c<=1. Then the first atom row forces the complete chain of inequalities
```
1=alpha c+x beta
 <= x+(alpha−xy)c
 <= x+alpha−xy
 <=1 .
```
All are equalities; since alpha−xy>0, c=1, beta+y=1, alpha+x beta=1. In the e-row the two indicated terms already sum to one. The other contributions alpha B_e and x B_t therefore vanish, so B_t=B_e=0.

If t is not a positive integral multiple of s then t is an atom of the monoid generated by s,t and must occur in B by common-monoid completeness, contrary to B_t=0. Thus t=m s with integer m>=2; all B positions lie on sZ. Between s and t, A has no additional terms. Because x<1 and B_s=1, positivity forces the consecutive prefix
```
b_1=1, b_j=(1−x b_(j−1))/alpha >0,  2<=j<m,
b_j=B_(js)<=1.
```
The unit row at t (B_t=0) requires x b_(m−1)+beta y=1, so x>=1−beta y. The affine orbit has fixed point C=1/(alpha+x)=1/(1+x y)<1, and alternates strictly about C starting from b_1=1:
```
b_j=C+(−x/alpha)^(j−1)(1−C).
```
Since beta=1−y, x<=1, and (1−y+y^2)(1+y)=1+y^3>1,
```
1−beta y > 1/(1+y) >= x/(1+xy)=x C.
```
Thus b_(m−1)>C and m must be even. If m>=4 then b_3 is a required prefix coefficient, forcing x<=alpha (otherwise b_3>1). But x<=alpha=1−x beta implies x(1+beta)<=1, whereas x>=1−beta(1−beta)=1−beta+beta^2 implies x(1+beta)>=1+beta^3>1. Contradiction.

Only m=2 remains, where A support is the full four-term interval {0,s,2s,3s}. B's predecessor gaps are at most3s, so H's union of interval translates is a progression (each consecutive pair overlaps or touches). At supplied z>=r the same direct progression construction as §64 replaces the exposed component (at most 2r nodes for <=2^r support positions, no extra paid lift). In particular **all 2+5 tuples with selected two-antichain A are eliminated**, including the remaining anti2+chain2/three isolates. This does not eliminate the two-vertex chain generally. It is a structural statement for positive almost-unit forest witnesses, not an unrestricted intrinsic complexity bound.

### Independent closure of fork3 / antichain4

Let A be rooted fork3, B four independent roots. B's support reflected, terminal gap exactly s. Mirror equality forces A_(e−s)>0 strict: since A's root is s and its two children positive, some nonempty subset of the children has total weight s. This means either one child is s or their two weights a,b<s sum to s.

Group B by one min s-root into eight s-binomial blocks. Its formal singleton s coefficient must be strict in a genuine component: if repeated min it cannot be raw unit; if unique, its complementary slot is also singleton by antichain reflection, and the §126 first-unit equality and frontier-separation argument works for ANY antichain size (factor out a strict binomial and remove). Unit-set intersection closure then implies at most4 of B's upper endpoints are unit, since the intersection of those containing s must include another root. When both tops are paired, §129 makes all paired lower endpoints strict.

If one A leaf is s, pair it while fixing the other child (two A s-binomials), plus the root-absent constant monomial. With B's eight pairs this gives16 length-three and8 length-two blocks, V=64, endpoints48. Both tops are paired; only A's at most two upper unit endpoints and B's at most four upper unit endpoints can give unit visits (the A constant is strict). Hence U<=8 and K>=48−8−1=39, support<=44.

If no A leaf is s and the two leaves a,b<s sum to s, consider a=b first. The two single-child ideals collide, A m<=4; with p_A<=m−1 and B n<=16,p_B<=min(n−1,8+16−n), the old unit cap is maximized at m4,n16, giving floor((64+24+1)/2)=44. If a!=b then A's positions s,s+a,s+b are three distinct common atoms below2s (so each exists also in B); B need not have only three atoms. Group A root-present both-children-absent/full into a single s-binomial, plus the two partial-child monomials and the constant (three unpaired monomials). Both tops paired, so A's root-only coefficient is strict. At most one of the two child-partial monomials can be unit, as their ideal intersection is the strict root-only coefficient; the top paired upper is unit. B has at most4 unit upper endpoints as above, all its lower endpoints strict. Then V=8*(3+3*2)=72, endpoints64; at most4*(1+1)=8 unit endpoint visits. Thus K>=55, support<=44. These cases exhaust the omitted-leaf subset of weight s; all coefficient blocks are raw ideal partitions and remain valid with collected collisions.

### Frontier and exact controls

Ten of the sixteen original binary tuples were removed in §§126–129; the two exclusions here leave **four**:
```
2+5: chain2 + chain2/three isolates.
3+4: anti3 + chain2/two isolates;
     chain2/isolate + anti4;
     chain2/isolate + chain2/two isolates.
```
Global D>=22 unchanged; all triples remain eliminated. Exact replay:7,063 first-row grid fixtures across eleven denominators with xy<=alpha;103 meet the two top-row constraints, all strict determinant cases attain the derived equalities.69 further positive prefix checks cannot renew at t>=3. Independent9,216 leaf-pair fixtures classify the singleton and two-leaf modes; the two endpoint cap maxima are44. The proofs cover arbitrary depths/weights, independently of these finite controls. No numerical target solving.



## 131. Repeated common-atom block compression and consecutive-chain residual reduction (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `6e90c034177b0b6e037c0c6074ae315174a575fa`.** Checked all762 active thread records across16 pages; 19 ordinary project chats plus one Work, zero supported sends. Checked THEORY.md, both topical indexes, saturated forest §§53,61–65, this packet §§116,123,126–130, state §§28–30,59,61–65, canonical asymptotic §§17.140,159,165,168 (Universal44), and the paired-top, two-root-antichain and shared-atom mixed-Monge replays. Prior §129 paired lower-unit exclusion treats s-binomials, §123 handles collected intra-block visits, and state §64 excludes paired unique isolates. Strict extension groups repeated common-atom labels *before* multiplying and extends the lower-endpoint rule to arbitrary contiguous s-blocks; the resulting capacity screen eliminates all repeated-minimum modes in the three remaining 3+4 tuples and both isolated-minimum modes of the antichain/chain tuples. [Exact replay](../code/repeated-common-atom-block-capacity-replay.cjs). No fixed target.

### Contiguous paired-top generalization

Let a block be the exact sum of the formal ideal coefficients with fixed choices outside a specified collection of vertices all of weight s. Its local support is a contiguous s-progression whenever the chosen vertices are independent or form a two-chain with all remaining choices fixed; only the feasible ideal choices are used. When two incomparable s-vertices are toggled, their middle coefficient is collected before any product. All endpoints in the partitions below are single formal ideal coefficients, including the unique monomials. Every coefficient of every positive block is <=1 by monic transport. If the opposing factor has a positive-length contiguous block whose upper endpoint is the monic top, its penultimate coefficient is positive. For any positive-length s-block with lower coefficient a and positive next coefficient x, the product coefficient at the sum of this lower position and the opposing top is at least a*1+x*b, b>0. Thus a<1. This works for lengths >=2, not just binomials. When both factors have paired top blocks every lower endpoint of a nonsingleton block is strict.

For the block configurations below at least one entire factor has no monomial blocks. Therefore every product block has length >=2, and every product lower endpoint is strict. Let V=sum over block pairs of (lengthA+lengthB−1), E=2 times the number of block pairs, and U the upper bound on unit upper endpoints (product of the separate factors' upper-unit bounds, counting monomial coefficients as upper endpoints). By §123, K>=E−1−U and N_H<=V−ceil(K/2); the exception is the one exponent-zero visit. This uses actual intra-block convolution; no injectivity between blocks is assumed.

### Exact partitions and finite endpoint masks

Use ci for chain2/isolate, c2i for chain2/two isolates. Vertex 0 is chain root, 1 child, 2 and 3 isolates. In anti3/anti4 the vertices are independent. Suffix r toggles two minimum roots (R for chain root+isolate, RR for two isolates); s toggles one antichain min root; I toggles isolate, C child, IC isolate+child, RC root+child. All toggled vertices have weight s. An ideal is encoded by a bitmask, constrained by child=>root. Fix its bits outside the toggled choices and collect by number of chosen bits. The local lengths and max upper-unit populations are obtained from this finite lattice. The following are exact mask counts under the necessary unit-set conditions: full is unit; empty and each nontrivial block lower endpoint strict; unit set closed under union and intersection by §127; the selected antichain singleton in the s modes is strict by §129 and §130. Enumerating all subsets of the at most16 formal ideals, discard any mask violating a condition. The remaining maxima are (counts of admissible masks are controls):

| mode | max upper-unit count | admissible masks |
|---|---:|---:|
| a3r | 2 | 12 |
| a3s | 2 | 3 |
| a4r | 4 | 83 |
| a4s | 4 | 16 |
| ciR | 2 | 6 |
| ciIC | 2 | 5 |
| ciRC | 2 | 7 |
| ciI | 3 | 4 |
| ciC | 2 | 3 |
| c2iR | 4 | 35 |
| c2iRC | 4 | 45 |
| c2iIC | 4 | 26 |
| c2iRR | 3 | 38 |
| c2iI | 6 | 21 |
| c2iC | 4 | 16 |

For clarity, the only nontrivial upper bounds beyond the number of blocks are anti3s=2, anti4s=4 and the child-only modes ciC=2,c2iC=4. The antichain bounds follow from the prior strict singleton/intersection argument. In the child-only mode, there are 2^j child-present upper endpoints and 2^j chain-absent monomials (j isolates). If none of the latter are units, the cap is 2^j. Otherwise intersect all unit monomials: their common nonempty isolate subset I is unit (empty is strict), and intersection closure with any other unit endpoint implies that it contains I. More explicitly take I to be the intersection of all unit monomials; the intersection of I with an upper unit is another unit monomial, hence equals I by minimality. Each endpoint class then contributes at most 2^(j−|I|), for total <=2^j. This gives the stated caps without numerical coefficients. The remaining entries either equal the number of blocks or are upper bounds by direct partition counts.

### Product capacities

| A mode | B mode | V | E | U | support cap |
|---|---|---:|---:|---:|---:|
| a3r | c2iI | 48 | 24 | 12 | 42 |
| a3r | c2iC | 56 | 32 | 8 | 44 |
| a3s | c2iR | 56 | 32 | 8 | 44 |
| a3s | c2iRR | 48 | 24 | 6 | 39 |
| a4r | ciI | 48 | 24 | 12 | 42 |
| a4r | ciC | 56 | 32 | 8 | 44 |
| a4s | ciR | 56 | 32 | 8 | 44 |
| ciR | c2iI | 42 | 24 | 12 | 36 |
| ciR | c2iC | 48 | 32 | 8 | 36 |
| ciI | c2iR | 42 | 24 | 12 | 36 |
| ciI | c2iRR | 36 | 18 | 9 | 32 |
| ciC | c2iR | 48 | 32 | 8 | 36 |
| ciC | c2iRR | 42 | 24 | 6 | 33 |
| a3s | c2iIC | 56 | 32 | 8 | 44 |
| a4s | ciIC | 56 | 32 | 8 | 44 |
| ciIC | c2iI | 42 | 24 | 12 | 36 |
| ciIC | c2iC | 48 | 32 | 8 | 36 |
| ciI | c2iIC | 42 | 24 | 12 | 36 |
| ciC | c2iIC | 48 | 32 | 8 | 36 |
| ciRC | c2iI | 48 | 24 | 12 | 42 |
| ciRC | c2iC | 56 | 32 | 8 | 44 |
| ciI | c2iRC | 48 | 24 | 12 | 42 |
| ciIC | c2iRC | 36 | 16 | 8 | 32 |

Every cap is at most44 and thus the exposed reciprocal component is replaceable at supplied budget by the established Universal44 theorem. If one top is unpaired, the following additional modes are still bounded: ciR vs c2i root-only has length (3,2) times four pairs and four monomials, V48. The ci top is paired, so all four c2i pair lowers are strict, each multiplied by both ci lower endpoints; K>=7 after exempting the constant, cap44. Conversely ci root-only (two pairs and two monomials) vs c2iR (two length-three blocks and two length-two blocks) has V48, and the c2i top paired makes both ci pair lowers strict times four opposing lower endpoints, K>=7. Against c2iRR there are just three length-three blocks and V42, already sufficient. These arguments require no tail-gap assumption.

### Scope of the residual reductions

* anti3 + c2i: anti3 has terminal gap s, so mirror equality forces c2i to omit a leaf or a collection of leaves of total weight s. Isolates weigh >=s and the chain child is the only other leaf; omitting whole chain loses >s. Hence some isolate or child weighs s. A repeated antichain min is excluded against either terminal choice (first two rows). Repeated c2i min means two isolates or chain root+isolate, excluded by rows3–4. If c2i has unique min isolate s, either its child likewise weighs s (IC row) or its first and last s-slots are singleton fibers, and state §64 applies to the two isolated vertices. Therefore the only remaining mode has **unique min root in each factor, c2i chain root and child both s, both isolates >s**.
* ci + anti4: interchange roles. The repeated anti4 min and repeated ci min are excluded by the table. If ci's unique minimum is its isolate, the child=s mode is grouped and the other case is excluded by state §64's paired-isolate equality. The only remaining mode is **unique min in anti4, ci chain root and child both s, isolate >s**.
* ci + c2i: a repeated min in ci is root+isolate. Opposing c2i either has an s-isolate, an s-child, or has only its chain root of weight s. These are the paired and unpaired cases above. A repeated min in c2i is two isolates or root+isolate, and ci has either an s-isolate, s-child, or only its chain root of weight s; all are covered. With unique minima, if ci root and child both s or its isolate and child both s, its terminal gap is exactly s and therefore c2i has a terminal s-leaf; the RC/IC rows apply. If c2i has root+child both s or isolate+child both s, its terminal gap is exactly s, forcing ci to have an s-isolate or s-child. If ci has s-child but not s-isolate then its min root is s and its own RC case was already removed; otherwise apply ciI/ciIC rows. Hence this tuple requires unique minimum roots on both sides and at most one occurrence of weight s in each factor (non-root smaller leaf weights not excluded). Neither factor is required to have a terminal gap of exactly s in this last residual mode.
* The 2+5 chain2/c2i+one isolate tuple is not claimed closed. All four shapes remain, but the two antichain residuals now share an identical consecutive-chain constraint. D>=22 unchanged; all triple branches remain closed. No unrestricted intrinsic complexity inference.

**Exact controls:** 15 finite unit-mask catalogues (the largest 65,536 subsets), 23 paired and 3 unpaired length-capacity configurations. The lattice masks and formula count are exhaustive for their indicated shapes, not a numerical sample of weights. The grouping proof is independent of exponent size or prime-radix depth. No numerical target solving.


## 132. Opposing-degree mirror inequality and mandatory unit child marginals (1 January 2027 UTC)

**Bounds / cross-lane synthesis and existing-idea audit at `c1c47fb4852100c1e3b6b74372625eee4ad90cd2`.** Checked current THEORY.md, both indexes, saturated forest §§53,61–65, this packet §§116,123,126–131, state §§28–30,59,61–65, canonical asymptotic §§17.140,159,165,168, and mirror, paired-top, repeated-atom and mixed-Monge replay dependencies. §126 supplies terminal mirror equality, §130 uses opposing-degree rows for the special two-root antichain, §131 eliminates repeated minimum modes, state §28 supplies the exact child marginal, state §64 paired-isolate geometry. Strict extension: a single two-sided bound proves first-unit saturation under every mirror equality (including when smaller deficits exist but do not pair). It closes both complete remaining antichain-containing shapes; a generalized chain-child unit cap forces unit child ratios in both remaining shapes and excludes every isolated minimum in the 3+4 tuple. [Exact replay](../code/opposing-degree-mirror-child-unit-replay.cjs). No fixed target.

### Opposing-degree mirror inequality and exact saturation

Write the positive almost-unit product H=AB, degrees e,f, strict constants alpha,beta, common minimum s, first coefficients x=A_s and y=B_s, tail coefficients a=A_(e−s), b=B_(f−s) (zero if absent). At the two occupied positions e and f, retaining just the indicated terms gives

```
beta+a*y <=1,   alpha+b*x <=1.
1 = alpha*y+beta*x <= x+y−xy(a+b).
```

If the coefficient at total degree minus s is occupied, write R=1−a−b, the sum of all positive-positive paired tail deficits strictly between0 and s. The inequality is exactly

```
(1−x)(1−y) <= xy R.
```

Thus when there is no smaller complementary deficit pair (R=0), at least one first coefficient is unit. Both opposing-degree inequalities must be equalities because x,y>0. In particular x=1 implies alpha=a, and y=1 implies beta=b. This is independent of prime radix or grid depth. Mirror equality under §126's terminal hypothesis is just the special case R=0, and the same positivity argument shows a,b>0 whenever a+b=1: if a=1 and b=0 then beta+y<=1, contradicting the first row, symmetrically if b=1. For a unique isolated minimum with unique complementary slot, its first unit and alpha=a force the log-supermodular complement equality from §126, so that the isolate is uncoupled from all other roots by state §28; the genuine canonical witness is removed by binomial replacement or unit-factor stripping. The new saturation relation is valid even if there are smaller unpaired deficits.

### Both antichain residuals vanish

By §131 the only remaining modes of anti3/chain2-two-isolates and anti4/chain2-isolate have unique smallest antichain root and unique smallest chain root, with chain root and child both of weight s; all chain-side isolates>s. Orient A as the antichain. Its reflected tail gap is s and its first coefficient is strict in a genuine witness (§129/§130). Mirror saturation therefore forces B_s=1. But the sole raw first position is its chain-root-only ideal, and the sole raw terminal-s position is the full ideal minus the chain child. By the exact product formula of state §28, the ratio of child-absent to child-present coefficients, conditioned on the chain root being present, is independent of the selected isolated roots: the child has no siblings and there is no nonsingleton frontier involving it (all zero fronts containing it as sole frontier are absorbed into its marginal). With rho=B_(f−s), the child-absent coefficient in every such pair is rho times the child-present coefficient. The latter is <=1 by monic transport. Hence y<=rho<1 by §126, a contradiction. Both entire tuples are now replaceable. This uses §131 to handle all repeated or isolated-minimum modes; the consecutive-chain obstruction itself needs no finite geometry bound.

### Unit child marginal is necessary in both chain/chain shapes

Consider a two-chain root with j isolated roots. In the general coefficient grammar of state §28 denote by d the child-absent/present ratio with the chain root present. It is a constant across all isolate choices and equals the formal full-except-child coefficient, hence d<=1 by transport. If d<1, every chain-root-present/child-absent coefficient is strict. The only possible unit ideals are the 2^j chain-full ideals and the 2^j chain-absent isolate-only ideals. If no isolate-only ideal is unit, at most 2^j units. Otherwise intersect all unit isolate-only ideals to obtain their nonempty common unit ideal I; every unit chain-full ideal contains I, since intersecting it with I is a unit isolate-only ideal. Each of the two classes then has at most 2^(j−|I|) units. Thus in all cases the **raw formal unit count is at most 2^j**, compared to the older unrestricted cap 2^(j+1). This is a direct child-marginal strengthening of §131's endpoint capacity; it does not require the child weight to equal s.

Apply the support bound of saturated §64: for raw size M, collected size m and raw unit cap U, collected units are at most min(m−1,U+M−m). For 3+4 chain2/isolate + chain2/two isolates, M_A=6,M_B=12. If either child ratio is strict, the unit cap pair is respectively (2,8) or (4,4). Maximizing floor((m n+p_A p_B+1)/2) over 3<=m<=6,3<=n<=12 gives44 in both cases (the respective unique maxima occur at 6,12 with caps attained). For 2+5 chain2 + chain2/three isolates the raw sizes are (3,24), and a strict child ratio on either side gives unit caps (1,16) or (2,8); maximizing over 3<=n<=24 again gives44. Hence **both two-chain child marginals must be exactly one in each residual tuple**. No assumption about actual exponent geometry or scalar depth is involved.

Consequently for both shapes the formal full-except-child coefficients equal one. A factor term at any of these child's omitted-label positions cannot have any additional raw contribution by the coefficient cap. The two child weights are unequal, since equal weights would collide at total top minus their common weight with two unit contributions. More generally the three deficits delta_A, delta_B, delta_A+delta_B have compulsory unit contributions, so no additional product term can reach any of those positions.

### Complete isolated-minimum exclusion in 3+4

Use §131: each factor has a unique min root s and no additional vertex of weight s. Suppose at least one min root is an isolate. Then total top−s is occupied. In either factor the only possible deficit strictly between0 and s comes from omitting its chain child: every root weighs at least s, and omitting an entire chain loses more than s. If these two child deficits add to s, their coefficients are both1 by the unit-child theorem above, so their joint contribution at total top−s is already one; the actual s-isolate gives another positive contribution, impossible. Otherwise no smaller complementary deficit pair occurs. Opposing-degree mirror saturation now forces both terminal-s slots positive and at least one first coefficient unit, with the equality alpha=a or beta=b on that side. Each terminal-s slot can only arise from an s-isolate (child=s has already been excluded); thus both min roots are unique isolates and their first/complementary raw slots are unique, even if smaller child deficits exist. The unit first coefficient forces the complement equality, and log-supermodularity/state §28 implies an uncoupled binomial component. Canonical replacement excludes it. This excludes **all** isolated-minimum modes, including the equal-half-step case, without any sign/geometry sampling.

### Updated frontier

The four binary tuples shrink to **two**:
* 2+5 chain2 + chain2/three isolates. Both chain-child ratios are now necessarily1, and the child weights differ.
* 3+4 chain2/isolate + chain2/two isolates. Both unique minimum roots are the chain roots; all isolates and both child weights differ from s, both child ratios1 and the child weights differ from each other. All three compulsory unit deficits are exclusive.

All triple branches remain excluded. Both shapes remain genuine open obligations, so global necessary barrier D>=22 unchanged. No unrestricted intrinsic complexity claim.

**Exact controls.** 1,188,824 rational grid cases with common denominator 2..14, of which3,663 satisfy the first row;193 meet both mirror inequalities, all first-unit saturated (51 left only,51 right only,91 both) with equality in both degree constraints. The exact unit-cap maximizers for all four weakened cap pairs are44; the child-unit argument is purely symbolic. These finite controls supplement the symbolic proofs, not a target exponent search.


## 133. Complete 2+5 geometry closure by sorted path labels and exclusive unit shifts (1 January 2027 UTC)

**Literature / cross-lane synthesis and existing-idea audit at `58979d69756d1f63251e1c2c223d2bf97c248653`.** Checked current THEORY.md, both indexes, saturated forest §§53,61–65, this packet §§116,123–132, state §§28–30,59,61–65, canonical asymptotic §§17.130,159,165,168, and local-predecessor, paired-top, repeated-atom, unit-saturation and opposing-degree replays. Literature comparison: Alessandro Baravelli, [The unfair 0–1 polynomial conjecture for trinomial factors](https://hexagonmath.org/pdf/2611.00674v3), Theorem1 and §§1–2, proves the fully binary product case by reversing conjugate factors and coefficient progressions. The strict fractional constant in our almost-unit product violates that theorem's premises; it is not used as an exclusion. Monic transport and positive support recurrence motivate the separate exclusive-unit geometry check here. §124 supplies primitive cofactor bound, §125 coefficient prefix valuation, §132 mandatory unit chain-child marginals. Strict extension: a complete finite *symbolic path-label* enumeration in two coordinates independent of denominator depth, and exclusive top-unit shifts which eliminate every high-support geometry of the remaining 2+5 tuple. [Exact replay](../code/two-chain-five-forest-path-label-replay.cjs). No fixed target.

### Geometry-only necessary conditions

For the remaining 2+5 tuple A is a two-chain and B a two-chain plus three isolates. By §132 the child marginals in both are one, hence A=alpha+X^s+X^e, e>s; s is the common first atom. B's chain root path weight u and full chain path weight g>u, isolates t1,t2,t3>=s. Its raw support is U+{0,u,g}, where U consists of all three-isolate subset sums. Its top f=g+t1+t2+t3 has coefficient1 and f−(g−u)=u+t1+t2+t3 also has coefficient1 (the unit child marginal). For any B unit position j the two rows j+s and j+e already have a unit contribution and cannot contain any other positive product term. This requires

```
B_(j+s)=B_(j+e)=B_(j+(e−s))=B_(j−(e−s))=0.
```

The test is exact even when internally collected coefficients have several raw origins. Thus both j=f and j=f−(g−u) must pass the four-hole test; only their support locations matter. Positivity and predecessor completeness also imply every nonzero B slot has an earlier B predecessor by s or e. At every one of n−1 positive B slots, the strict alpha B_j term needs a distinct additional contribution; the three-term product has3n visits, so N_H<=2n+1, and a bad >44 support requires n>=22. The common monoid needs B_s>0, and B_e>0 whenever e is not a multiple of s (then e is an atom). The primitive geometry cap §124 for this non-antichain opponent is s<=46,e−s<=46, because n<=24. All these conditions concern general formal arithmetic-tree weights, not a numerical exponent.

### Complete sorted path-label search

Represent all labels by a pair of integers (coefficients in the formal basis s,e). The five generator labels of B are its two path weights u,g and three isolates t_i. Sort their actual values nondecreasingly, breaking ties in any way preserving u before g and ordered isolates. The strictly positive path label currently being chosen must, by predecessor completeness, be the sum of s or e and an earlier B support location. Such a smaller location cannot use an unchosen positive root or path label (every unchosen label is at least as large as the current label, and sums are nonnegative). Hence it belongs to the partial ideal support formed from the already chosen isolates and whichever chain-path labels have been chosen. Start at {0}; at each step enumerate all distinct symbolic sums of this partial support plus either basis step. Branch into a first chain path, a second chain path only after the first, or another isolate until exactly three are chosen. Keep the closed rational interval of ratios e/s in [1,47] for which all successive labels are nondecreasing by solving the elementary linear inequalities. Using a closed interval only enlarges the candidate set. Ties and collected collisions are retained. After five labels the resulting formal generator values determine every B raw ideal by adding the isolate subset to 0,u,or g. This is a finite symbolic search with no undetermined large positive coordinate.

It remains to find actual e/s for an actual collision-rank-six positive skeleton. On the seven original coordinates, map A's root and child to (1,0),(-1,1); B root to the chosen form u, B child to g−u, isolates to their chosen forms. This map has rank2 and kernel dimension5. The actual collision subspace has dimension6. Thus some two equal raw product ideal labels have nonidentical projected forms; their difference (a,b) is nonzero and satisfies a*s+b*e=0. The positive ratio e/s is therefore the negative quotient of the two nonzero coordinates of such a difference. Enumerate all pairs of distinct formal H forms at each leaf, reduce the candidate ratio to primitive e/s, retain s,e−s<=46 and the closed order interval, and evaluate all five path forms. This automatically covers every genuine rank-six geometry: no relation selection beyond the existence of a nonzero image is used. It is a safe superset, since we do not require any particular actual relation rank after evaluation.

Deduplicate evaluated tuples (s,e,u,g,t1,t2,t3). For each, check positive ordering, n>=22, B min and monoid atom requirements, all B predecessor rows, and actual collected H support size>44. At this point directly test the two mandatory unit positions' four excluded neighbors. This is stronger than counting eligible unit slots; a redundant independent count recomputes allowed collected units by counting representations of j+s,j+e, and additionally requires the raw singleton's chain-child partner to be singleton and eligible before counting its unit. Unit root concentration bounds the singleton units by a maximum over four roots; nonsingleton eligible positions are added conservatively. Both criteria agree in exclusion. Exact arithmetic uses integer pairs and integer cross-products, no scalar enumeration or approximation.

### Exhaustive result

The exact replay enumerates 71,439 symbolic nodes, 66,427 complete symbolic leaves and 181,330 compatible ratio visits. There are 103,932 distinct evaluated tuples, of which 11,816 pass preliminary geometry and predecessor checks, and exactly **282** have actual product support>44. All fail the mandatory unit-shift check:69 already at the monic top,213 at the unit full-except-child position after the top passes. Independent redundant allowed-unit counts give support caps35 (54 tuples) or36 (228 tuples); no remaining candidate. The primitive axes of every high-support tuple actually happen to have s=1, but the enumeration and proof did not impose this. These exact finite counts exhaust the entire formal 2+5 geometry under the stated rank assumptions, independently of the prime-radix constant depths. No scoped numerical target was tested.

Therefore the 2+5 tuple is completely replaced by Universal44 (or impossible), and the entire rank22 allocation now has just **one remaining binary forest shape: 3+4 chain2/isolate + chain2/two isolates**. By §132 both unique minima are chain roots, both child marginals are unit, their child weights are unequal and differ from the minimum, and the three guaranteed unit deficits are exclusive. All triples remain closed. D>=22 remains the proved necessary bound until the last shape is closed; no unrestricted intrinsic complexity or dyadic conjecture claim.


## 134. Complete final 3+4 closure and global actual collision rank twenty-three (1 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit at `ddf52c105d01b2fa6fd0f4bdf9229d785ab63e07`.** Checked current THEORY.md, both topical indexes, this packet §§92–123,124–133, saturated forest §§39–65, canonical asymptotic §§6,10–19 (especially §§17.140,159,165,168), sparse-digit-chambers-and-cube-rigidity, fixed-defect-rank-shells, ranked-residue-window-counting, state §§28–30,59,61–65, and the pinned local-predecessor, repeated-common-atom, opposing-degree and sorted 2+5 path-label replays. The rank22 barrier (§92), prior equality allocation eliminations, triple closure (§123), sorted two-coordinate path-label search (§133), unit-child caps (§132) and Universal44 are prior. **Strict extension:** completely close the sole residual 3+4 tuple by a three-coordinate analogue of sorted path-label enumeration and a two-independent-relation projection, with a separately rerun unfiltered search and independent raw-unit checks. This yields the global D>=23 theorem under precisely the prior canonical hypotheses. [Exact executable replay](../code/rank22-final-three-four-path-label-replay.cjs). No fixed target.

### Necessary unit patterns on the smaller factor

The remaining A is a two-chain plus an isolate, B a two-chain plus two isolates; their unique smallest roots have equal weight s, both chain-child marginals are one, both child weights differ from s and from each other (§132). Write g=s+delta_A for A's full chain path weight and t>s for its isolate; B's full chain path weight is v=s+delta_B with isolates u,w>s. Thus A's six formal ideal weights and coefficients, before collecting collisions, are

```
0     s   g   t   s+t   g+t
alpha q   q   p   1     1
```

with alpha strict, q,p positive <=1; B's twelve raw weights are {0,s,v}+{0,u,w,u+w}. Both B top positions f=v+u+w and f0=s+u+w have coefficient one.

By saturated §64, with m<=6,n<=12 and raw unit caps4,8, the only collected-size possibilities with count bound >44 are (m,n)=(5,11),(5,12),(6,10),(6,11),(6,12). At m=5 the only internal collisions given s<g,t are g=t or g=s+t. The latter is impossible since the formal coefficient at s+t is one and q>0. If g=t then p,q must be strictly subunit (their collected sum <=1 and both positive); there are just two raw units and at most one extra collected unit, so p_A<=3. Substitution gives <=44 at every n. Consequently m=6 is necessary (A injective), n>=10, and at least three A unit coefficients are necessary since a cap p_A=2 gives <=44. With q repeated and p solitary, at most two unit coefficients exist if both p,q are strict. Their product cannot both be units: the two disjoint raw ideals {chain root} and {isolate} would have strict empty intersection, violating the unit lattice closure. Thus precisely one of these two possible unit patterns must hold:

```
q=1: {s,g,s+t,g+t}
p=1: {t,s+t,g+t}.
```

For each of these A unit positions j, the two locations j+f and j+f0 must have **a unique raw representation** in the full product: their indicated two raw coefficients already equal1. If either even one of these designated raw product labels shares its weight with any other raw product label, the whole almost-unit product is impossible. This condition does not presume any B injectivity and cannot be avoided by collecting scalar coefficients.

### Complete symbolic rank-two geometry enumeration

Use a three-dimensional integer coefficient space with basis S=(1,0,0),G=(0,1,0),T=(0,0,1) evaluating to s,g,t. A's support forms are 0,S,G,T,S+T,G+T. The root path of B is S, already the strictly first root. Sort the three other B path/isolated weights v,u,w into nondecreasing actual order (ties allowed, isolates interchangeable). At each of three steps choose a new symbolic path label as a partial B ideal support form plus a nonzero A support form. The partial B ideals are the sums of already chosen isolated labels and one of 0,S,V (the V option exists only after full chain path V is chosen). Branch whether the candidate is the full chain path, if not assigned yet, or the next isolate, until one V and two isolates are assigned. Deduplicate symbolic candidate forms at each step; the actual order is checked after evaluation.

Completeness is the same predecessor proof as §133: at any positive B generator position (path or isolate) the strict A constant contribution requires some strictly smaller B support predecessor by a positive A position. A smaller B support position cannot involve any still-unassigned path or isolated label of at least the current actual weight. Hence the true choice has a representative among these partial-support extensions. No sign/order subdivision is required at this small size. All formal product labels are the 6*12 sums; at each complete leaf first discard if the number of distinct formal sums is at most44, since evaluation cannot increase that number. In the fast replay also discard if neither of the necessary A unit patterns has all its designated products with B top and full-except-child unique among the symbolic raw forms. Symbolic equality implies actual equality for every positive geometry, so both screens are necessary. The second replay omits the unit-pattern screen entirely.

To recover every dimension-one actual normalized geometry, map the original seven positive-node coordinates to this three-coordinate space: A root S, child G−S, isolate T; B root S, child V−S, isolates U,W. The rational map has rank3 and kernel dimension4. The actual collision subspace has dimension6, hence its image has dimension at least2. It is annihilated by the nonzero positive row (s,g,t), so it has dimension exactly2. It follows that among all differences of the distinct formal **full-product** labels there are two independent nonzero vectors a,b giving actual equalities. Enumerate all such difference vectors with both signs, primitive gcd-reduce and choose a fixed overall sign; two equivalent scaled rows need only be used once. Enumerate all unordered pairs of distinct primitive difference rows. The cross product is nonzero exactly for independent rows and is proportional to the actual numerical vector. Retain the cross products with all entries of the same strict sign, turn positive and gcd-reduce. By §124 the primitive selected original A labels s,g−s,t are at most968 in the non-antichain 3+4 tuple; retain that cap. The gcd of (s,g,t) equals that of (s,g−s,t) and is the gcd of the whole geometry by predecessor completeness. Thus every actual rank-six primitive geometry appears among the enumerated cross products. We do not require that a retained candidate actually have collision rank6; this is a safe enlargement. No real-number rounding, depth caps or guessed rational ratios enter the enumeration.

Evaluate the chosen B forms at each primitive vector, check s<g,t,v,u,w, the three-label order, delta_A,delta_B nonzero and different from each other and s; deduplicate the numerical tuples. Require A injective, B at least10 collected positions, predecessor completeness in both directions and actual product support>44. Finally require one of the two A unit patterns satisfying all mandatory product unit positions. An independent direct raw-product count uses all six A and twelve B labels (not collected events) to verify failure of both patterns for every actual high-support geometry. All arithmetic is exact small integer additions, gcds and cross products.

### Exhaustive matched closure

For transparency the two replays share the complete sorted symbolic candidate generation but differ in when they impose the unit constraints. Both enumerate 10,367 recursion nodes and9,947 complete formal leaves;4,069 have >44 distinct formal product forms. The fast screen retains192 leaves (at least one symbolic unit pattern possible); the second retains all4,069 and defers the unit test until after evaluation. Exact output:

| stage | fast symbolic unit test | deferred unit test |
|---|---:|---:|
| retained symbolic templates | 192 | 4,069 |
| distinct primitive difference rows, summed over templates | 9,481 | 179,628 |
| difference-row pairs | 245,158 | 4,181,984 |
| primitive positive vector visits | 11,569 | 267,929 |
| ordered geometry visits | 6,586 | 133,489 |
| deduplicated geometries | 6,036 | 102,904 |
| predecessor-compatible | 540 | 13,129 |
| actual support>44 | 0 | 131 |
| failed both mandatory unit patterns | 0 | 131 |
| survivors | **0** | **0** |

The 131 deferred high-support geometries were all checked again by independently enumerating the raw 72 weights and reconstructing every required unit multiplicity; each fails both patterns. This is not a finite sample of selected weights: the projected collision argument proves coverage at the actual rank, and the finite arithmetic enumerator completes that coverage. Thus every actual 3+4 geometry is either impossible or has support<=44, and is replaceable at supplied budget by canonical Universal44.

### Global theorem: D>=23

Under the canonical extraction and actual normalized collision hypotheses of §92 and saturated forest §§39–60, let D=z+d_+ be the actual collision rank of a genuinely improving fractional normalized ternary reciprocal witness. Prior results establish z>=12, d_+>=6 and D>=22. At equality D=22 the five allocations are

```
(12,10), (13,9), (14,8), (15,7), (16,6).
```

Sections99–101 and107 close the first three (including their higher-dimensional branches); §115 closes (15,7) with §§103,105–114. At (16,6), prior higher-dimensional and binomial replacement exclusions hold; §§116–123 close every triple and leave only binary 2+5 and 3+4. Sections126–132 reduce these to the two-chain/three-isolate and chain-isolate/chain-two-isolate tuples; §133 closes the entire 2+5 tuple and the above complete finite rank-two geometry proof closes the final 3+4 tuple. Therefore no D=22 normalized genuinely improving witness exists. In particular

```
D >= 23.
```

This is a strict new general actual collision-rank theorem under exactly the canonical normalized reciprocal hypotheses, not a lower bound on arbitrary intrinsic integer complexity, not a proof of the dyadic conjecture, and not a numerical exponent certificate. All earlier proof records and replays remain unchanged. The next equality allocations before new reductions are (12,11),(13,10),(14,9),(15,8),(16,7),(17,6). Prior rank-independent obstructions remain applicable; their overlap should be checked before any new frontier work.


## 135. Zero-budget-independent positive collision rank seven (1 January 2027 UTC)

**Swarm / cross-lane synthesis and exact dependency audit at `5753dfd5049b74a0960c169fc78bddaef6f98c5d`.** Inspected all762 active threads across16 pages; 19 ordinary project chats and one Work, zero supported sends. Checked current THEORY.md, both topical indexes, saturated forest §§39–42,52–65, canonical asymptotic §§17.140,145–148,159,165,168, this packet §§13,92,116,122–134, state §§28–30,59,61–65 and the grouped-atom, triple-endpoint, parity-support, local-predecessor, two-chain/five-forest and final three/four replays. Prior §134 proves D>=23 at the exact total rank22 allocation; the parity and scalar enumerations in §§117–122 have bounded z and cannot automatically apply at larger zero budgets. Strict extension: audit the final geometric chain and remove that restriction from the positive-rank-six part. No new coefficient census, no fixed target.

### Uniform local positive-rank theorem

Use the canonical normalized reciprocal ternary unit-forest extraction of saturated §40 and §60. Recursively strip integral products, positive-unit roots and the specified unary zero chains. If the resulting exposed branching unit components are all replaceable at no greater token budget, so is the witness by reassembly. For a nonreplaceable exposed component let r be its number of positive vertices, t the actual projected Newton dimension, and d_loc=r−t its positive collision rank. Its zero count z_loc is at least11 by canonical §17.148; this is a lower bound, not a fixed budget. Saturated §54 gives d_loc>=6. We show equality impossible at *every* zero count.

* **Higher dimension:** saturated §60's grouping reserve d_loc>=(2k−1)t for k>=2 exposed factors and t>=2 excludes t>=3 or k>=3 at d_loc=6. In the remaining t=2,k=2 case each child has internal rank>=2, so they have ranks (2,2). Saturated §§62–63's complete planar face and short-ray obstruction is independent of zero count and denominator depth. In particular the 74 complementary face records and L=2/3 lattice squeeze never require a bounded zero budget.
* **Dimension one:** d_loc=6 forces r=7. Saturated §61 already gives direct replacement of the full antichain. Binomial-child replacement from §64 costs at most2r=14, within z_loc+r>=18, so no singleton factor or grouped binomial child remains. The raw shape census of §64 uses only formal ideals, unit concentration, and support count, not z_loc, leaving the arity partitions 2+5,3+4,2+2+3 and the listed nineteen tuples. Whenever support<=44, canonical Universal44 (§17.168 part5) gives a direct construction at no greater supplied budget, regardless of that budget: its equality G_st=G=R_direct is universal for <=44 terms, with no independent z restriction.
* **Triples:** §116's strict grouped first-atom gap and subset-degree dissociation are independent of zero count. A two-positive child generates a common monoid with at most two atoms; if there are two, a chain child has its top unit at an atom, contradicting the strict unit gap. Two antichain children with two atoms have equal leading degree, contradicting dissociation. Thus only one atom. The first/top unit exclusions and old raw count argument in the first part of §122 remove the rooted-fork third tuple and force full factor injectivity in the remaining two shapes, without the later parity-profile census in that section. Specifically the (4,4,5) cap is42; noninjective (4,4,6) cap<=42; noninjective (3,4,8) cap<=44 using the strict unique singleton/complement argument when m_3=7. The three block endpoint cases of §123 then bound each remaining shape by42. Every substitution is Universal44, independent of actual z, and uses no outer length or scalar allocation count. Those bounded enumerations can therefore be omitted entirely from this positive-rank argument.
* **Binaries:** the sixteen-count shape reduction beginning in §126, unit-factor stripping, atom and paired endpoint arguments §§127–131, and opposing-degree/unit-child caps §132 depend only on the positivity, unit cap, canonical grid/homothety (at arbitrary depth), rooted ideal coefficient law and rank-six raw count. The progression replacements require z_loc>=r, already true. The final §§133–134 enumerate path-label forms and projected collision rows under rank6, with the cofactor height bounded by raw positive counts (§124), not by zeros or scalar depths. All retained high-support geometries violate mandatory unit slots. No bounded z-specific scalar menu from §§117–121 enters these two-factor shape exclusions.

The cases exhaust all possible rank-six exposed genuinely improving components. Hence

```
d_loc >= 7,
ambient positive collision rank d_+ >= 7.
```

The second inequality uses the embedded local collision subspace as in saturated §60; the original positive coordinate differences extend by the other empty/identical choices. This is an actual positive-rank lower bound in the canonical normalized reciprocal ternary model, not a bound on arbitrary declared-weight trees or an unrestricted intrinsic integer complexity lower bound. In particular the **entire (17,6) candidate at D=23 is already impossible**, in every dimension and arity; so are all other larger-zero d_+=6 allocations. The next D=23 equality allocations left to audit are only (12,11),(13,10),(14,9),(15,8),(16,7). The proved global D>=23 remains the same; no unsupported D>=24 claim.

### Exact dependency matrix

| branch | prior depth/zero-independent certificate | bounded material deliberately not used |
|---|---|---|
| t>=2 | saturated §§60,62–63 | z-specific scalar origin menus |
| t=1 antichain/binomial | saturated §§61,64; Universal44 | paid scale-lift assumptions |
| t=1 triple | §116(B) and dissociation; §122 first/top shape counts; §123 block counts | §116(C) pure menus and §§117–121; §122 parity budget census |
| t=1 binary | §§126–134; §124 primitive geometry cap | any fixed denominator or exponent census |

All linked finite geometry replays were verified in the prior proof commits; this is an exact logical implication from those proofs, not an additional finite sample. The stronger d_+ bound is separately useful even if total-rank closure at the next allocation fails.


## 136. Signed tropical leading digits and integer-scale obstruction for unit trinomials (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at 67b87d46216fc232e95c58d51b5983362ab7aa4b.** Checked all762 active thread records in16 pages (19 ordinary project chats and one Work, zero supported sends), THEORY.md, both indexes, saturated forest §§53,61–65, canonical asymptotic §§17.152–165,168, literal §§124–135, state §§63,66–67 and first-gap/path-label/rank-obligation replays. Canonical §17.165 already supplies finite reciprocal-prime inversion, the common min-plus closure and minimal-generator digits; §125 treats the initial one-generator prefix. Strict extension computes signed optimal-path digits at every position including decomposable ones, uses full precision for a forbidden valuation strip, and derives an exact shortest-word count and integer-ratio divisibility for two unit shifts. [Exact replay](../code/signed-tropical-unit-trinomial-strip-replay.cjs). No fixed target.

### Signed leading digit at arbitrary positions

Use the canonical prime-reciprocal hypotheses of §17.165. Write F=p^h A=u+F_+, G=p^k B=v+G_+, with p-unit u,v, positive h,k. All positive scaled coefficients are divisible by p, all coefficients of G lie in [0,p^k]. The almost-unit product gives FG=uv+p^(h+k)S. Hence G is congruent to v times the finite inverse sum of (-u^(-1) F_+)^j modulo p^(h+k), the already proved full-precision formula.

For each positive F position x define f(x)=v_p(F_x)>=1, digit d(x)=F_x/p^f(x) mod p, and W the common min-plus closure from §17.165. Define sigma(0)=1, and for W(y) finite,

    sigma(y) = sum_(x: f(x)+W(y−x)=W(y)) (-u^(-1)*d(x)) sigma(y−x)  mod p.

The pointed exponent functional makes this well-founded. It sums the signed unit products of all **ordered** price-minimal words. Every other inverse contribution has strictly higher valuation. If W(y)<h+k and sigma(y) is nonzero, the exact leading residue has valuation W(y) and digit v*sigma(y). Thus W(y)<=k forces a positive B position (not merely a restriction on its existing support); W(y)=k forces G_y=p^k and leading digit1; k<W(y)<h+k is a forbidden strip, since no nonzero G coefficient of that valuation fits [0,p^k]. If sigma vanishes we do not infer presence: higher terms can cancel or dominate. The forced strip uses full precision, beyond the minimal k+1 reconstruction precision of §17.165. The pointed construction is valid in several dimensions under the same normalized prime grid.

### Unit trinomial: exact shortest words and high-strip constraint

Let A=alpha+X^s+X^e with 0<s<e. Let g=gcd(s,e), E=e/g and Delta=(e−s)/g; gcd(E,Delta)=1. Every exponent in their monoid has a unique shortest length/count pair (j,l), where y=je−l(e−s), j>=0 and 0<=l<=min(j,E−1). Indeed between two representations (j−j')E=(l−l')Delta. A shorter representation must decrease j by a positive multiple of Delta and l by the corresponding multiple of E. If l>=E, subtract (Delta,E), obtaining a shorter valid pair; otherwise no shorter one exists. Distinct shortest pairs give distinct positions. There are exactly binom(j,l) ordered shortest words at y; every longer representation has length at least j+Delta.

With both positive F coefficients p^h, the shortest inverse term is v(-u^(-1))^j p^(hj) binom(j,l). Write lambda=v_p binom(j,l). If lambda<h*Delta and hj+lambda<h+k, longer words and the discarded p^(h+k) multiples cannot alter its leading digit. The precise valuation is hj+lambda and digit v(-u^(-1))^j binom(j,l)/p^lambda modulo p. Apply the forced-support and forbidden-strip tests.

Set J=floor(k/h), r=k−hJ. Every pair j<=J with p-unit binomial coefficient gives a distinct forced B position. In particular

    |supp B| >= sum_(j=0)^J #{0<=l<=min(j,E−1): p does not divide binom(j,l)}
             >= 1+2J−floor(J/p).

The second bound counts l=0 and l=1 when p does not divide j. For p=3,E>=3,J divisible by3, counting l=2 as well gives |supp B|>=1+2J. The exact count uses Lucas's base-p digit criterion; if E>=p^m then through J=p^m−1 its full value is (p(p+1)/2)^m by independent per-digit choices. At j=J any lambda<h*Delta with r<lambda<h+r is impossible; lambda=r gives obligatory unit with digit1.

### Integer degree ratio

Canonical Newton homothety gives f=deg B=(k/h)e. Suppose J=k/h is integral. B_(f−(e−s)) must vanish because H_(f+s) already receives the isolated A_s B_f=1 contribution. That forbidden position has shortest pair (J,1), binomial count J. If v_p(J)<h, its price k+v_p(J) is below h+k and below any longer-word price, forcing a nonzero residue at that position. Thus p^h divides J.

For h>=2 put d=v_p(J)>=h and m=d−h+1, so 1<=m<d. If p^m<=E−1, choose l=p^m<=J. For 0<l<p^d one has v_p binom(J,l)=d−v_p(l): binom(J,l)=(J/l)binom(J−1,l−1), with the latter a p-unit by the lowest d digits of J−1 all equal p−1. Hence lambda=h−1>0, price k+h−1 is forbidden. We conclude

    E−1 < p^(v_p(J)−h+1),
    v_p(J) >= h+floor(log_p(E−1))          (h>=2).

For a p-unit binomial in the final j=J row, the monic term l=0 implies v(-u^(-1))^J=1 mod p; thus binom(J,l)=1 mod p whenever it is a p-unit and l<E. This digit restriction also holds when h=1.

### Conditional next-rank application

For a rank-seven univariate 2+6 binary shape, condition on the smaller chain-root coefficient being unit and the degree ratio integral. The two-antichain case is independently excluded by §130. E=2 is the already replaceable three-term progression case. An opposing six-vertex antichain is removed by §126's mirror interval result; any non-antichain six-vertex forest has at most3*2^4=48 raw ideals. At p=3, J is divisible by3, E>=3, so 1+2J<=48 gives J<=23. Thus h<=2; for h=2, J=9 or18 and v_3(J)=2, so E<=3, necessarily E=3 and primitive (s,e)=(1,3) or (2,3). This narrows the conditional h=2 integer-ratio lane to four combinations, while h=1, noninteger ratios and subunit first coefficients remain open. D>=23 and positive rank>=7 are unchanged. No unrestricted intrinsic complexity claim.

**Exact controls.** 1,000 general scaled generator fixtures (the algebraic inverse test requires only p-divisibility) give9,885 exact nonzero shortest-residue digits and1,857 cancellations.5,472 unit trinomial inverse fixtures through p=2,3,5,h<=4,k<=24 yield138,376 exact valuation/digit checks,2,056 forbidden strip events,2,850 integer-ratio cases (2,299 mandatory missing tails already nonzero),84 higher-divisibility contradictions and5,472 forced-support count checks.1,728 ternary support bound checks include the E>=3 criterion (in particular when J is divisible by3). These are tests of algebraic restrictions, not assertions that output polynomials realize almost-unit products. No fixed target.


## 137. Strict Newton gap trinomial strip and complementary integer-scale congruence (1 January 2027 UTC)

**Bounds / cross-lane synthesis and existing-idea audit at 5fc2f2a73810321d254569f69f6c66afce7cd6e9.** Checked current THEORY.md, both indexes, saturated forest §§53,61–65, canonical asymptotic §§17.152–165,168, this packet §§124–136, state §§63,66–67, and signed tropical/first-gap replay dependencies. Prior §136 treats unit first coefficient through fixed-price shortest words; §17.165 gives the inverse and shared min-plus price. Strict extension to a subunit first coefficient with strictly positive Newton gap: weighted shortest-word strip, exact top and penultimate inverse residues and an opposing congruence for the integer degree ratio. Conditions explicitly exclude the zero Newton-gap case; no fixed numerical target. [Exact replay](../code/strict-gap-trinomial-scale-replay.cjs).

### Weighted strip with a strict Newton gap

Let A=alpha+x X^s+X^e with 0<s<e, alpha=u/p^h reduced and x=w/p^(h−ell) in reduced form (or x=1 when ell=h,w=1), w prime to p, 1<=ell<=h. Thus F=p^h A has scaled positive entries p^ell w and p^h. Write B constant v/p^k and G=p^k B as before. Put g=gcd(s,e), E=e/g,S=s/g,Delta=E−S. The canonical Newton line gives ell E>=h S. Assume the **strict integer gap** d=ell E−h S>0.

As in §136 each monoid position has a unique shortest-length pair y=je−l(e−s), 0<=l<=min(j,E−1). The other representations replace (j,l) by (j+m Delta,l+m E), m>=1 whenever valid. Their scaled inverse prices are

    W=hj−(h−ell)l,
    W_m=W+m d.

Thus the shortest length also uniquely minimizes price under the strict gap. There are binom(j,l) optimal ordered words. With lambda=v_p binom(j,l), if lambda<d and W+lambda<h+k, every longer word is strictly higher valuation and the shortest contribution determines the residue exactly. Specifically the scaled G valuation is W+lambda and leading digit v(-u^(-1))^j w^l binom(j,l)/p^lambda mod p. Any such value >k is forbidden, =k must be a unit-normalized coefficient, and <k forces a positive B term.

The weighted strip count in §136 therefore extends: every j<=floor(k/h) and p-unit binomial with l<E forces a position, since W<=hj<=k. It can force additional levels j>floor(k/h) when enough cheaper s-steps make W<=k. The formulas do not extend automatically to d=0: then longer canonical pairs have identical price and their signed digit sums must be combined, as in §136's general shortest-price recurrence.

### Uniform integer-ratio congruence

Suppose canonical homothety gives f=deg B=Je, J=k/h a positive integer. Consider the top coefficient of G at f and the coefficient at f−(e−s). Their shortest pairs are respectively (J,0),(J,1), with prices k and m=k−h+ell. In the full-precision inverse mod p^(h+k), the contributions of the first pair and the J words of the second give

    G_f / p^k = v(-u^(-1))^J              mod p^min(d,h),
    G_(f−(e−s)) / p^m = v(-u^(-1))^J J w mod p^min(d,2h−ell).

These quotients are integers because all inverse contributions start at the indicated prices, and the modulus of the omitted terms is divisible by the denominators. The higher prices differ by at least d, and full precision preserves the shown precisions. The top coefficient is p^k. Moreover the actual row at f+s contains precisely A_s B_f=x and A_e B_(f−(e−s)): the A-constant contribution is beyond B's degree. It is occupied, so B_(f−(e−s))=1−x, hence the second scaled quotient is p^(h−ell)−w. Substituting the top congruence into the second, with the shared precision p^min(d,h), yields

    (J+1) w ≡ p^(h−ell) mod p^min(d,h).

This is a complementary ratio obstruction, independent of v and the factor support:

* If x=1, ell=h,w=1, then d=h(E−S)>=h; it reduces to p^h divides J, recovering §136.
* If x<1, ell<h and the strict gap forces J≡−1 mod p. In fact v_p(J+1)>=min(d,h−ell). If d>h−ell then the precision exceeds h−ell (since ell>=1) and equality v_p(J+1)=h−ell holds. At d<=h−ell only the lower bound is asserted, not equality.

This is not a claim that congruence-compatible constants actually factor. It distinguishes the unit and strict-subunit first-coefficient arithmetic sharply; the zero-gap Newton edge remains a separate branch.

### Rank-seven conditional consequences, with explicit scope

For dimension-one rank-seven two-chain / six-positive forest binary geometry, E=2 is already directly replaceable by common-monoid progression as in §126. An opposing six-vertex antichain is also excluded by its terminal mirror, so the remaining non-antichain has at most48 raw ideals. With p=3, integer J and strict gap, the subunit branch has J≡2 mod3 and E>=3. Counting l=0,1,2 with 3-unit binomials for j=0..J therefore forces at least2(J+1) occupied B positions. Consequently J<=23 and v_3(J+1)<=2. Thus either h−ell<=2 or d<=2. In particular a high reduced denominator exponent h−ell>=3 is possible only within one of the two thinnest strict Newton gaps d=1,2. The unit branch remains exactly the narrower integer-ratio condition from §136. This is a conditional structure theorem for the next 2+6 frontier, not a complete rank23 or 2+6 exclusion. D>=23 and d_+>=7 remain proved unchanged.

**Exact controls.** 2,200 arbitrary weighted strict-gap inverse profiles verify41,278 leading valuation/digit checks (4,087 forbidden values).6,534 integer-ratio profiles with top coefficient fixed by its exact residue (3,456 unit,3,078 subunit) verify the top and tail congruences in both directions at the stated shared precision:794 tail residue-compatible,5,740 rejected;504 satisfy the exact desired tail coefficient and all meet the required ratio residue. Independent sparse inverse and direct weighted binomial terms use exact BigInt modular arithmetic. Local residue compatibility does not imply full product realizability. No numerical target.


## 138. Projective residual order, periodic edge support and complete zero-gap 2+6 closure (1 January 2027 UTC)

**Literature / cross-lane synthesis and existing-idea audit at 94f08645570e7f43273d5680b60f15ab64acf2e6.** Checked THEORY.md, both indexes, saturated forest §§53,61–65, canonical asymptotic §§17.152–165,168, this packet §§124–137, state §§63,66–67, signed/strict-gap inverse and general path-label replays. Primary literature: [Guàrdia–Montes–Nart, Newton polygons of higher order in algebraic number theory](https://arxiv.org/abs/0807.2620), product/residual polynomial theorems; the residual multiplication is the prior canonical Newton-edge input, not a new claim. Polynomial quotient-ring multiplicative orders are classical. Strict extension: projective order and periodic support of the binomial edge quotient; complete six-positive opposing-forest geometry at rank seven under the zero-gap trinomial condition, followed by a depth-independent reverse recurrence modulo 9 and27. This closes the **entire zero Newton-gap 2+6 lane**, with or without integral degree ratio. [Exact executable replay](../code/zero-gap-trinomial-projective-edge-replay.cjs). No numerical target.

### General zero-gap residual order and support charge

Normalize the monoid by g=gcd(s,e) for a two-chain child A=alpha+x X^s+X^e. Write S=s/g,E=e/g, gcd(S,E)=1. Use prime reciprocal scaled coefficients u+p^ell w X^s+p^h X^e, with u,w p-units. The Newton gap d=ell E−h S is nonnegative; when d=0, E divides h. Write h=H E, ell=H S, H>=1 and hence alpha=u/p^(H E), x=w/p^(H(E−S)). By the common support monoid of §17.165, after primitive compression B is supported on integer multiples of g; let F=deg B/g. Homothety gives k=H F. This does not assume F/E integral.

Every scaled coefficient lies on or above the Newton line with integer slope H in the compressed coordinates. Divide each by the corresponding power of p and reduce modulo p. Let Q be the resulting B residual polynomial, monic of degree F, with constant V=v mod p; let P=Z^E+(w mod p)Z^S+(u mod p). The normalized almost-unit product edge identity is

    P Q = Z^(E+F)+uv  in F_p[Z].

All intermediate output coefficients vanish on the edge, because the scaled almost-unit output uses valuation h+k at every occupied positive position, strictly above the line except the top. Every nonzero coefficient of Q forces an actual B support position.

Since P has nonzero constant, the element Z in R=F_p[Z]/(P) is a unit; the image of F_p^× is a subgroup of this finite commutative unit group (no irreducibility or squarefreeness needed). Let n be the order of the class of Z in the quotient by scalars, and c=Z^n mod P in F_p^×. This is the first positive return to a nonzero constant. Exactly the multiples of n have scalar powers, so E+F=r n and −uv=c^r. Necessarily n>E: for n<E the residue is a nonconstant monomial; n=E gives −w Z^S−u nonconstant. Define Q0=(Z^n−c)/P, of degree n−E. Then

    Q = Q0 * sum_(j=0)^(r−1) c^(r−1−j) Z^(n j).

The shifted copies are disjoint because deg Q0<n, and c is nonzero. Therefore the **exact residual support charge is r times |supp Q0|**. Already before formal forest geometry, a B support cap M_B implies r |supp Q0|<=M_B. This is a general zero-gap order/support theorem, not a sufficient condition for the actual positive rational product. The first-return search works also for repeated factors P; it never uses an erroneous field order formula for a nonfield quotient.

### Complete rank-seven zero-gap edge catalogue

At positive collision rank7, dimension1, the two-factor 2+6 partition has a two-chain smaller child unless it is a two-antichain (already removed by §130). The E=2 interval case is already replaceable via §126. A six-positive antichain opponent is excluded by the same mirror interval rule (its terminal gap s would force e=2s). Any non-antichain six-vertex forest has <=3*2^4=48 raw ideals. By §124's rank-one primitive cofactor theorem, the primitive selected original A weights S,E−S<=2(48−1)=94. Thus 3<=E<=188, S>=1, E−S>=1, gcd(E,S)=1. Every B occupied positive position has a predecessor via S or E; tracing from its top to zero takes at most n_B−1 steps, each <=E. Hence F<=47E and total edge length N=E+F<=48E.

For p=3 enumerate all (E,S) in that exact primitive range and both nonzero residues each of u,w. For each, compute the first scalar return of Z^n modulo P up to48E. A circular coefficient array multiplies by Z exactly: rotate the head, take the old highest coefficient a and use Z^E=−u−w Z^S to add just two coefficients. Maintain the number of nonzero entries and test whether only the constant is nonzero. If no scalar return by the cap, no possible N. Otherwise divide Z^n−c by P over F_3 once, take every positive r with r n<=48E, and apply the periodic support charge <=48. This treats repeated factors directly and never estimates orders from complex roots.

Exact census:21,608 residual trinomials;60 scalar returns within cap;288 multiples, of which196 fail edge support. The remaining92 profiles have E=3 (56),4 (28),9 (4),10 (4), with F<=81. Of these,24 have integer degree ratio F/E and68 do not. An independent X^E-power first-return scan for the integer-ratio slice enumerates all21,608 starting profiles and every compatible ratio;20 returns,76 multiples,52 support failures,24 retained, byte-equal as a set to that slice of the general catalogue. Thus nonintegral ratios are not tacitly dropped.

### Sorted predecessor geometry with compulsory edge support

For each profile, form the exact Q residual by polynomial division and the mandatory support list consisting of all its nonzero indices, plus E if E is not a multiple of S (the latter is then a common monoid atom). Group identical (E,S,F,mandatory list):46 groups, retaining every underlying coefficient profile separately.

Enumerate six B positive vertices in nondecreasing actual root-to-vertex path weight order, tie order arbitrary. At each step the new path label y must be b+S or b+E for an earlier B ideal weight b, by predecessor completeness. All such earlier ideals lie in the already assigned positive skeleton (§66). Choose any earlier vertex as parent or choose a new root, with new original weight y−parent_path>0; update all current ideals exactly (adjoin the new vertex precisely to ideals containing its parent, or all ideals for a root). Retain the running total original weight <=F minus at least one per remaining vertex, and require equality at the last step.

Prefix pruning is exact: if a mandatory position smaller than the proposed next path is absent, no later vertex can supply it; likewise an already present B position below that path lacking a predecessor cannot gain one later, since the predecessor must be strictly smaller still. The partial raw ideal count can at most double at each additional vertex. At the leaf require degree F, non-antichain, all mandatory slots, both-direction predecessor conditions (for A this just means B_S present and B_E or B_(E−S) present) and n_B>=22, since N_H<=2n_B+1 for a three-term A. Finally compute H support as the exact sumset; discard <=44 by Universal44. No coefficient-feasibility inference is made from retained geometry. All arbitrary tree shapes and tie orderings are included; counts are labeled path-order visits, not claimed unique isomorphism types.

The exact path search has326,224 nodes,109,702 degree-completed leaves,17,506 preliminarily admissible visits,146 high-support visits across9 of46 groups. They represent292 profile/geometry combinations; no E=9 or10 high-support case remains. (A redundant eligible-unit count never excludes an additional case and is not needed for completeness.) No branch cutoff or numerical sample is used.

### All-depth reverse recurrence closes the entire zero-gap lane

For each high-support geometry, its almost-unit output support is precisely the Minkowski sumset, with all nonconstant coefficients1. There is a reverse recurrence independent of the B constant's unknown magnitude. Let z=p^H, and T_j=z^j B_(F−j) for j>=0, T_j=0 outside [0,F]. The canonical Newton grid makes T_j integral, and 0<=T_j<=z^j, with equality T_0=1; T_F is the reduced B numerator. Write b_j=1 if F+E−j lies in the product support, else0, for 0<=j<F+E (excluding the strict-constant output row). Reverse multiplication by A*=1+(w/z^(E−S))X^(E−S)+(u/z^E)X^E gives the **exact integral recurrence**

    T_j = z^j b_j − w T_(j−(E−S)) − u T_(j−E).

All indices j outside the actual B support in reverse coordinates have T_j=0, including j>F. Positive slots have 0<T_j<=z^j. Require T_F mod p=V from the residual quotient.

At modulus p^m the recurrence is completely determined by (u,w,z) mod p^m. The unbounded H>=1 is represented exactly by m cases: H=1,...,m−1 and H>=m, for which z=0 mod p^m. A residue of an absent coefficient must vanish. For known H and H*j<m the modulus is greater than the entire allowed coefficient interval, so positive slots can be checked exactly; also u<z^E,w<z^(E−S) (use these only when H known). When lifting precision m to m+1, each u,w residue has p lifts and the sentinel H>=m splits into H=m and H>=m+1. No actual reciprocal depth is truncated; the sentinel includes every larger depth.

For all292 profile/geometry visits run first mod9 (u,w each have three lifts from their prescribed mod3 units, H=1 or H>=2). Exact counts:5,256 trials,238 geometry-profile visits fail every lift,54 retain at least one. Lift the retained residues to mod27 (keep known H or split the sentinel):8,262 trials, all54 fail, **zero survivors**. This test uses all nonconstant output rows, not only the Newton-edge residual coefficients. It is a strict all-depth rejection on the supplied generic shapes and closes every large-depth zero-gap branch. There is no requirement for laminar sign/valuation approximation or numerical root finding.

### Consequence and exact scope

Every zero-Newton-gap two-chain child in the entire dimension-one positive-rank-seven 2+6 tuple is impossible or replaced by Universal44, independent of zero budget. This includes both integer and noninteger degree ratios. The theorem removes the zero-gap part of the (16,7) allocation at D=23, and all analogous larger-zero rank-seven univariate 2+6 zero-gap modes. The strict Newton-gap branch (unit or subunit first) remains open, and other positive-rank-seven tuples and higher-rank allocations remain. No D>=24 claim, no unrestricted intrinsic complexity bound and no fixed-exponent calculation. Global D>=23 and d_+>=7 are unchanged.

**Verified replay:** the projective first-return/division counts, independent integer-ratio scan, complete geometry counts and mod9/mod27 lift counts are asserted. All operations use exact finite-field, integer and BigInt modular arithmetic. The proof supplies coverage, not extrapolation from bounded exponent samples; the primitive geometry cap and degree cap are theorems, and reciprocal depth is not bounded.


## 139. Strict-gap integer-ratio necessity, complete unit-first exclusion and small primitive subunit closure (1 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at cf00fa5ab89e32df04f58220ba99326a9ec609a8.** Checked current THEORY.md, both indexes, saturated forest §§53,61–65, canonical asymptotic §§10–17.168 (especially §§17.152–165), literal §§124–138, state §§63,66–67 and signed/strict-gap/zero-gap replays. Prior §138 closes zero gap; §§136–137 give conditional integer-ratio valuation/denominator bounds; §17.165 supplies finite inverse; §66 provides sorted predecessor geometry. Strict extension: strict Newton gap itself forces integer ratio, pure leading-axis coefficients uniquely recover the opposing numerator in radix blocks, and a complete inverse atlas excludes every unit-first rank-seven 2+6 geometry. A separate complete small-primitive subunit geometry and all-depth staggered reverse lift excludes E<=10. [Exact executable replay](../code/strict-gap-rank-seven-two-six-replay.cjs). No fixed target.

### Strict gap forces integral degree ratio, and unique opposing numerator

Use A trinomial alpha+x X^s+X^e and prior notation F=p^h A, first scaled coefficient p^ell w, alpha=u/p^h. Canonical slope h/e=K/L reduced and f/k=e/h. If the first positive coefficient lies strictly above the Newton line, the true A residual is the binomial u+Z^(e/L) over F_p; the H residual is uv+Z^((e+f)/L). The Euclidean remainder of a monomial modulo the binomial is a nonzero scalar times the monomial with exponent reduced mod e/L. For the latter binomial to divide the H residual, e/L must divide (e+f)/L, whence **J=f/e=k/h is an integer**. This includes arbitrary inseparable binomials, since only division by a monic polynomial is used. Thus §§136–137's formerly conditional integer-ratio requirements apply to the entire strict-gap branch.

For any fixed admissible A in this strict-gap integer-ratio model, the finite inverse of §17.165 determines B once v is known: write G=v R mod p^(h+k), R=(1+u^(-1)F_+)^(-1). At pure positions j e for 1<=j<=J the weighted minimum-price representation has shortest pair (j,0), its count is one and strict price gap separates any later representations. Hence v_p(R_(je))=hj and r_j=R_(je)/p^(hj) is a unit modulo p^(k+h−hj). The scaled G_(je)/p^(hj) is positive and <=p^(k−hj). At j=J the monic coefficient fixes v r_J=1 mod p^h, so it determines v mod p^h. Now suppose v known mod p^(mh), with 1<=m<J. Use j=J−m, whose scaled coefficient cap after division is p^(mh). Its known residue b modulo p^(mh) is nonzero (both factors units), and the only integer in [1,p^(mh)] with this residue is b itself. Full precision at this position yields

    v r_(J−m) = b mod p^((m+1)h).

Invert r_j, thereby uniquely lifting v by h digits. Repeating determines the actual v in [1,p^k−1], with no branching. Other coefficient bounds or exact product rows can still fail; this is a forced numerator, not a realization theorem. The executable below uses a more redundant digit-by-digit precheck and verifies no complete v states survive in its unit-first application.

### Entire rank-seven unit-first 2+6 exclusion

At positive rank7, dimension1, normalize A's two-chain weights s,E−s to primitive positive coprime s,E (notation e=E after compression). The two-antichain option is independently excluded in §130. E=2 gives the progression replacement; otherwise E>=3. A six-vertex antichain opponent is removed by §126's mirror interval argument, so B has <=48 raw ideals. The §124 projected cofactor bounds give s,E−s<=94. By §138 zero gap is already impossible; the strict gap forces integer J as above. With x=1, §136 gives 3^h divides J, and |supp B|>=1+2J from the unit binomial strip (E>=3), so J<=23. Thus h=1 with J=3,6,...,21, or h=2 with J=9,18 and E=3 by §136's stronger divisibility. For each candidate use every p-unit 0<u<3^h, no guessed numerator restriction.

At full precision M=3^(h+k), k=hJ, sparse inverse R uses only powers j=0..J of the two-shift polynomial (positive price h per step); each coefficient is the exact sum of (-3^h/u)^j binom(j,l) at weight jE−l(E−s). Unknown v is a unit, so its multiplication does not change support or valuation of a nonzero R residue. Actual B support is exactly that nonzero residue support, since 0<=G_y<=3^k<M. Reject any residue valuation>k, support beyond f=JE or n_B>48. With A's two positive unit coefficients, B units are exactly the eligible positions of valuation k; isolate every resulting unit shifted product, require all singleton positive product rows to have a unit contribution and apply the count cap / Universal44. The top coefficient fixes the residue v mod3^h; every other unit imposes the same exact residue requirement.

For completeness lift candidate v one base-three digit at a time to precision k. For each y in R support let b_y=v_3(R_y), c_y=R_y/3^b_y, precision h+k−b_y and quotient cap 3^(k−b_y). At prefix precision m, its known residue v c_y mod3^min(m,h+k−b_y) cannot exceed that cap; if it does, reject. All actual lifts are among the three extensions, and no possible candidate is dropped. As proved above, pure e positions enforce uniqueness by h-digit blocks; no uniqueness is assumed by the digit replay. Finally check exact scaled product if a full v survives.

Exact census:75,652 candidate (h,J,E,s,u) profiles.43,216 violate support/degree cap;21,640 have replaceable support by count;14 fail mandatory unit slots; remaining10,782 all fail the exact digit-prefix constraints.32,349 prefix trials, maximal surviving width1, zero full v states, zero guards, zero exact survivors. This closes **every rank-seven unit-first two-chain / six-positive-opponent case** (zero gap separately §138). It uses neither opponent shape enumeration nor scalar-depth cutoff beyond the proved h<=2 support restriction.

### Small primitive strict subunit branch, E<=10

For x<1 strict gap, §137 now applies unconditionally: J≡−1 mod3, J<=23 by the forced p-unit binomial count, and either q=h−ell<=2 or d=ell E−h s<=2. We separately exhaust E<=10.

Enumerate all allowed J, primitive E,s and all B trees with six positive vertices, total degree JE, by the sorted predecessor path construction of §138 (every next path label equals S or E plus an earlier ideal weight, any earlier parent or new root). Impose the compulsory shortest-binomial positions of §137 for j<=J. At j<J all these positions are subunit, and at j=J with l>0 likewise if x<1; in the unit-first case these final positions instead must be units with exclusive adjacent shifts. Use mandatory support prefix pruning, min and predecessor in both directions, n_B>=22, actual product support>44, singleton/unit-slot constraints and the raw unit concentration cap. The replay includes both first-coefficient types as a redundant control. Exact geometry:22 immediate mandatory-slot contradictions,248 remaining primitive degree cases,784,239 path-order nodes,185,169 complete leaves,15,436 preliminary visits,608 high-support visits;151 reject by unit/count conditions. The remaining457 are all subunit first, so no unit case is counted twice as a new theorem.

**All-depth staggered reverse recurrence, thin gap d=1 or2.** Write h=H E+r,0<=r<E, q=h−ell and alpha=u/3^h,x=w/3^q. Let δ=E−s, m_j=floor(hj/E) and T_j=3^m_j B_(f−j). By canonical Newton slope and prime-reciprocal coefficients T_j is integral, nonnegative and at most3^m_j, positive exactly at reversed B support. For occupied-output bit b_j at reverse position j (exclude the strict constant row j=f+E), reversal gives

    T_j = b_j 3^m_j − w 3^(m_j−m_(j−δ)−q) T_(j−δ) − u T_(j−E).

Out-of-range terms are zero. The exponent of 3 in the middle term is nonnegative by the Newton-gap inequality. If d in{1,2}, its residue determines r uniquely via −r s=d mod E. Since E>=3, ell=H s+floor(r s/E)+1. The middle exponent becomes 0 or1 (or the corresponding constant if r=0), independent of H. At precision 3^m, consider known H=0,...,m−1 and sentinel H>=m; for positive j the latter makes 3^m_j vanish modulo3^m. Lift u,w residues by all trits, split the H sentinel into H=m and H>=m+1; preserve positive reduced numerators and actual q>=1 when H is known. Require all absent B slots to have zero residue, positive slots to satisfy their exact interval whenever precision exceeds the interval, and T_f mod3=(-u)^J mod3 from the strict binomial edge. This is an all-depth condition (not a finite H sample). All457 visits reject: first rejecting precisions m=1,2,3,4,5 have counts273,92,60,3,29;76,837 trials, no guard.

**Small reduced first denominator q=1 or2.** There are precisely eight possible reduced positive rational x (two denominator3, six denominator9). For each geometry and fixed x=w/3^q, reverse recurrence B*_{j}=b_j−x B*_(j−δ)−alpha B*_(j−E) is a polynomial in alpha. Scale row j by3^(qj) to make an integer polynomial. Every absent B slot gives a zero polynomial equation; discard identically zero polynomials, primitive gcd-reduce all others. Rational root theorem forces 3^h to divide the leading coefficient of each nonzero equation, so h is at most the minimum leading 3-valuation; a nonzero constant forces immediate exclusion. Every recorded geometry/choice has at least one such polynomial, with maximum h ceiling42. Enumerate all q+1<=h<=that ceiling, retain positive strict d=hδ−qE and apply §137's exact integer-ratio congruence. Test all u p-unit digit lifts by the same exact reverse recurrence with known h,q; once the modulus reaches 3^h, u is fully determined and remaining equations may be checked exactly. Across3,656 geometry/x choices there is one immediate polynomial exclusion;26,112 h cases satisfying strict gap,24,124 reject by ratio congruence;46,470 digit-lift trials, zero full u trials and no remaining candidates. These are symbolic missing-slot equations, not a preset h bound. Thus both branches of the q<=2 or d<=2 dichotomy are completely closed for E<=10.

### Consequence

Combining §§138–139, the dimension-one rank-seven binary 2+6 shape can remain only with a **strict positive Newton gap, subunit first coefficient, primitive E>=11, integer degree ratio J in {2,5,8,11}**. Indeed J≡2 mod3 and J<=23, and the forced-binomial count is monotone in E,J; already E=11,J=14 gives64 positions>48, so all J>=14 with E>=11 are excluded. Other rank-seven shapes and higher positive-rank allocations remain. The new numerator-uniqueness and staggered-recurrence theorems are general within the prescribed normalized prime model. Global D>=23 and d_+>=7 unchanged. No numerical fixed-exponent or unrestricted intrinsic complexity assertion.

**Replay:** all four exact count blocks are asserted, including full unit inverse census, small-primitive predecessor geometry, thin-gap depth-sentinel lifting and rational-root-bounded small-q lifting. No guarded branch is treated as closed.


## 140. Exact weighted monoid support ceiling and rank-seven ratio dichotomy (1 January 2027 UTC)

**Swarm / cross-lane synthesis and audit at b9418710aa1f1bda670775c5ecce0caa54653c06.** Inspected all762 active threads across16 pages (19 ordinary project chats, one Work, zero supported sends). Checked THEORY.md, both indexes, saturated forest §§53,61–65, canonical asymptotic §§17.152–165,168, literal §§124–139, state §§63,66–67 and the strict-gap two-six replay. Prior §17.165 establishes the shared weighted support semigroup; §§136–137 derive the forced lower count from signed shortest words; §139 closes unit-first and E<=10 cases. Strict extension: exact *upper* cardinality of a weighted monoid ball under strict Newton gap, plus depth/ratio restrictions which complement the earlier forced lower counts. [Exact replay](../code/weighted-trinomial-monoid-ceiling-replay.cjs). No fixed target.

### Exact weighted monoid ball

Under the strict-gap trinomial hypotheses of §137, normalize gcd(s,e) to1 and use E=e, s, delta=E−s, scaled generator prices ell=v_p(F_s),h=v_p(F_E), with d=ell E−h s>0. By the same unique shortest-pair argument, every monoid element has unique minimal-price representation l*s+j*E with j>=0 and 0<=l<E. Other representations add E copies of s and subtract s copies of E, increasing price by d. Consequently for any nonnegative integer price budget K,

    C(K)=#{y: W(y)<=K}
        = sum_(l=0)^min(E−1,floor(K/ell)) (1+floor((K−ell*l)/h)).

This counts distinct values exactly, not raw decompositions; it is a floor sum of primitive Apéry presentations. Equivalently sum over j=0..floor(K/h) of 1+min(E−1,floor((K−hj)/ell)). For the B factor, all occupied positive y have W(y)<=v_p(G_y)<=k by the prior common weighted closure. Thus |supp B|<=C(k). Every occupied almost-unit H output label is a sum of one A and one B label; W is subadditive, so W(y)<=h+k independently of scalar choices. Therefore |supp H|<=C(h+k). This is a necessary support bound even if all positive residues at some allowed positions cancel; no fullness of the ball is assumed. This is the missing upper counterpart to the earlier signed forced-support lower bound.

With integer degree ratio J=k/h (necessary in strict gap by §139) and rho=ell/h, dropping the cap l<E gives a particularly simple upper relaxation:

    C(h*K0)<=K0+1+sum_(j=1)^K0 floor(j/rho)    (integer K0>=0).

For B use K0=J, for H use K0=J+1. If H cap is <=44, canonical Universal44 replaces the component at any supplied budget. This bound is geometric/prime-valuation, not an intrinsic integer complexity estimate without that replacement.

### Consequence for the four remaining rank-seven 2+6 ratios

By §139 the univariate strict subunit lane has primitive E>=11 and J=2,5,8,11. Write q=h−ell>=1, and x=w/3^q with 3-unit w. The congruence from §137 says

    (J+1)w = 3^q mod 3^min(d,h).

For J=2, K0=3. If rho>1/7, then floor(j/rho)<=7j−1 for j=1,2,3, giving the output cap <=4+39=43. Thus a genuine residual requires ell/h<=1/7, so h>=7, q>=6 and s/E<ell/h<=1/7. Now (3w−3^q) has exact valuation1 for q>=2. Since h>1, the degree-ratio congruence forces **d=1**. This entire J=2 branch has strict gap1, h>=7 and E>7s. No small-q or large-gap regime is left.

For J=5, K0=6. If rho>1/2 then floor(j/rho)<=2j−1 and output cap<=7+36=43. Thus ell/h<=1/2; q>=h/2, so any q<=2 gives h<=4. For q>=2 the integer difference 6w−3^q has valuation1, because 2w−3^(q−1) is a 3-unit. Since h>q, this forces d=1. The q=1 possibilities are h=2 by the support bound; these have only the two x choices1/3,2/3 and finite alpha numerators. Therefore the J=5 branch is either thin gap1 or h=2, q=1; in the q=2 cases already d=1. This is stronger than the earlier q<=2 or d<=2 dichotomy.

At J=8,11 the price-ball bound without the l cap need not force rho<1; continue using the exact capped count and earlier ratio residue. In all four ratios it is safe to impose both the forced signed strip support of §§136–137 and this upper ball count before any geometry enumeration. No new unconditional 2+6 closure or total D>=24 assertion is made. Global D>=23 and d_+>=7 unchanged.

**Exact controls.**16,380 small strict-gap weighted monoids (220,497 distinct ball positions) match independent min-price enumeration and the Apéry formula.125,250 rational rho checks through denominator500 verify the two cutoff inequalities (107,571 J2 rejects and62,750 J5 rejects in the respective strict regimes). The cutoff and counting proofs are exact at arbitrary depths; finite counts are independent controls, not target exponent tests.


## 141. Lucas forbidden slope intervals and complete rank-seven 2+6 exclusion (1 January 2027 UTC)

**Exact-state / cross-lane synthesis and existing-idea audit at e83379c6d3f21255ec8ce0dce6b0de0a8ad642bd.** Checked current THEORY.md, both topical indexes, literal §§124–140, saturated forest §§53,61–65, canonical asymptotic §§17.152–165,168, state §§63,66–67, and signed tropical, strict-gap, zero-gap, finite two-six and weighted support replays. Prior §136 introduces signed optimal-word residues, §137 extends to arbitrary strict gap and gives degree-ratio congruence, §139 proves integrality of that ratio and closes unit-first and small-primitive lanes, §140 adds the exact price-ball ceiling. Strict extension turns incompatible valuation strips into a finite rational interval atlas on the coefficient-price slope, giving a complete all-depth exclusion of the remaining rank-seven 2+6 family. [Exact replay](../code/lucas-slope-cover-final-two-six-replay.cjs). No fixed target.

### Open forbidden-slope intervals

In the strict Newton-gap normalized prime model of §137, let s,E be primitive exponents of a trinomial and write h,ell for the leading and first scaled coefficient prices, 0<ell<=h, d=ell E−h s>0. The degree ratio is integral J=k/h by §139. Put rho=ell/h. For any integers m>=0, 0<=l<E, the unique shortest representation of exponent y=mE+ls has m copies of the larger shift and l copies of the smaller; its scaled inverse price is W=h m+ell l and the coefficient of the cheapest ordered-word family is binom(m+l,l) times a p-unit. Every alternative longer representation costs at least d more. When the binomial is a p-unit, the leading residue cannot cancel. Consequently, if

    J < m+rho*l < J+1,

then k<W<h+k and the unique bounded coefficient G_y is impossible, regardless of whether that label lies within B's numeric degree. The full inverse supplies a nonzero residue in the forbidden valuation strip. This is an exact obstruction based on the shortest-word digit, not just a support-count estimate.

For every l=1,...,E−1 and m=0,...,J with p-unit binom(m+l,l) (no carry in base p addition of m,l by Lucas), exclude the open rational interval

    ((J−m)/l, (J+1−m)/l) intersect (0,1).

The admissible slope set is a finite union of closed subintervals and individual points relative to (0,1). It can be computed by sorting rational endpoints by integer cross products and testing every internal endpoint and rational midpoint between consecutive endpoints against the original open intervals; behavior cannot change inside such a cell. This gives an exact structural sieve independent of h, numerator depth, B shape or exponent magnitude. In particular a single interval cover can exclude an entire positive coefficient-price region at every depth.

For completeness when some prices are in the boundary strip, the richer test of §137 uses all binomials of valuation lambda<d, excluding k<W+lambda<h+k. Also at beyond-degree exponent JE+t*s, 1<=t<E with t*ell<h, the exact inverse gives an additional short overflow polynomial: set z=p^d (-u^(-1))^(E−s) w^E (interpreted at appropriate p-adic precision). Necessarily

    sum_(r=0)^floor(J/s) binom(J+t+r(E−s), J−r s) z^r = 0 mod p^(h−t*ell).

This follows by factoring out the common p-unit and p^(k+t*ell) from all word representations of that label; each replacement of s larger steps by E smaller steps raises the cost by d. In particular if s>J and q=h−ell>v_p(J+1), the t=1 constant polynomial cannot vanish. These overflow restrictions are independent usable deductions; the closure below needs only the simpler universal open intervals and the boundary valuation test.

### Exact interval atlas for the residual rank-seven lane

By §139 the only remaining univariate 2+6 geometry is strict subunit first coefficient, primitive E>=11, and J in {2,5,8,11}. Hence l=1..10 are available in every case. With p=3 the small exact interval atlas gives:

| J | qualifying open intervals at E=11 | breakpoints including 0 and 1 | uncovered slope in (0,1) |
|---:|---:|---:|---|
| 2 | 17 | 19 | none |
| 5 | 22 | 21 | none |
| 8 | 15 | 19 | 1/3, 2/3 only |
| 11 | 27 | 26 | none |

Every breakpoint and every midpoint is checked by exact rational cross products. Thus J=2,5,11 are fully excluded, irrespective of zero count, primitive E or coefficient depths. For J=8 with E>=14, l=13 is allowed. At rho=1/3 choose m=4, giving 4+13/3=25/3; at rho=2/3 choose m=0, giving 26/3. Both binomial coefficients are 3-units by Lucas, both prices lie strictly between8 and9. Hence both remaining slopes fail at E>=14 (the full independent E=14 atlas also has no uncovered slope). Only J=8, E in {11,12,13}, rho exactly1/3 or2/3 need further consideration.

### Final boundary valuations and finite inverse

For these two slopes h is a positive multiple of3. The complementary congruence of §137 is (J+1)w≡3^q mod3^min(d,h), q=h−ell. With J=8 and q>2, its left-minus-right has exact valuation2, so d<=2 (h>2). But d=(h/3)(E−3s) or (h/3)(2E−3s), an integer multiple of h/3, hence h<=6. If q<=2, either allowed slope likewise implies h<=6 immediately. Thus h in{3,6}, ell=h/3 or2h/3, q=h−ell. All primitive s<E and strictly positive d satisfying these necessary conditions form exactly45 parameter rows. At each row test every 0<=l<E and 0<=m<=8 for the earlier exact boundary strip: W=h*m+ell*l, lambda=v_3 binom(m+l,l); if lambda<d and k<W+lambda<k+h (k=8h), contradiction from the uncancelable inverse digit. This rejects43 of45 rows, leaving just

    (E,s,h,ell) = (11,7,3,2), (13,4,3,1).

Both have d=1. Use the full finite inverse of canonical §17.165 for each p-unit numerator u<3^h and w<3^(h−ell). There are 36 and108 such profiles respectively, total144. Compute R modulo 3^(h+k) from the scaled F=u+3^ell w X^s+3^h X^E, G=v R. For all144 profiles there is a nonzero coefficient of R of valuation strictly greater than k. Since v must be a unit, this coefficient cannot vanish or fit the admissible [0,3^k] coefficient interval. All144 fail before any opposing numerator search. No depth or coefficient beyond the proved finite bound is silently discarded.

### Uniform rank-seven 2+6 result

The two-antichain small child is removed by §130, antichain opponent and interval cases by §126, zero Newton gap by §138, strict unit-first and small-primitive subunit branches by §139, and the whole remaining strict subunit branch by the interval atlas and finite boundary inverse above. Thus **all 2+6 binary univariate positive-rank-seven witnesses are replaceable or impossible**, at every zero budget covered by the canonical hypotheses (the earlier geometry and Universal44 reductions were zero-budget-independent). This removes one entire arity partition from the (16,7) candidate at D=23 and from every other higher-zero copy of this rank-seven lane. Other d_+=7 shapes and larger positive-rank allocations remain; D>=23 and d_+>=7 are unchanged. No unrestricted intrinsic complexity claim or fixed exponent calculation.

**Matched exact controls:** four exact interval atlases at E=11 and independent E=14 cover,45 surviving-slope/depth parameter rows,43 boundary valuation exclusions; exact finite inverse on the final two parameter rows and all144 prime-unit profiles gives144 unavoidable forbidden-strip coefficients. Enumeration coverage is justified by the preceding proved inequalities, not extrapolated from arbitrary samples. All results use exact integer arithmetic.


## 142. Uniform antichain prefix-separation theorem and direct interval price reserve (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at f760a5d44506e3f7841eba2d7b639295a485fbe2.** Inspected all762 active threads across16 pages, including19 ordinary project chats and one Work, zero supported sends. Checked THEORY.md, both indexes, saturated forest §§39–46,60–65, canonical asymptotic §§17.143,148,168, this packet §§13,92,134–141 and state §§28–30,66–68. Saturated §46 establishes singleton Boolean rigidity of the restored whole-unit positive rational log-supermodular antichain; §61 proves common single atom for an exposed almost-unit antichain and contains the finite seven-vertex rank-six interval census. Strict extension and consolidation: the interval conclusion follows from an elementary prefix-separation argument for *all* positive vertex counts, so the old seven-vertex enumeration is logically unnecessary for that conclusion (its unique controls are preserved). A sharper explicit binary interval price gives a uniform total-rank reserve. [Exact replay](../code/antichain-prefix-separation-price-replay.cjs). No fixed target.

### Pure combinatorial statement

Let 0<w1<=...<=wr be positive integers. Suppose exactly two raw binary subset labels have singleton fibers under the weight-sum map: the empty and full subsets. Put M_i=sum_(j<=i) w_j. Then for every i<r,

    w_(i+1) <= M_i.

Indeed if the next weight were greater than M_i, no subset using any later vertex could attain M_i, while among the first i vertices only the full prefix has that sum (all weights strictly positive). This is a third interior singleton, contradiction. This statement needs neither scalar coefficients nor rank. It is stronger than the familiar contiguous-sum condition w_(i+1)<=M_i+1. In particular if w1=1, induction on the prefix shows every prefix subset-sum support is the full integer interval [0,M_i]: the next translated interval starts at w_(i+1)<=M_i and overlaps. Furthermore M_(i+1)<=2 M_i, hence M_r<=2^(r−1), and the actual number N=M_r+1 of occupied support positions is <=2^(r−1)+1. Conversely the prefix inequalities alone need not guarantee every interior fiber is repeated; only the necessary implication is asserted.

### Uniform canonical antichain consequence

Take a genuinely improving exposed normalized positive antichain component with r positive vertices, strict constant in its almost-unit product before outer constant restoration, and all positive occupied coefficients one. Saturated §61's common-root atom inequality implies it has exactly one positive monoid atom: two distinct atoms necessarily have disjoint one-coordinate root origins, contradicting the strict constant price. Thus all coordinate weights are positive integer multiples of one atom and after primitive compression w1=1; the actual projected quotient is one-dimensional, d_loc=r−1. Restore the positive constant to one as in saturated §40. The rational log-supermodular whole-unit coefficient table now satisfies §46, whose Boolean singleton identity gives exactly 2^(r−d_loc)=2 raw singleton subsets. The support did not change on constant restoration. Apply the preceding prefix theorem to obtain a full interval directly, at every r. This uses both established coefficient/atom hypotheses; it is not claimed for an arbitrary positive forest or an arbitrary subset-sum polynomial without them.

The old explicit seven-positive §61 enumeration (378 interval survivors) remains a useful independent finite control but is not required here. The argument handles the eight-positive rank-seven antichain and all higher counts without an exponent search.

### Exact interval price bound and rank reserve

Let P_N=1+X+...+X^(N−1) on the primitive atom (and allow its common exponent scaling). The direct recursive factor construction for an even N=2m is P_m(1+X^m), costing at most one additional addend; for odd N=2m+1, remove the final unit term and use the even construction, costing two. With P_1 cost0 this gives the explicit upper bound

    R_direct(P_N) <= floor(log2 N)+popcount_2(N)−1.

Proof: each halving discards a binary digit and charges 1 plus that digit; stop at the leading1. This is a constructive upper bound, not asserted minimal for all N. For 1<=N<=2^(r−1)+1, if N<2^(r−1) its binary length is at most r−1 and popcount<=r−1, so the charge <=2r−4. At N=2^(r−1) it is r−1, and at N=2^(r−1)+1 it is r. Thus for r>=4 the charge is at most2r−4; for smaller r the bound max(r,2r−4) suffices.

The supplied reciprocal-token node budget of our component is z_loc+r. For r>=4 a genuinely improving full antichain must therefore satisfy z_loc+r<2r−4, i.e. r>=z_loc+5, and

    d_loc=r−1 >= z_loc+4,
    D_loc=z_loc+d_loc >= 2z_loc+4.

For r<4 direct replacement is immediate at the canonical z lower bound. By the previous eleven-zero exclusion (§13 under canonical extraction), z_loc>=12, hence a nonreplaceable exposed **full antichain needs local full collision rank at least28**. In particular no full antichain exposed component can occur in any equality-allocation search with D<=27 (local rank embeds in the ambient rank). The bound on rank for this particular shape is uniform in arbitrary zero counts. This eliminates all t=1 full-antichain partitions at the present D=23 frontier, including r=8, as well as the corresponding r up to12 branches. Non-antichain rank-seven and higher-rank cases remain; the general normalized bound D>=23,d_+>=7 is unchanged. No unrestricted integer complexity claim.

**Exact controls.** Exhaustive 43,747 sorted positive integer vectors of lengths2..8 with weights<=10:4,634 have only endpoint singletons,3,025 of those have min1 (including2,167 length-eight cases), every one is a full interval and satisfies the support bound.36,160 prefix separation singleton checks pass.65,549 interval price checks through r=16 match the explicit binary price bound. These are supplemental exact controls; the proof is uniform and replaces the need for any finite weight catalogue in this antichain branch.

## 143. Grouping stability of the small-child exclusion and all higher-arity rank-seven removal (1 January 2027 UTC)

**Bounds / existing-idea and proof-overlap audit at `f996e51b6e1e0091b6ff356677bda860fe69143d`.** Read current THEORY.md, both topical indexes, saturated forest §§53,60–65, canonical asymptotic §§17.159,165,168, this packet §§116,124,126,130,136–142, and the state/feasibility sorted-path atlas §§66–68. Checked the actual parent-loop coverage in the [zero-gap replay](../code/zero-gap-trinomial-projective-edge-replay.cjs) (blob `872be24b0ff47161af89d248ce91be822aa5ba95`) and [strict-gap replay](../code/strict-gap-rank-seven-two-six-replay.cjs) (`3428f59e0a1fb8c3fbff1c0e346b1d9c33115ed1`), plus the [two-antichain](../code/two-root-antichain-complete-capacity-replay.cjs) and [final slope](../code/lucas-slope-cover-final-two-six-replay.cjs) dependencies. Saturated §60 gives grouping reserve in higher dimension, §64 gives binomial removal at any arity, and §141 closes the binary 2+6 lane. The new strict synthesis is to prove that every hypothesis of that closure survives grouping the complementary children, eliminating **all** arities >=3 at univariate rank seven, not just the binary partition. No new inverse catalogue or fixed exponent search.

### Grouping lemma and exact scope transfer

Let H=product of k>=2 original normalized reciprocal children of a genuinely improving exposed ternary component. All have positive subunit constants, monic positive support and the canonical grid and formal positive-skeleton ideal arrays. Suppose its actual positive collision rank is 7 and the common Newton dimension is 1. Thus r=8 positive vertices. Choose any child A of size a, and set B equal to the product of all remaining children.

* The coefficients of B are nonnegative and <=1, by transporting its coefficient with the leading unit of A. The constant is strictly between zero and one; B is monic. The positive occupied output of AB is precisely H, so all its occupied nonconstant coefficients are one.
* The grouped formal positive forest is the disjoint union of the complementary forests. Its ideals are in bijection with tuples of ideals of those forests; the coefficient is the product of their raw coefficients, and the exponent is the sum of their weights. Consequently positivity, the ideal-intersection log-supermodular inequality, actual collected support, **all raw fibers and their difference-span rank** are preserved. The regrouping does not replace a collection of positive vertices by a single weight or forget any of their differences. If the original local positive rank is 7, so is that of the regrouped pair.
* If the complementary depths are h_i, B_0=(product u_i)/3^k with k=sum h_i and 3-unit numerator. The scaled product 3^k B has integral coefficients, a 3-unit constant, and every positive coefficient divisible by 3 (any positive term chooses at least one nonconstant factor term). Its coefficients lie in [0,3^k]. Canonical §17.159 homothety gives deg(B)/deg(A)=k/h in the shared univariate coordinate. The exact Newton line, common monoid, and finite inverse of §17.165 therefore apply, with precisely the same scaled prime data as for a binary pair. This step does not require pairwise distinct degrees or an extra denominator assumption.
* The supplied overall node budget and the outer zero-chain restoration are unchanged. In particular z_loc>=12 by §13, whereas r=8, so the direct interval comparison z_loc>=r holds. Universal44 likewise applies to the same restored support, not to a different subproblem.

If A has one positive vertex it is binomial and saturated §64 removes it. If A has two positive vertices its positive skeleton is either a chain or an antichain. The latter is removed at any arity by §130's binary inequality and the grouping just proved; a two-chain with an antichain opponent is removed by §126. Otherwise B has exactly six positive vertices and at least one comparability, so has at most 3*2^4=48 raw ideals: on any comparable pair only three of four subsets are legal. This is the exact opponent bound in §§136–141, regardless of the number of its connected components. The local cofactor cap (§124), strict/zero Newton-gap cases and inverse tests depend only on these grouped data. The only finite steps in those proofs that inspect B's trees use parent assignments j=-1 (new root) or 0<=j<count (earlier parent) at each sorted path label, with no connectedness constraint. Thus every complementary six-positive disjoint-union forest is already in their proved coverage. The grouping transfers the complete §141 contradiction or direct replacement to H without assuming anything about the zero counts of individual factors.

Therefore a nonreplaceable exposed univariate rank-seven component can have **no original factor with fewer than three positive vertices**. With eight total positives, k>=3 would require at least nine. The sole surviving arity is two, and its unordered positive sizes are exactly `3+5, 4+4`. These are necessary shape partitions, not asserted realizable. This removes the three higher-arity partitions 2+2+4, 2+3+3 and 2+2+2+2, in addition to the previously excluded 2+6. The full-antichain direct case is independently settled at D_loc<=27 by §142.

The uniform d_+>=7 and D>=23 barriers are unchanged. At (16,7) all dimension-one work now reduces to the two binary partitions above; higher dimension is still t=2 with binary sizes 4+5 by saturated §60's all-arity reserve. The proof is uniform at every zero budget under the canonical hypotheses. No unrestricted intrinsic complexity lower bound is inferred.

**Matched exact controls.** [Grouping replay](../code/rank-seven-small-child-grouping-replay.cjs): all 720 parent-before-child six-vertex forests, 719 with a comparable pair, maximum non-antichain ideal count 48. Over 3,600 nontrivial ordered bipartitions of root components, all 116,396 raw ideal-pair visits preserve the original ideal masks and collected fibers; 45,788 exact coefficient-grid checks preserve reduced constant, divisibility and monic scaling. Exhausted all six unordered partitions of eight with children >=2; exactly the two stated survive the grouping removal. The fixtures check algebraic identities, not existence of almost-unit factorizations; the symbolic proof supplies coverage. 

## 144. Exact symmetric tetranomial classification, reflected-opponent removal and rank-seven shape census (1 January 2027 UTC)

**Literature / synthesis and existing-idea audit at `0b8ccf859d26eb2822e2823c1738e7041d263263`.** Checked THEORY.md, both topical indexes, saturated forest §§53,61–65, canonical asymptotic §§17.159,165,168, this packet §§126,128,130,132,141–143, state §§28,66–68, and binary-mirror, two-root-antichain and opposing-degree/child-unit replays (blobs `6923430ad0a702eceb63e5bac11235d129565fd7`, `bbc58f7aba261131a59b8981ee2e2fb2a9e72709`, `b3b7fd088152b16c4c7906efae4c02153c926c8c`). Section 130 removes two-root antichains using their log-supermodular scalar constraints; §132 gives mirror saturation. Strict extension: classify every symmetric four-term collected factor with arbitrary positive real coefficients (not just a two-root antichain), force its opponent to be binomial, and exclude all four-term-or-smaller factors against a full antichain. Also complete a conservative new shape census for §143's two remaining univariate partitions. No fixed target.

**Primary-literature comparison.** Luca Ghidelli, [Progress on the unfair 0–1-polynomials conjecture using linear recurrences and numerical analysis](https://arxiv.org/abs/2209.09843), Theorem 1.2 and §1.2.1, treats the unit-constant product and a trinomial with exponents 0,2,5 via support-forced linear recurrence and oscillation. Emina Hasanbegović, [Structural Results on the Unfair 0–1 Polynomial Conjecture](https://arxiv.org/html/2611.14596v1), Theorem 3, treats palindromic support in a fully binary product; our prior §128 derives the fractional analogue of its degree-row reserve. Neither theorem applies when both constants are strict subunits. The Baravelli preprint cited in §133 is a [Hexagon publication](https://hexagonmath.org/2611.00674v1), not arXiv (the same numerical identifier on arXiv names an unrelated optics paper); the Hexagon versions identify AI involvement. No external fairness theorem is required below, and no claim of novelty relative to all literature is made.

### Classification of symmetric four-term factors

Let H=AB be positive almost-unit, with nonconstant monic factors of strict positive constants alpha,beta and all positive occupied coefficients of H equal one. Here A=alpha+x X^s+y X^t+X^(s+t), 0<s<t, and x,y in (0,1]. The support is symmetric, but coefficients need not be symmetric and there is **no log-supermodularity assumption**. By monic transport both factors have coefficients <=1. A positive B position needs a predecessor by a nonzero A position (the constant-A contribution alone is strict); recursively every B position belongs to the additive monoid of A's support. The symmetric argument gives common monoid and common first position s. This proves the requisite predecessor condition directly over positive reals.

By §126 mirror equality with A terminal gap s, y+B_(f−s)=1, f=deg B. Both terms are strict positive. The first and opposing-degree inequalities of §132 imply that at least one of x,c=B_s is one and give equality in both opposing-degree inequalities.

**Case x=1.** Mirror saturation implies y=alpha, so A=(alpha+X^s)(1+X^t). Group the second binomial with B. Its constant remains beta<1; monic transport gives coefficient cap1. The first binomial then forces H's support to be a full progression with step s by saturated §64 (predecessor completeness plus backward coefficient recurrence). In fact this case is impossible, not just replaceable. For a strict progression polynomial K(Z)=gamma+Z+...+Z^N with 0<gamma<1, every zero z has |z|<1. Indeed (1−z)K(z)=gamma+(1−gamma)z−z^(N+1); for |z|>1 the right-hand linear part has absolute value at most |z|<|z|^(N+1), and for |z|=1 equality requires z=1, which is not a root. Apply this with Z=X^s, so H has no root of modulus >=1. The factor 1+X^t has roots on the unit circle, contradiction. More generally no nonconstant monic factor of such a progression can have constant of absolute value >=1, by taking the product of its roots.

**Case x<1, c=1.** At the degree rows mirror saturation gives beta+y=1 and alpha+x beta=1. At exponent s+t both A-leading times B-constant beta and A_t B_s=y already sum to one. Hence B_t=B_(s+t)=0. If t is not a positive integral multiple of s then t is an atom of A's two-generator monoid, also present in B, contradiction. Thus t=m s with integer m>=2. Prefix recurrence for j=2,...,m−1 gives
```
b_1=1, b_j=(1−x b_(j−1))/alpha in (0,1],
b_j=C+(−x/alpha)^(j−1)(1−C), C=1/(alpha+x)=1/(1+x y).
```
The positivity follows inductively because x<1 and each predecessor is <=1. At t the required row is x b_(m−1)+beta y=1. In particular x>=1−beta y=1−y+y². Because (1−y+y²)(1+y)=1+y³>1 and x<=1,
```
1−beta y > 1/(1+y) >= x/(1+xy)=x C.
```
Thus b_(m−1)>C; strict alternation forces m even. If m>=4 then b_3<=1 implies x<=alpha, using the fixed-point formula, and hence x(1+beta)<=1. But x>=1−beta+beta² implies x(1+beta)>=1+beta³>1. Therefore m=2.

At m=2, the forbidden B_t is B_(2s)=0. The row at 2s gives x=1−beta+beta², with y=1−beta and alpha=1−beta+beta²−beta³. The row at 3s already receives beta+y=1, forcing B_(3s)=0 (also required by the earlier argument). The row at 4s receives the unit A_(3s)B_s=1, forcing B_(4s)=0. There can be no later positive B position: a first such position would need a predecessor at 0 or s with positive step in {s,2s,3s}, landing at most at 4s. Common monoid excludes off-lattice positions. Consequently B=beta+X^s.

This proves the exact classification, including converse by multiplication:
```
A=1−beta+beta²−beta³ + (1−beta+beta²) Z
                       + (1−beta) Z² + Z³,
B=beta+Z,              Z=X^s,  0<beta<1,
H=beta(1−beta+beta²−beta³)+Z+Z²+Z³+Z⁴.
```
For beta=v/p^k in reduced prime grid, A's constant has reduced depth3k; thus this family is compatible with the degree-depth homothety but already directly replaceable. The conclusion covers symmetric tetranomials with colliding formal ideals and chain3 skeletons as well, not just antichain2. A three-positive chain with first and last node weights equal is therefore removed at arbitrary rank and zero budget z>=r. The whole output has only five terms and thus also satisfies Universal44's established use in the canonical model.

### Four-term-or-smaller factor against a positive antichain

Suppose B is any antichain of at least two positive vertices. By min-weight reflection it has terminal gap s; the terminal mirror in A consequently forces A_(e−s)>0, e=deg A. If A has at most three collected terms it is either binomial or has support {0,s,2s}, already progression-replaceable. If A has four distinct collected terms {0,s,t,e}, s<t<e, then either e=s+t, just classified, or e=2s, with s<t<2s.

The former would make B binomial, impossible for a positive antichain with at least two vertices. In the latter case mirror saturation cannot have A_s=1, for this would require A_(e−s)=alpha<1 while e−s=s. Hence B_s=1 and the two degree constraints are saturated. If B has repeated minimum root weight s then B_(2s)>0 by selecting two of these roots. At e=2s, beta+A_s B_s=1 already, so alpha B_(2s)>0 contradicts the cap. If B has a unique minimum, the singleton and complementary raw ideals at s and f−s are unique by reflection and positivity. Mirror saturation gives B_(f−s)=beta, while B_s=1. By the exact cross-ratio in state §28, this equality forces no nonsingleton positive-strength frontier joining this root and another. Thus it splits off a strict binomial times a nonconstant monic constant-one complement, as in §126. The strict binomial forces H to be a progression, for which the unit-constant complement is impossible by the above root argument. This closes the case even when other antichain weights collide.

Hence every positive almost-unit with a <=4 collected-term factor and an antichain opponent of size>=2 is impossible or directly replaceable under the canonical budget. This is stronger than treating only two-positive factors. No full-binary fairness or unconstrained literal-ones result follows.

### Exact rank-seven shape census

Section 143 leaves univariate binary 3+5 and 4+4. Reuse saturated §64's previously proved count relaxation: for each shape M raw ideals, U maximum count including a fixed root, m collected positions, p<=min(m−1,U+M−m); bound the product support by min(floor((mn+pq+1)/2),mn−max(m,n)+1). Exhaust all unique rooted-parenthesis shapes and admissible integer support counts (including height lower bound), excluding the full-antichain tuple by §142 at D<=27. The newly classified reflected-opponent rule removes all three-chain/five-antichain configurations (one entire shape tuple), regardless of their weights. The remaining counts are conservative obligations, not feasible realizations.

| Partition | unordered shape tuples | full antichain | old count cap <=44 | new reflected-four removal | remaining |
|---|---:|---:|---:|---:|---:|
| 3+5 | 80 | 1 | 25 | 1 | 53 |
| 4+4 | 45 | 1 | 12 | 0 | 32 |

The companion [exact replay](../code/symmetric-four-term-almost-unit-replay.cjs) prints every retained shape and cap. Retain the new collected symmetric-support removal at every geometry, not just the raw-shape pruning. Under canonical D=23 there are at most85 univariate shape tuples in the last rank-seven allocation, with higher-dimensional cases separate. D>=23 is unchanged.

**Exact controls.** 20,540 rational first-row profiles,357,660 prefix/terminal tests (28 terminal hits, none later than m=2);8,760 independent unpromised symmetric four-term polynomial grid fixtures with 26,389 forced cofactor steps (no actual products in that same-denominator small grid);1,140 explicit rational constructions of the classified family, all exact. The shape counts use complete parent-array enumeration, not weight sampling. The classification is analytic and uniform, independent of finite summary counts.

## 145. Partial minimum-root quotient, forced first-layer deficit and exact rank-seven mode sieve (1 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit at `b7cb3c097cf0e384210011c16544413e5c35c40b`.** Checked THEORY.md, both topical indexes, canonical asymptotic §§17.130,159,165,168, sparse-digit-chambers-and-cube-rigidity, fixed-defect-rank-shells, ranked-residue-window-counting, saturated forest §§53,61–65, state §§28,64–68, and this packet §§123,126,129–132,143–144. The prior deficient-visit bound §123, closed unit lattice, §64 mixed determinant and §66 symbolic equality screens are reused; §144 supplies 85 conservative univariate rank-seven shape tuples, and §143 excludes all higher arities. Strict extension: quotient only the *mandatory* equal minimum root labels, use exact raw and collected unit exclusivity in this quotient, and add a class of forced deficient interior layers from common top-cluster interaction and the occupied first atom. This works without enumerating actual exponent geometries or coefficients. Checked [grouping](../code/rank-seven-small-child-grouping-replay.cjs), [symmetric-four](../code/symmetric-four-term-almost-unit-replay.cjs) and [multiplicative-trade](../code/shared-atom-multiplicative-trade-replay.cjs) replay blobs `5c1fae9ca9d3e20b749fdf1e37a7a4d9a8ea5e68`, `424c85a97e4e3beb5164a8f1e30f9cde8c381514`, `574d73305452916b13147bb1d132b8268063e6db`. No fixed target.

### Minimum-root quotient and exact unit compatibility

Let H=AB be a nonreplaceable exposed normalized ternary almost-unit product at univariate positive collision rank7. By §143 its positive sizes are 3+5 or 4+4. The common minimum s>0 is the least root weight in each forest; any nonempty ideal contains a root and a proper further choice strictly increases its weight. Choose every possible nonempty set R,S of minimum roots in A,B, allowing repetitions. Give all chosen roots the same single formal coordinate, and all other vertices distinct independent coordinates, including across factors. Thus a raw product label is its total number of chosen minimum roots together with its selected non-minimum vertices. This is only a partial quotient: later equality of distinct formal labels is allowed, but previously collected labels cannot separate.

Let V be the number of distinct formal full-product labels and F the number that have exactly one raw product representation, including the constant. A raw unit ideal must belong to a family closed under intersection and union (log-supermodular coefficients <=1), containing the top and omitting the empty ideal. Hence all members contain some shared root. For each candidate raw unit family U_A and U_B, if even one pair of their raw unit ideals reaches a nonsingleton formal full-product label, that family combination is impossible: the unit contribution plus another strictly positive raw contribution exceeds1. This also detects internal collisions of unit raw labels because the opposite top is unit.

For a compatible pair of raw unit families, all |U_A| |U_B| of their paired products occupy distinct singleton formal positive labels. Every other singleton formal positive label consists of a strict contribution; it must collide with a second formal label upon evaluation to an actual positive coefficient of one. By §123, if P is any safe upper bound on the compatible number of unit pairs, then
```
N_H <= V − ceil((F−1−P)/2).
```
This differs from the raw Cartesian count by collecting *forced* equalities first, without assuming their collected coefficients equal one. The bound is valid even with any later collisions, including collisions among nonsingleton formal labels.

The replay maximizes P over raw unit masks with closure and top inclusion, enumerating common-root-containing A masks first, then restricting B's available masks to those compatible with every chosen A unit. B's maximal count is exact for this relaxed compatibility problem. Neither a compatible mask pair nor a retained bound is asserted to be realizable by actual coefficients.

### A forced deficient first interior layer

Within either original child, if it has more than one positive root, its laminar zero-frontier hierarchy (state §28) must contain the whole root group as a positive-strength cluster in the present rank-seven case. Otherwise partition roots into maximal frontier groups, including uncovered singleton roots. No zero node above positive roots joins different groups; every original node belongs to exactly one of the induced disjoint original subforests. Their actual positive primitive expansions factor the child monically over Z[1/3], retaining all raw ideals, exponents and collision differences. All group constants are <=1 by monic transport, and canonical §17.159 forces positive reduced denominator depth (hence strict constants) for every nonconstant group. This would yield a product with at least three original subfactors at the same rank and budget, excluded by §143. This argument uses actual reciprocal subforests, not an arbitrary abstract factorization with unsupported prime grids.

For a fixed choice I of non-minimum ideal vertices in A, all minimum roots whose descendants are selected are compulsory. The other minimum roots can be chosen freely. Collect the resulting block into the formal powers of the common minimum variable. In particular, for each ideal I of the complementary root components (all R absent, so no descendants of R), every root in R is free. There are P_A such all-free blocks, including the empty-choice block; likewise P_B for B. Their first coefficient ratios are
```
u(I)=sum_(i in R) c_A(I∪{i})/c_A(I),
v(J)=sum_(j in S) c_B(J∪{j})/c_B(J).
```
Any nonempty complementary I hits another positive root and the full root cluster. State §28's exact coefficient formula shows that each ratio c(I∪{i})/c(I) is the empty-choice ratio times the product of strengths of the clusters containing i that are already hit by I. All these strengths are >1, including the full root cluster. Consequently u(I)>u(empty), and likewise v(J)>v(empty), whenever the respective nonempty choice exists. For a one-root component there is no nonempty all-free complementary block, so its count below is zero.

Write the block first-layer coefficient in the product as M(I,J)=a_I b_J (u(I)+v(J)), where a_I,b_J are the positive block constants. All M(I,J)<=1 by positive transport. At I=J=empty, the coefficient M(empty,empty) is exactly the occupied H_s=1: every other raw position is strictly beyond s. For nonempty I,J, the strict negative mixed determinant of the additive kernel gives
```
M(empty,empty) M(I,J) < M(I,empty) M(empty,J) <= 1.
```
Thus M(I,J)<1. This supplies exactly (P_A−1)(P_B−1) **distinct designated deficient first-layer formal labels**, disjoint from singleton formal labels (each has at least the two possible root choices, one from each factor). Distinct pair choices have distinct non-minimum masks in the formal quotient. We may therefore strengthen the count to
```
N_H <= V − ceil((F−1−P+(P_A−1)(P_B−1))/2).
```
The determinant itself is the prior state §64 tool; the new deduction is the strict ratio increase for *all* nonempty complementary blocks and the compulsory first-row anchor at one. This applies also to repeated minima and does not assume injective numerical supports or strict first raw coefficients.

### Reflected-opponent exact mask constraints

When either child is a positive antichain, its terminal gap equals s. Mirror equality and §132 give strict terminal-s coefficients and saturation at both degree rows; at least one collected first coefficient is unit.

* If both R,S have at least two roots, the antichain contributes its degree minus 2s (omit two minima), and the opponent has position 2s (choose two minimum roots). This is an extra positive term at the antichain degree, contrary to its saturated row. Hence such repeated-minimum pairs are impossible.
* If the antichain has a unique minimum, its first raw singleton coefficient is strict in a genuine witness by §126/§129's complement-equality and frontier splitting. The other child must have a unit collected first position. If that child has unique minimum this requires that raw unit ideal. For any remaining mirror mode branch over which collected first coefficient is unit (both-unit cases are included by either branch).
* If either first collected formal label is required unit, then every raw unit of the other factor multiplied with it must have a unique **formal factor-label-pair** representation in the full-product label. The whole first coefficient is one even with multiple raw origins, so any other collected pair would be a strict excess. This is stronger than checking only designated raw unit pairs for repeated minima.
* Any minimum isolated-root omitted ideal has exponent top−s, hence must be strict when mirror applies; also when both children have such a position, since the sum of their contributions there cannot exceed one. These are necessary unit-mask exclusions, not assumptions on the other leaf weights.

These tests use only known identical minimum weights; no other symbolic equality is excluded simply because it was not included in the partial quotient.

### Complete finite sieve over the minimum-root modes

Enumerate every nonempty minimum subset in each unlabelled forest shape from §144, including symmetric duplicates as separate modes rather than risking missed geometry. The relaxed maxima above are calculated with exact integer mask arithmetic. The [executable replay](../code/rank-seven-minimum-root-quotient-replay.cjs) prints the full surviving mode atlas (parent arrays, two minimum masks, and cap) for further sorted-path/rank-obligation work.

| partition | initial shape tuples | remaining shapes | surviving minimum-subset modes |
|---|---:|---:|---:|
| 3+5 | 53 | 51 | 460 |
| 4+4 | 32 | 32 | 320 |
| total | 85 | 83 | 780 |

Across1,343 modes,563 are excluded by support<=44 or necessary mask contradictions, with177,517 raw pair visits. Exact unit compatibility checks9,966 A masks and1,050,983 improving B mask candidates;117 modes have no compatible unit pattern,100 fail the repeated-minimum mirror test after the initial support cap. The interior rule counts4,569 extra designated visits across the modes where it is reached, closing9 modes beyond the singleton-fiber cap after these tests.4,096 independent exact mixed determinant controls verify strictness of the normalized additive kernel. Two complete 3+5 tuples (parenthesis notation of saturated §64) now removed are `()()() + (((())()))` and `()()() + (((()))())`, with maximum relaxed cap44 in each. The full enumeration is by shapes, subsets and finite unit masks, not an empirical weight range. Both the remaining tuples and modes are necessary obligations, not realizations. Uniform D>=23 is unchanged; no fixed exponent work.

## 146. Strict prime-grid mirror obstruction, universal reflected-factor elimination and leaf-deficit quotient (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `fd2fe6ee0d81a76a5724899a01ae091f327c2de8`.** Inspected all763 active thread records across16 pages, including19 ordinary project chats and one Work; none supports direct sends. Read THEORY.md, both indexes, saturated forest §§53,60–65, canonical asymptotic §§17.152,159,165,168, this packet §§126,128,130–132,143–145, state §§28,66–68, and the [opposing-degree](../code/opposing-degree-mirror-child-unit-replay.cjs), [grouping](../code/rank-seven-small-child-grouping-replay.cjs) and [minimum-root quotient](../code/rank-seven-minimum-root-quotient-replay.cjs) replay dependencies (blobs `b3b7fd088152b16c4c7906efae4c02153c926c8c`, `5c1fae9ca9d3e20b749fdf1e37a7a4d9a8ea5e68`, `654f2c6792244c4f84aec9687989da51107e8ba0`). Section 132's mirror saturation is a real-scalar assertion, and canonical §17.165's strict positive-position prime grid is prior. **Strict synthesis:** their combination rules out mirror saturation entirely in nonbinomial canonical factors, yielding a uniform reflected-support obstruction, far stronger than the preceding separate antichain and four-term removals (§§130,144). A new mandatory upper-ideal deficit relation applies whenever an isolated minimum occurs. No new term-count or intrinsic complexity bound is claimed; no fixed target.

### Mirror saturation contradicts the prime grid

Let H=AB be a positive almost-unit product over the canonical prime reciprocal ring Z[1/p], with strict positive nonconstant monic factors. Write alpha=u/p^h, beta=v/p^k with h,k>0, u,v prime to p. All positive coefficients of A lie in p^(1−h) Z, and all positive coefficients of B in p^(1−k) Z, by canonical §17.165 (or directly the positive exponent penalty on the Newton line in §17.159). In particular **no positive coefficient of A equals alpha**, or of B equals beta; this is true also if the compared coefficient is zero.

Let s be the common least positive support position, and e,f the two degrees, both >s (neither factor binomial). Denote x=A_s, y=B_s, a=A_(e−s), b=B_(f−s). As in §132:
```
1=beta*x+alpha*y,
beta+a*y<=1,   alpha+b*x<=1.
```
Suppose the coefficient at e+f−s is occupied and no pair of positive tail deficits from the two factors sums to s. The only contributions there are a and b, so a+b=1. Consequently
```
1 <= x+y−xy(a+b) = 1−(1−x)(1−y) <= 1.
```
All inequalities must be equalities. Since 0<x,y<=1, x=1 or y=1. If x=1 the two equalities beta+alpha*y=1 and beta+a*y=1 imply a=alpha; if y=1 they imply b=beta. Both violate the strict coefficient grid because e−s,f−s>0. This elementary contradiction needs no bound on r, zero budget, numerator sizes, or number of factors before grouping. With one binomial the corresponding tail comparison may be at exponent zero; that case is **not** impossible and must retain the prior progression replacement.

More generally the same proof works at any common support monoid atom t distinct from both leading degrees, using the first-row equation at t (no positive-positive decomposition of an atom). In a pointed multivariate exponent group one can use generic positive integral projection preserving all relevant product fibers and a chosen exposed leading vertex; the scalar minimum version transfers immediately. No statement about arbitrary weighted trees without the prime grid follows.

For a useful residue-level refinement, set R=1−a−b when the tail row is occupied, and let δ_A=1−beta−a*y, δ_B=1−alpha−b*x. The exact identity is
```
x*y*R = (1−x)(1−y) + x*δ_A + y*δ_B.
```
Thus R must be strictly positive. If x=1, then δ_A=y(alpha−a)>0 with alpha−a a positive integer multiple of p^(-h) having p-unit numerator, hence δ_A>=y/p^h. This forces at least one *additional* positive contribution at exponent e beyond the top/constant term and the tail/first term. The scaled first row u*(p^k y)=p^h(p^k−v) also gives v_p(p^k y)=h, so k>=h; in the nonbinomial binary model equality would force y=1, alpha+beta=1 and equal depths/degrees, contrary to the first/top unit collision already proved. Hence a unit common first coefficient is on the strictly smaller-depth side. The symmetric statements hold for y=1. These are reusable scalar and degree-row obligations; earlier real-scalar arguments alone do not impose them.

### Uniform reflected-support exclusion and mandatory leaf relation

If any factor support is reflected about its top (only support symmetry, not coefficients), its top gap equals its first positive position s. At e+f−s the coefficient is occupied and there is no possible positive-positive tail-deficit pair summing s, because every positive deficit of the reflecting side is >=s. The above contradiction applies unless a factor is binomial. This excludes **every positive antichain child** (its subset-sum support is reflected), including arbitrary collisions and multiple minima. It also excludes all other reflected supports, including symmetric tetranomials; §144 remains valid as its broader real-scalar classification. Grouping complements preserves subunit prime depths, grid, raw support rank and budget by §143 (and saturated §60), so the same obstruction holds in exposed products of any arity. When z>=r the binomial case has the previously proved direct support comparison; in particular it is already excluded from the present rank-seven genuine case.

If an original minimum root is isolated in either positive subforest, omitting it from that full ideal gives a tail position at s, so the total top−s row is occupied. The mirror contradiction requires nonempty omitted sets U,V on both sides with
```
sum_(i in U) w_i + sum_(j in V) w_j = s.
```
Both are complements of ideals (upper sets); each has weight strictly less than s and therefore cannot contain a root, as every root weighs >=s. Thus both factors must have a nonroot leaf of weight<s, and the displayed relation is a **mandatory disjunctive linear equality** across the two forests. It is not necessary to know whether other leaves have weight s or whether other omitted sets collide. The original isolated minimum provides a strictly positive additional contribution at that tail row, so any term pair from these two upper sets is strict.

For each previously retained mode with an isolated minimum, enumerate every nonempty root-free upper set from both forests. In the §145 partial quotient identify the minimum coordinate s with the sum of the distinct coordinates of the selected two upper sets. This second partial quotient is an exact necessary relation; all further equalities remain possible. Recollect the formal raw products, preserve the raw unit masks and singleton exclusivity, and apply the same deficient-fiber bound to the new counts V,F. In this replay the second side uses the safe maximum root-containing eligible count (not requiring closure), and the first uses exact closed masks. Do not add §145's old interior deficit count after an extra quotient, since those visits could merge; instead take the minimum of the two independently valid caps. This prevents double-counting losses.

### Exact census and matched controls

The [executable replay](../code/strict-grid-mirror-and-leaf-deficit-replay.cjs) runs the exact prior §145 atlas, removes antichain-containing tuples, and branches only when an isolated minimum forces the new equality. All coefficients of labels are nonnegative and <=8 in the base16 encoding, so this encoding of the partial quotient is collision-free. It prints all remaining original modes plus each retained upper-set pair and cap.

| partition | prior shapes/modes | antichain shapes/modes removed | remaining shapes/modes after leaf screen |
|---|---:|---:|---:|
| 3+5 | 51 / 460 | 17 / 256 | 34 / 190 |
| 4+4 | 32 / 320 | 8 / 156 | 24 / 149 |
| total | 83 / 780 | 25 / 412 | 58 / 339 |

Of the368 modes surviving the reflected-factor theorem,280 force a leaf relation; the complete1,160 possible upper-set-pair branches lose176 to support<=44 under the relaxed quotient tests, closing29 more minimum modes. There are113,100 raw pair visits and15,204 exact first-side unit masks. Independently, exact p-grid rational controls at p=2,3,5 and small depths give847 first rows and10,150 mirror candidates, zero compatible nonconstant-tail mirrors;1,344 unit-first residual cases verify the strict p-unit slack. The proof is uniform, not inferred from those finite controls.

The prior global D>=23 and d_+>=7 remain unchanged. At the (16,7) equality allocation dimension one has only58 conservative shape tuples,339 minimum-root modes (including explicit upper-set branches where required); the higher-dimensional binary4+5 case remains separate. No unrestricted intrinsic integer-complexity claim.

## 147. Shared first fractional reverse deficit and collective unit-fiber closure (1 January 2027 UTC)

**Exact-state / cross-lane synthesis and existing-idea audit at `7d6704e9bd2e130454900b9890bce5764867cf26`.** Read THEORY.md, both indexes, canonical asymptotic §§17.152–165,168, saturated forest §§53,60–65, state §§66–69, this packet §§123,126,132,143–146, and [minimum quotient](../code/rank-seven-minimum-root-quotient-replay.cjs), [strict grid and leaf deficit](../code/strict-grid-mirror-and-leaf-deficit-replay.cjs), [formal coefficient state](../code/formal-coefficient-ranked-state-replay.cjs) dependencies at blobs `654f2c6792244c4f84aec9687989da51107e8ba0`, `de855202e7a7a25e6d5557090429760d99ac70eb`, `b5578082dd8638b444f8cde66931151f99338769`. Prior §146 derives the forced opposing leaf deficit; state §67 supplies disjunctive rank obligations, §69 the formal unit-lattice for supplied scalars. The new strict synthesis supplies a common *first fractional reverse deficit*, a family of known collected prefix units, and a deterministic equality closure which correctly treats collected unit coefficients differently from raw unit ideals. This additional exact finite census uses no guessed numerical weights or reciprocal depths. No fixed target.

### Common first fractional reverse deficit

Let H=AB be a positive almost-unit polynomial of strict positive subunit constant, monic factors A,B with strict constants. Put e=deg A,f=deg B and reverse both factors:
```
A*(Z)=Z^e A(1/Z), B*(Z)=Z^f B(1/Z).
```
Their constants are one, and every coefficient is in [0,1]. The reversed product H* has all coefficients zero or one through exponents <e+f, with strict fractional coefficient at e+f. Each reverse factor has a fractional coefficient (its original constant). Let δ_A,δ_B be their least positive positions with nonintegral coefficient. At δ=min(δ_A,δ_B), earlier positive contributions in both factors are integral. If just one factor has a fractional coefficient at δ, adding the integral terms cannot give integral H*_δ. Hence δ_A=δ_B=δ. Both fractional coefficients lie in (0,1), their sum must be a positive integer, and the product coefficient is at most one. Thus
```
A*_(δ)+B*_(δ)=1,
A*_u B*_v=0 whenever u,v>0 and u+v=δ.
```
Every occupied factor deficit below δ is unit. This proof works for arbitrary positive real coefficients, not just rational grids; no prior palindromic support hypothesis is used. With any number of factors the *earliest* fractional reverse position must be shared by at least two, the fractional coefficients at that position sum to one, and all other terms there vanish (the preceding integer part is nonnegative). It need not be the first fractional position of every individual factor when arity>2.

Now impose canonical prime reciprocal normalization. The common Newton slope λ=h/e=k/f, where h,k are reduced denominator depths, bounds the reduced depth of A*_(δ) and B*_(δ) by floor(λδ). The complementary fractional pair has the same reduced depth j>=1 (otherwise its sum cannot be integral), and has the exact form
```
A*_(δ)=u/p^j, B*_(δ)=(p^j−u)/p^j,
1<=u<p^j, p does not divide u, 1<=j<=floor(λδ).
```
In particular λδ>=1. This is a synchronized prime-digit state, independent of the unknown rest of the factors.

In a nonbinomial binary factorization the shared first fractional δ is **not the common minimum forward position s**: at δ=s the two reverse fractional coefficients sum to one with no complementary pair, precisely the impossible strict-grid mirror of §146. If an isolated minimum occurs, or more generally one has a positive tail coefficient at s, then δ<s. Indeed δ=s is impossible; δ>s would make the direct tail at s unit and all smaller tail coefficients integral. The mandatory complementary pair at s from §146 would then itself contribute one, contradicting the occupied direct tail. Thus an isolated minimum forces λs>1, and the first common fractional deficit lies strictly below s. Its raw omitted upper sets can contain no root. More generally δ cannot equal a common forward monoid atom distinct from both leading degrees, by the atom form of §146.

### Collective unit-fiber equality closure

Consider finite supplied formal factor support arrays, whose exponent labels lie in a rational vector space W of dimension d; let R≤W be an already known collision subspace, contained in the actual equality kernel. In a partial quotient labels may be identified, but additional actual equality is still allowed. Suppose certain collected factor positions are known to have coefficient one. No assertion is made that any individual raw contribution to such a position is unit.

For any tuple of these collected unit positions, the product contributes one at its sum. If another formal product tuple has equal sum modulo R, positivity forces every factor's actual position in that tuple to coincide individually with the unit tuple's position. Otherwise there is an additional strictly positive collected product contribution. Hence for every factor i add the individual difference between its two labels to R. This is a necessary equality, not merely a prohibited raw-fiber collision. It is the stronger appropriate closure when **collected** coefficients are unit, whereas an extra raw origin at a raw unit ideal would be impossible outright.

Repeat this operation until stable, recomputing equal sums in the larger quotient. It is monotone in R, and every nontrivial step raises dimension; at most d rank increases suffice. Every actual feasible equality space containing the input R contains the fixed point, by induction. Equivalently this is the unique smallest closed superspace, independent of order of eligible operations. Its construction is polynomial in the explicitly listed formal tuples/label dimension (not claimed polynomial in the size of an arbitrary compressed formula). It can be inserted as a deterministic propagation step before the branching rank-obligation algorithm of state §67. Any contradicted strict positive-weight inequality, mandatory distinct-position relation, or rank cap rejects the branch.

For the first fractional deficit δ, all supplied earlier occupied reverse positions in both factors are collected units, including their reverse constants. Enumerating a raw upper set U in A and V in B that represent δ imposes the exact equality of their weight sums. Every proper upper subset of U (respectively V) has smaller weight, hence its collected tail coefficient is one; empty omitted set gives the monic leading unit. Other earlier positions can be certified whenever their deficit difference from δ is a nonzero vector with nonnegative entries in the remaining positive-coordinate basis. These unit labels can be accumulated monotonically as the closure adds equalities. The first fractional position itself is excluded from the unit sets, and no positive-positive formal deficit pair may have the same sum as δ even in the partial quotient.

There are two further exact consequences for a supplied partial quotient and raw unit-mask relaxation.

* If a known collected prefix unit of B is multiplied by a candidate **raw** unit ideal of A, every raw pair at that formal sum must use that same A ideal. If a different A raw ideal mapped to the same actual A position, its positive contribution would make the A coefficient exceed one. If it mapped to a different position, a second collected product contribution would exceed one. Thus this exact compatibility test rejects the candidate raw A unit; the symmetric test applies to B. No injectivity of the other factor's formal fibers is presumed.
* A singleton formal factor-label at a known earlier integral reverse position which is not a candidate raw unit must receive another contribution from a different formal label at evaluation. If a factor currently has M' formal labels and D such designated deficient singleton prefix labels, its actual collected size is <=M'−ceil(D/2), the same counting argument as §123 localized to that factor. For each candidate A unit mask and compatible B common-root containing superset (safe relaxation of B's exact closed unit family), compute these factor-size caps m,n. With raw ideal counts M_A,M_B and raw-unit caps u,v, apply saturated §64:
```
p<=min(m−1,u+M_A−m), q<=min(n−1,v+M_B−n),
N_H<=min(floor((mn+pq+1)/2),mn−max(m,n)+1).
```
These bounds are nondecreasing in m,n over their admissible ranges: increasing m changes its unit cap by at most one, and n>=q, likewise on the other side. Thus it is safe to use their respective upper caps. Take the minimum with the separate partial-quotient singleton-fiber cap, not a sum of possible collision losses. This uses state information about the earlier integral tail without assuming coefficients individually given.

### Complete first-fractional branch census of the retained rank-seven modes

For each of §146's58 shape tuples and339 minimum-root modes, start with each of its surviving opposing leaf-deficit branches if forced (otherwise one initial quotient). Enumerate all nonempty complements of ideals on the two sides as the possible raw origins of δ. When an isolated minimum is present, δ<s so restrict both to root-free upper sets. Add equality of these two omitted weight sums. Use integer elimination with a positive pivot multiplier to retain an exact quotient map (the remaining coordinates have the actual original positive weights); a sign-definite nonzero equality or a projected weight with no positive coordinate is impossible. Likewise non-minimum root weights must remain strictly larger than s. A balanced radix encoding of integer projected forms, choosing radix greater than twice a bound on absolute subset-sum coordinates, is injective for all the enumerated subsets. This is not numerical sampling.

The [exact replay](../code/first-fractional-reverse-closure-replay.cjs) obtains its complete input by rerunning the pinned §146 atlas, then performs the above deterministic closure and prefix count screens. It emits all surviving min-root modes, leaf-deficit branches and first-fractional upper-set-pair branches for exact continuation. The result:

| partition | prior shapes / minimum modes | retained shapes / minimum modes | retained first-fractional branches |
|---|---:|---:|---:|
| 3+5 | 34 / 190 | 33 / 153 | 4,455 |
| 4+4 | 24 / 149 | 22 / 123 | 3,314 |
| total | 58 / 339 | 55 / 276 | 7,769 |

From1,072 initial leaf/mode quotients this gives13,181 complete first-fractional upper-set branches;5,412 fail these necessary tests. The unit-fiber closure rejects684 by sign-definite required equality and375 by positive-coordinate contradictions after a forced row. A further4,353 fail the support caps, of which384 use the additional factor-local prefix deficiency cap beyond the singleton-product cap. There are1,084,987 raw product visits,66,369 first-side closed-mask checks,122,170 marked prefix-deficiency visits,91,180 candidate raw-unit exclusions (counted across branches), and271 extra certified prefix labels. Prior-mode cap remains in force; neither retained branches nor their relaxed coefficient masks assert realizability. The univariate rank-seven frontier narrows to55 shape tuples and276 original minimum modes, with explicit additional obligations; higher-dimensional cases still separate. D>=23 unchanged.

**Independent exact reverse-prefix controls.** Exhausted13,689 pairs of finite rational reversed prefixes (denominator6, each has a fractional term). In the2,121 pairs whose product through the first fractional candidate is binary, equality of the first fractional positions and complement identity always hold;267 exact cross-term checks at that row are zero. The analytic proof is uniform; these controls and the branch atlas are valid general structural tests, not fixed exponent solving.

## 148. Common reverse denominator envelope and canonical essential deficit generators (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `b030ce2635892fb87b0b2b64d7d5faf261ff2f30`.** Inspected all763 active thread records across16 pages including19 ordinary project chats and one Work, zero supported sends. Read THEORY.md, both indexes, canonical asymptotic §§17.137,152,159,165,168, saturated forest §§53,60–65, state §§66–69 and this packet §§136–141,146–147. Canonical §17.165's forward common *min-plus* valuation-price support semigroup, §17.137's denominator-record antichains and §147's shared first fractional reverse deficit are prior. Strict extension: an exact common **reverse max-plus denominator-depth envelope** with a unique irredundant generator basis, synchronizing *every* new reverse denominator expense (not just first fractional coefficients or Newton slope records). The Newton-line input is the existing canonical specialization of classical [Guàrdia–Montes–Nart valuation geometry](https://arxiv.org/abs/0807.2620); the reverse envelope proof itself uses only truncated formal inversion over rational coefficients, not an intrinsic complexity claim. No fixed target.

### Common envelope from integral product prefix

Fix a prime p. Let P,Q be arbitrary rational polynomials of constant1, of degrees e,f (positivity is not needed for this part), whose product has p-integral coefficients through index max(e,f), including zero coefficients. For any rational c define d(c)=max(0,−v_p(c)), with d(0)=0. Write d_P(i)=d(P_i) and similarly d_Q. Ignore positive indices with depth zero. Introduce the at-most-length max-plus envelope
```
G_P(t)=max {sum d_P(i_j) : i_j>0, sum i_j<=t},
G_P(0)=0.
```
The empty word is permitted for every t; indices beyond degree are absent. The equivalent exact recurrence adds a zero-depth length-one filler and takes max over previous values G_P(t−1), G_P(t−i)+d_P(i). Thus this envelope is nondecreasing and superadditive by concatenation. It measures achievable depth with at-most reverse length, **not** actual coefficients or their residue support.

**Theorem. G_P(t)=G_Q(t) for every nonnegative integer t**, including lengths greater than the degree of the full product. Indeed let H=PQ. Formal inverse in Q[[Z]] gives Q=H/P; the coefficient at j<=f is a finite sum of terms H_l times signed ordered words of positive-index P coefficients of total length j−l. Each H_l is p-integral since l<=f. The depth of any term is at most the sum of the positive-part depths of the word, hence at most G_P(j); nonarchimedean addition cannot increase that maximum. So d_Q(j)<=G_P(j) for every generator of Q. For any Q word, superadditivity and monotonicity give sum d_Q(j)<=sum G_P(j)<=G_P(sum j)<=G_P(t). Thus G_Q<=G_P globally. Reverse P,Q to get equality. This theorem only needs product integrality through both factor degrees, not infinite integrality; in the canonical reversed almost-unit product the sole fractional coefficient is at full degree e+f, beyond either factor degree, so it applies automatically.

Distinguish this from §17.165: the forward scaled prime-unit constant inverse gives minimum positive scaled-coefficient prices at an exact exponent in a support monoid. The present reverse constant-one inverse instead gives a maximum positive denominator depth under a length allowance, and works even with signed rational factor coefficients. Neither equality is asserted for the ungrouped raw support or for arbitrary weighted operation costs.

### Unique essential reverse generators and synchronized residues

Scan generator positions i in increasing order. Let G_{<i} be the envelope of the smaller indices only (including the zero filler). The coefficient depth j=d_P(i) is **essential** exactly when j>G_{<i}(i). Otherwise its generator is dominated by a smaller-index word and can be omitted, since replacing every occurrence preserves or decreases length while increasing or preserving depth. Induction shows this leaves the envelope unchanged at all t. Conversely at an essential index i, no smaller generators attain G_P(i)=j and no larger generator can be used at length i; any equivalent nonnegative-depth catalogue must therefore contain a generator (i,j). This gives the unique smallest positive generator catalogue, with duplicate/lesser depths at the same index ignored. Common envelopes imply the two factors' essential positions and depths coincide exactly (induct on i). Extraction by ordinary knapsack DP is exact and pseudopolynomial in the length range; no polynomial-in-binary-exponent bound is assumed.

These records are stronger than a common Newton upper slope. For example the generator list (3,2),(5,3) has two essential positions even though the second ratio 3/5 is below the first 2/3: smaller lengths achieve depth only2 at length5. Running maxima of the depth/length ratio are synchronized as a corollary, but do not recover the essential catalogue.

At any common essential pair (i,j), let q=G_{<i}(i)<j. Every cross term P_l Q_(i−l) with 0<l<i has depth <=G_{<i}(l)+G_{<i}(i−l)<=q. The coefficient H_i is p-integral. Therefore the sum of the two single-factor coefficients has depth <=q. Write P_i=u/p^j,Q_i=v/p^j, with p-unit numerators (possibly signed in the general model). Then
```
u+v == 0 mod p^(j−q).
```
In the positive almost-unit model each numerator is positive and <p^j. At the first essential index q=0, their sum is exactly p^j, recovering §147's complement at the first fractional reverse deficit; later essential indices carry an exact multi-digit complementary constraint even when smaller fractional positions already participate in the row. The synchronized catalogue is a finite scalar state with no guessed depth maximum: necessary, not sufficient for positive factorization.

### Canonical prime-grid consequences and structural disjunction

In the reversed canonical factors A*,B* of degrees e,f and reduced depths h,k, let λ=h/e=k/f from §17.159. Every generator depth at deficit i is <=λ i, and the degree-endpoint depth is exactly h or k. The common essential envelope therefore obeys G(t)<=λt, with G(e)=h and G(f)=k. To attain either endpoint equality, an essential-generator word must use the entire length, with each used positive generator **on the Newton line** (depth=λ times deficit). Any positive slack or subedge generator would make the sum strictly less. Thus both degree lengths e,f belong to the additive semigroup generated by common essential edge deficits. They are therefore divisible by their gcd. At least one common essential generator attains slope λ. In particular all essential deficits are actual shared reverse support positions, not just weights reconstructed from a projected collision form.

If the sole common essential generator is the first fractional deficit (δ,j) of §147, then G(t)=j floor(t/δ). Endpoint equality forces
```
h = j floor(e/δ) <= j e/δ <= λe=h,
k = j floor(f/δ) <= j f/δ <= λf=k.
```
Hence δ divides both e and f, λδ=j, and h,k are the respective integer multiples of j. Otherwise there is a second *actual shared reverse tail deficit* strictly greater than δ at another essential index, with the synchronized depth and residue condition above. This gives an exact disjunctive structural obligation to add to the current shape atlas: either a single-generator degree-lattice mode, or an additional shared upper-set equality and prime-depth record. No further equality of uncollected supports is assumed. If the geometry is already known one may reject a candidate λ when the semigroup of its shared reverse deficits lying at integer λ depth cannot reach the required endpoint degrees (relaxing true essential depths to their slope caps is safe). This is stronger information than merely sharing the first fractional tail; it does not yet close the current 55-shape,276-mode frontier.

**Exact replay:** [reverse denominator envelope](../code/reverse-denominator-essential-generator-replay.cjs). 2,000 arbitrary signed prime-rational factor pairs reconstructed from integral prefixes by independent formal convolution,74,432 envelope comparisons and2,319 synchronized essential residue checks;1,727 positive canonical progression controls verify their one-generator slope case. A further1,000 arbitrary generator-price lists give1,307 indispensable-generator removal controls and23 essential positions that are not new slope maxima. All exact arithmetic. The proof covers arbitrary lengths, prime and depths; the finite tests are controls, not fixed numerical integer-complexity searches. The established D>=23 barrier is unchanged.

## 149. Omitted-frontier strictness propagation and compulsory internal collision branches (1 January 2027 UTC)

**Bounds / cross-lane synthesis and existing-idea audit at `408cae206006f2a18319d746aece761b76c84a79`.** Checked THEORY.md, both indexes, canonical asymptotic §§17.130,159,165,168, saturated §§42,53,64, state §§28,64,67,69, this packet §§123,132,145–148, and pinned [opposing-degree/child-unit](../code/opposing-degree-mirror-child-unit-replay.cjs), [formal coefficient state](../code/formal-coefficient-ranked-state-replay.cjs), [first fractional quotient](../code/first-fractional-reverse-closure-replay.cjs) replays (prior blobs `b3b7fd088152b16c4c7906efae4c02153c926c8c`, `b5578082dd8638b444f8cde66931151f99338769`, `169c23b63f521239ce2e14aefafbb3958390a148`). State §28 gives the exact laminar coefficient formula; §132 propagates a strict unary-child marginal for the two-chain/isolate special case, and §147 gives integral reverse prefix positions and a collected-unit closure. Strict synthesis: exact omitted-upper-set marginal factorization into boundary sibling groups, a uniform strictness propagation criterion for arbitrary forest shapes, and mandatory internal collisions at smaller strict raw omissions when their collected prefix coefficient is unit. This extends the unary marginal theorem to all upper sets and provides a finite new rank-seven branch sieve. No fixed target.

### Exact omitted-marginal formula

Work first in the positive arbitrary-real-primitive forest grammar of state §28. Write F for the full positive skeleton, c(I)>0 for each order ideal's formal coefficient after zero integration, with c(F)=1. The coefficient cap c(I)<=1 is an additional assumption when using strictness conclusions. Absorb singleton zero frontiers into positive marginal factors k_i; keep the nonsingleton laminar frontier clusters C within each sibling group with strengths λ_C>1. The prior formula is
```
c(I) = product_(i notin I) k_i * product_(C disjoint I) λ_C.
```
For any upper set U of the positive forest set d_U=c(F\U). Take an ideal I disjoint from U for which I∪U remains an ideal. Exact cancellation gives
```
c(I)/c(I∪U)
 = d_U * product_(C intersects U, C intersects F\U, C disjoint I) λ_C,
d_U = product_(i in U) k_i * product_(C subset U) λ_C.
```
In particular the ratio is >=d_U. The extra factors are precisely crossing sibling frontiers not already hit by the fixed ideal I; dropping them without a condition would be unsound. If the hierarchy is supplied, equality is equivalent to I hitting every crossing cluster.

For a coefficient-independent sufficient condition, let B(U) be the minimal vertices of the upper set (its omitted boundary). Require I to contain every parent of B(U) other than the virtual forest root, and every sibling of a boundary vertex outside U. Every crossing sibling frontier contains some such external sibling, because a parent already in U has all descendants in U. Thus all crossing frontiers are hit, I∪U is an ideal, and
```
c(I)=d_U c(I∪U).
```
With the coefficient cap, if d_U<1 every such ideal I is strictly subunit. This is a raw coefficient statement valid independently of geometric label collection. When U is a descendant-subtree of a unary child it recovers the earlier scalar child-marginal argument, but it also handles partial sibling groups and arbitrary nested descendants.

### Factorization by omitted boundary groups

Partition B(U) by common parent, allowing the virtual root. For each boundary group let U_j be the disjoint union of the complete descendant subtrees of its vertices (including the vertices). The U_j partition U. Any sibling cluster contained in U belongs entirely to one U_j: either its parent is within a descendant subtree, or its vertices belong to the same omitted boundary group. Positive-vertex factors also partition. Consequently the exact omission coefficient factorizes:
```
d_U = product_j d_(U_j).
```
Each individual d_(U_j)<=1 by the cap and normalization. So whenever d_U<1 at least one group has d_(U_j)<1. Branching over which group is strict is complete (more than one may really be strict). For any chosen strict group, propagate its own broader raw mask using the external sibling and parent condition, in addition to that of the full U. In a reciprocal prime grid the reduced denominator depth of the raw d_U also adds over these groups, since each positive factor is <=1 with reduced prime-power denominator; no analogous equality for a later *collected* coefficient is asserted.

### Transfer to first fractional reverse deficits

In §147 choose a raw omitted upper set U in A whose deficit is the first fractional collected reverse position δ. Since the collected coefficient is <1 and all raw terms are positive, d_U<1. The same holds on B with omitted set V. Apply both propagation statements and branch over a strict boundary group U_i of U and V_j of V.

If the chosen group U_i is a proper subset of U, its deficit is strictly smaller than δ. That *collected* reverse coefficient must be one by the first-fractional theorem, whereas its raw contribution d_(U_i) is strict. Thus there is necessarily another raw omitted upper set U' with the same deficit as U_i. The two omitted sets are incomparable (strict inclusion strictly increases a positive weight). When an isolated minimum forces δ<s, all such earlier sets are root-free as well. The same argument applies in B. This is a new internal collision disjunction associated with the selected boundary group, not only a generic count of deficient prefix visits. Add each proposed equality in the partial formal quotient before rerunning §147's exact collective unit closure, positivity and mask screens. If the selected strict group is the whole U, its deficit remains fractional and this extra collision requirement is **not** imposed.

### Exact refinement of the retained univariate rank-seven atlas

The new [frontier propagation replay](../code/omitted-frontier-strictness-replay.cjs) consumes the complete §147 atlas. For each selected strict omitted group it explicitly enumerates its forbidden raw units via the external sibling condition, then every incomparable alternate omitted set when required. No numerical exponent values are sampled. The prior quotient screen was factored into a callable interface accepting additional forbidden raw masks and necessary equality rows; its independent default execution is unchanged, reproducing the full earlier atlas and controls exactly. This reuses one equality/positivity implementation rather than copying or weakening it.

Across §147's7,769 retained first-fractional branches there are10,043 strict-group choices, designating26,304 additional forbidden raw-mask positions (counted across choices). The selected smaller-group collision clauses produce27,806 concrete alternative branches including 11,064 exclusions. The surviving counts are conservative because the second-side unit cap still allows an available common-root-containing superset rather than asserting an actual coefficient realization.

| partition | prior shapes / min modes | retained shapes / min modes | retained first-fractional branches |
|---|---:|---:|---:|
| 3+5 | 33 / 153 | 31 / 145 | 4,179 |
| 4+4 | 22 / 123 | 20 / 114 | 3,030 |
| total | 55 / 276 | 51 / 259 | 7,209 |

There are8,452 surviving strict-group choices and16,742 finer internal-collision alternatives; all are printed with their source masks/equality choices for further exact propagation. The number of distinct shape obligations drops by four, and560 complete previous first-fractional branches are closed. These refinements preserve **all** feasible geometries: the strict group exists by exact product factorization, and its alternative omitted set exists by earlier integral coefficient plus strict raw contribution. No fixed exponent solving. D>=23 is unchanged; no weighted-to-intrinsic transfer without canonical extraction.

**Independent exact controls.** 1,400 generated positive/zero raw forests with arbitrary rational primitives (including reciprocal-prime cases); compare direct formal coefficient expansion against34,283 omitted-boundary group products and91,845 saturated-sibling ratios. Among643 coefficient-capped forests,32,108 strict propagation checks pass;11,733 prime-grid reduced-depth addition checks match. All use exact rational arithmetic. The original §147 replay result is byte-equivalent as a structured JSON result before and after exporting its screen; the new optional constraints are exercised separately by the wrapper. The analytic ratio and partition proof is uniform beyond these finite fixtures.

## 150. Boundary-group raw denominator envelope and exact essential-record cancellation test (1 January 2027 UTC)

**Literature / cross-lane synthesis and existing-idea audit at `10deb7e433fbe350f3d6ed7a4eb51e26ac285dcd`.** Read THEORY.md, both indexes, canonical asymptotic §§17.130,137,152,159,165,168, saturated forest §§42,53,64, state §§28,64–69, and this packet §§146–149. Checked [reverse essential envelope](../code/reverse-denominator-essential-generator-replay.cjs), [omitted-frontier propagation](../code/omitted-frontier-strictness-replay.cjs) and [formal coefficient state](../code/formal-coefficient-ranked-state-replay.cjs) blobs `405ddc3258145add75dcb18d581e3549bc19498f`, `67e914b3986dbaa50fe38fcc6cfefd7f75b65a86`, `b5578082dd8638b444f8cde66931151f99338769`. Prior §17.137 is a raw primitive-antichain denominator record criterion for a unit profile *before* integrating zero shifts; §148 concerns the collected reverse max-plus envelope of factor coefficients; §149 factors an omitted-ideal coefficient by its boundary sibling groups. New strict synthesis: for arbitrary positive rational forest primitives after zero integration, the entire raw reverse max-plus envelope is generated only by single-boundary groups, all deepest terms at its essential records are such groups, and their leading-digit sum gives an exact no-envelope-loss criterion. A laminar max-depth/residue DP computes the criterion without expanding all positive ideals. Also obtain cross-factor cancellation certificates. Literature distinction: [Stanley's Two Poset Polytopes](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf) gives the order/antichain geometry and transfer map, not these coefficient valuations. [Guàrdia–Montes–Nart's Newton polygons](https://arxiv.org/abs/0807.2620) underlie the previously used slope constraints; the exact length envelope and boundary-group residue algorithm here are separate arithmetic claims. No fixed target or new intrinsic lower bound.

### Raw essential envelope reduces to single-boundary groups

Fix a prime p, a supplied positive forest skeleton with positive integral weights, and rational positive normalized primitive coefficients in the grammar of state §28. Let F denote its full positive skeleton, and for every omitted upper set U define
```
l(U)=sum_(i in U) w_i,
c_U=c(F\U)>0,
j(U)=−v_p(c_U), D(U)=max(0,j(U)).
```
The reverse formal support at l(U) is not yet collected; several U can share a deficit. Let D_R(l)=max_(U:l(U)=l) D(U) (zero when absent); let c_l=sum_(U:l(U)=l)c_U be the actual reverse coefficient and D_C(l)=max(0,−v_p(c_l)), again zero when absent. Define R(t),G(t) to be the at-most-length max-plus envelopes (§148) of D_R,D_C respectively. Then G<=R by nonarchimedean addition.

Call an omitted set a **single-boundary group** if its minimal vertices all have the same parent, including the virtual forest parent. Section 149's exact coefficient identity decomposes an arbitrary nonempty upper set into disjoint such groups U_j and gives
```
l(U)=sum_j l(U_j), c_U=product_j c_(U_j),
j(U)=sum_j j(U_j), D(U)<=sum_j D(U_j).
```
This is valid even for arbitrary positive rationals with some numerator valuations positive. In the capped prime-grid case all c_U<=1 with prime-power denominator, hence equality also holds for D. Every raw generator can therefore be replaced by a word of single-boundary groups of the same length and at least its depth. Conversely each group is itself an omitted upper set. **The raw envelope R is exactly the max-plus envelope generated by the single-boundary-group list.**

Now let (l,J) be an essential generator of R in §148's sense, J>R_{<l}(l). Every raw term at deficit l with depth J must be a single-boundary group: otherwise its decomposition into smaller positive lengths would give a word of depth >=J using only shorter group generators, contradicting essentiality. Thus not only some realizing raw term but *every deepest raw contribution at the essential record* is a single-boundary group. This is a localization of the highest digit, not a claim that the whole fiber has only such terms.

For capped prime-grid terms of depth J write c_U=n_U/p^J, n_U prime to p. More generally use the p-unit part mod p of each rational c_U. The leading residue sum
```
r_l = sum_(U:l(U)=l, D(U)=J) p^J c_U mod p
```
is computable using just the deepest single-boundary groups. Its nonvanishing is exactly equivalent to D_C(l)=J by the nonarchimedean sum. We retain a maximum-depth residue even if its sum is zero, since zero is precisely the cancellation event under test.

**Exact criterion.** R=G on all lengths iff r_l!=0 at every essential raw record (l,J). For necessity, if an essential record loses depth then at length l all shorter collected generators together have depth <=R_{<l}(l)<J and the collected generator at l also has depth<J, so G(l)<R(l). For sufficiency, survival makes every generator of the unique raw essential basis available to G, hence R<=G. Moreover the smallest failed essential record is exactly the first length t with R(t)>G(t). This follows from the identical basis through earlier surviving positions, and strict deficiency at the failed record. This condition is an exact comparison of envelopes, **not** a full unit-coefficient feasibility criterion. If all raw essential digits cancel some lower-depth collected generator can survive.

An elementary strict example is (1/2+X)^2 at p=2, two isolated roots of weight1. At reverse deficit1 two raw depth-one terms sum to the collected unit; its first essential raw record cancels. The raw envelope R(t)=t differs from the collected G(t)=2 floor(t/2), although they coincide again at deficit2. Thus comparing only maximum slope or the final constant depth misses the discrepancy.

There is also a useful necessary implication for a *collected* essential generator (l,J) of G. If one raw origin U of that position has D(U)>=J and multiple boundary groups, some smaller group U_j must have D(U_j)>G(l(U_j)). Otherwise superadditivity using only shorter collected positions would give D(U)<=G_{<l}(l)<J. Thus the multi-group origin of an essential collected generator forces an earlier raw/collected envelope discrepancy. It can be localized to the first failed essential single-boundary record by the theorem above.

### Laminar leading-residue DP for group generators

The single-boundary list has at most sum_(parents)(2^(number of positive children)-1) members, including the virtual forest parent. We can avoid listing these subsets. For each positive root i of a sibling group, let T_i be its complete descendant subtree, m_i=l(T_i), and a_i=c(F\T_i) be its single-subtree omission coefficient (obtainable by the exact state §28 formula). For any nonempty subset S of this sibling group, let U be the union of its subtrees. The state §28 frontier product gives
```
c_U = product_(i in S) a_i * product_(nonsingleton sibling clusters C subset S) λ_C,
l(U)=sum_(i in S)m_i.
```
Each contribution from within a child subtree is already in a_i; the only additional clusters are the sibling-level ones fully selected. Therefore the depth is an additive sum of signed valuation labels of selected root subtrees plus signed cluster bonuses for fully selected clusters. Unit residues multiply in the same way. Cluster strengths themselves may have positive valuation or denominator involving other primes; use the rational p-unit operation, and do not clip intermediate signed depths to zero.

Represent this laminar hierarchy as an inclusion tree of sibling clusters and singletons with a virtual whole-group top if needed. At each node store by (total length, all-selected flag) the maximum **signed** depth, count of attaining choices, and sum of their p-unit residues mod p. Leaf i has choices (0,false,depth0,residue1) and (m_i,true,−v_p(a_i),unit(a_i)). Convolve independent child states by adding lengths/depths, multiplying counts and p-unit residue sums, and ANDing the all-selected flag. On tied maximal depths add counts and residues. At an actual cluster C multiply by its strength's unit digit and add its signed valuation bonus only in all-selected states. No bonus at an artificial top. This is exact because subsequent cluster adjustments depend solely on the flag, and scalar multiplications of independent choices preserve maximum signed depth and its residue sum. A zero residue sum at a maximal state must never be discarded. Aggregate the two flags (omit the empty subset), and then aggregate all sibling groups by max signed depth at each length and residue/count addition on ties. Finally take positive-part depths for the raw envelope, extract essential records, and apply the exact test. At essential positive records all deepest raw terms occur in this aggregate, by the localization proof.

With total positive weight L and r positive vertices, the laminar tree has O(r) nodes across all sibling groups. Dense length-state convolution takes O(r L²) transitions, storing O(r L) entries, plus polynomial rational preprocessing to obtain subtree coefficients and cluster labels. Sparse length dictionaries also work exactly. Extracting envelope essentials may use ordinary unbounded knapsack DP over length L. These are pseudopolynomial bounds in numerical weights, not in arbitrary binary exponent length. Counts have O(r) bits; leading residues are modulo p. No expansion of all formal ideals is required for this leading-digit criterion.

### Relative digits above the smaller-group envelope

The same DP can simultaneously carry a separate **exact sum of all subset coefficients** in each (length,all-selected) state (ordinary rational sum/product rather than max-depth tie sum). Multiply by the cluster strength only in the all-selected branch, aggregate sibling groups by addition, and call the resulting single-boundary-group coefficient sum at length l the rational Z_l. This sum is not generally the full reverse coefficient. Let q_l=R_{<l}(l) be the maximum raw word depth using strictly smaller lengths. Every multi-boundary-group omitted set at l has raw depth <=q_l by the exact omitted partition. The sum of all those terms therefore also has depth <=q_l. Consequently
```
if d(Z_l)>q_l: D_C(l)=d(Z_l),
otherwise:      0<=D_C(l)<=q_l.
```
For a raw essential record of depth J>q_l, all digits of p^J c_l modulo p^(J−q_l) agree with p^J Z_l (using p-unit denominators invertibly). This recovers the exact lower surviving depth whenever that residue is nonzero, even if the first leading digit cancels. For two isolated root omissions at the same length with scalar coefficients 1/9 and2/9, the leading depth-two digit cancels in radix3, but the group sum 1/3 recovers depth1 above q_l=0. Thus no full collected coefficient expansion is needed to recover this partial digit strip.

Use these lower/upper depth bounds at every length up to total weight and take their respective max-plus envelopes L(t),U(t), with the standard zero filler. Then L<=G<=U, even at nonessential lengths. In actual canonical factor pairs where the collected envelopes are equal, evidence L_A(t)>U_B(t) or its symmetric counterpart rejects the pair. This strictly refines the leading-digit comparison and requires only the same finite group state. Exact rational sum bit sizes are polynomial in the encoded scalar lengths and number of forest nodes (each subset product uses each scalar at most once and there are at most 2^r subset terms); the numerical-length DP remains pseudopolynomial.

### Cross-factor raw cancellation certificates

In canonical almost-unit factor pairs, §148 proves G_A=G_B for the collected reverse envelopes. Let R_A,R_B instead be the raw group-generated envelopes just computed. If (l,J) is an essential raw record of A with J>R_B(l), it **must cancel** (zero leading digit): otherwise G_A(l)=J>R_B(l)>=G_B(l). At the first length where the two raw envelopes disagree, the larger side necessarily has a new essential raw record (their earlier essential bases coincide), hence that larger record must cancel among its deepest single-boundary terms.

If a positive pair (l,J) is an essential raw record in *both* factors, their binary leading survival statuses must match. At that length an uncancelled side has G(l)=J. A cancelled side has smaller collected depth and its earlier raw envelope at length l is <J, so it necessarily has G(l)<J. Common collected envelopes forbid this difference. This is a synchronized **raw leading-digit cancellation certificate** that can be tested before solving full factor coefficient arrays. It compares only essential records, not all raw depths, and does not assert that surviving lower digits coincide after cancellation. When the two raw envelopes happen to be exact for their collected factors, they must of course coincide. This transfer requires canonical almost-unit factorization and actual supplied scalar primitives; arbitrary declared-weight trees do not automatically satisfy the common-collected-envelope hypothesis.

**Exact replay:** [boundary-group denominator envelope](../code/boundary-group-denominator-envelope-replay.cjs). Direct positive polynomial/forest expansion on1,600 general rational forests (636 coefficient-capped),38,441 formal supports,16,889 single-boundary omissions,3,971 group tables and30,142 DP transitions. All13,726 lengthwise maximal group depth/count/residue comparisons match, and1,472 essential raw records have precisely their deepest contributions in single-boundary groups.20 essential cancellations give precisely20 first mismatches (11 in capped models);1,580 models have exact envelope survival.11 multi-group origins of essential collected records all have a smaller discrepant group. Also13,726 exact group-sum checks,37,353 relative-digit interval checks,1,464 exact depths above the smaller-group envelope (12 with partially recovered depth after leading cancellation), and38,953 lower/upper envelope comparisons all match direct expansion. Independently1,000 abstract positive raw refinements of valid canonical progression factor pairs, using controlled p-fold equal coefficient splits (not asserted forest realizations), give772 larger-side essential cancellation tests,355 shared survival checks and751 first raw mismatch certificates, all exact. These are structural algebraic controls; the proof is uniform and no fixed target is involved. The current rank-seven numerical shape atlas and D>=23 are unchanged.


**Continuation:** [Rank-seven frontier, §§151 onward](rank-seven-frontier-continuation.md). This packet preserves the original proofs and anchors through §150.
