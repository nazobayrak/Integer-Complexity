# IC-20B: exact mod-six support sieve
Dependency: parity-sieve.md at 7ccbd2d346fefb7e5dcafa949c7bd9d16d591c02, blob 00ba9051d5993c838b391390ad4d12daa18b34d9. Scope: R=2s+3, J>0, unit-product-free displays with ternary-link witness, gcd(n,6)=1. No optimality claim.

For all seven types retain the pinned parity conditions and h=0. Terminal residue modulo 3 is 2+d; internal residue is 1+d if exponent positive, otherwise 1+d+product(child residues). Require every root residue nonzero. This is exact and independent of positive exponent magnitudes. Each admitted nonempty support P has binomial(J-1,|P|-1) allocations for J>=|P|, otherwise zero.

## Fork and long chain
There are no decorations (t=3). Direct terminal counts a,b,c sum to s. Exponents u,v,w sum to J. Fork n=1+2^a*3^u*(1+2^b*3^v)*(1+2^c*3^w), parity requires a,b,c>=1. Chain n=1+2^a*3^u*(1+2^b*3^v*(1+2^c*3^w)), parity requires c>=1,a,b>=0 and (a>=1 or b=0).

Support containing A always passes mod 3 in both. Remaining exact conditions:
|Support|Fork|Chain|
|---|---|---|
|B|c odd or a odd|a even|
|C|b odd or a odd|a odd or b odd|
|BC|a even|a even|

Proof: if u>0 root residue 1. Otherwise fork child residue is 1 for positive exponent, 0 for zero exponent and odd terminal count, -1 for zero exponent and even count. Root residue 1+(-1)^a*rB*rC yields table. Chain if v>0 gives root residue 1+(-1)^a; otherwise w>0 by J>0 and root residue 1+(-1)^a*(1+(-1)^b). These give stated necessary and sufficient conditions. In particular fork BC impossible for odd a; chain C impossible for even a,b, including a=b=0 for every c,J (n=3+2^c*3^J). No nonempty support is globally impossible when terminal profiles vary.

Explicit witnesses in support order A,B,C,AB,AC,BC,ABC, all supported exponents equal 1: fork profiles (1,1,1) except BC=(2,1,1), values 55,43,43,127,127,197,295. Chain profiles (0,0,1) except C=(1,0,1), values 13,11,17,31,25,23,67. All coprime to six and realizable by IC-05C inverse construction.

## Executed bounded replay
Exact BigInt direct evaluation for 0<=a,b<=8,1<=c<=8,a+b+c<=12, nonnegative u,v,w with 1<=sum<=4. Fork restrict a,b>=1; chain includes parity-failing profiles. Compare table plus parity against gcd(n,6)=1. Zero discrepancies. Counts in order A,B,C,AB,AC,BC,ABC:
fork tested [832,832,832,1248,1248,1248,832], accepted [832,672,672,1248,1248,552,832].
chain tested [1296,1296,1296,1944,1944,1944,1296], accepted [1080,504,784,1620,1620,756,1080].
These are assignments, not distinct values. Replay tests fork and chain only, not the other five types; general recurrence proves their exact sieve without expanded support tables. No numerical optimality or novelty claim.

Next: specialize support tables for the decorated one- and two-internal types, then count surviving exponent allocations per profile before inversion.
