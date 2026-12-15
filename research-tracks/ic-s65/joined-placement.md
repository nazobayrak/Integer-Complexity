# S65 follow-up: joined prefix/magnitude on an explicit h=1 placement

Pinned joined screen: arithmetic-trees/residue-joined-prefix-carry-fold/README.md at 02b6af066db74688f4303ec1e7fdf61af35cd2fc. Prior S65 at 19e77f2c730a93666b7278eee40652a45c058594. No old h=0 exclusion is counted here.

## Small-label progression

Re-executed pinned eight-two preliminary census and general H histogram recurrence (before specialized forest filters). Additional relaxed odd-target digit ceilings: (2^5*5,a=5,h=1) 261; (2^5*7,a=5,h=1) 259; (2^6*7,a=5,h=1) 263. All below 291. The (2^6*5,a=5,h=1) label gives relaxed ceiling 331 and is the first still-possible label by atom-value sum among the checked smaller rows; this is not a surviving actual placement. For the special shape consisting of five top unit-addition factors and a nonunit sum of two monomials, exhaustive allocation of six twos and one five to the seven coefficient slots, no exterior coefficient, under odd parity, gives maximum digit mass 285. This special shape restriction does not close the label.

## Matched placement

ID S65-h1-a5-u7-p5-PROD5-SUM-20: P=product_{i=0..4}(1+2*3^e_i)*(3^e_5+20*3^e_6).
Five separate atoms 2 in the unit factors; two separate atoms 2 and one atom 5 in 20=2*2*5. All leaves and exponent slots disjoint; no reuse. Each unit sum consumes one literal one; the nonunit addition consumes none beyond its two children. Cost of the specified expression is exactly 7*2+5+5+3 sum(e)=24+3 sum(e), with e_5>=1, e_6>=0 (zero exponent omitted). The five unit factors exceed 45 iff e_i>=3. The nonunit sum has odd first child and even second child, both >1, and every exterior factor is odd. The full shape is legal for exponents satisfying these conditions and the nonunit cutoff >45. The screen relaxes the latter cutoff until the phase is frozen. No exterior multiplier consumed: Q=N, B=floor((608-24)/3)=194. Coefficient digit mass 327 >=291. Label occurs in inherited preliminary census. This placement is not asserted to survive compulsory factor divisibility or to be globally smallest.

## Replay

Run node joined-placement.js. The two top blocks have disjoint slots. Enumerate exact prefix representatives separately, bucket right block residues, join on product residue, check least cost, and compare sorted complete phase IDs against raw Cartesian enumeration. Expand all 64 monomials, subtract exact low-prefix contribution A, and bound digit sum of (N-A)/3^H by remaining coefficient digit mass D. Use exact positive-polynomial vertex maximum within the same phase and same B. Frozen nonunit cutoff is separately recorded.

H=3: 1 left, 12 right, one joined ID (3,3,3,3,3,1,0). A=23, D=322, residual digit sum 286; carry passes; magnitude fails; frozen nonunit value 23 fails cutoff.
H=4: 32 left, 20 right, eleven joined IDs: last two coordinates (1,0); first five either all 4 or exactly three 3s and two 4s. All carry pass; all magnitude fail; all frozen cutoff fail. All IDs and exact maxima emitted by replay. No surviving phase. H=3 alone suffices. No claimed gain over divisibility, cutoff, or standalone larger modulus; this is a checked application to a new h=1 shape, not a smallest-placement census. 

## Outstanding

The first relaxed label 2^6*5 still needs complete h=1 normalized shape enumeration, including nested distinguished addition, exact atom placement, cutoff and cost. No claim of smallest actual survivor. No global 609 claim. All changes confined to research-tracks/ic-s65.
