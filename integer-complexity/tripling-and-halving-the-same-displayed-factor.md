# A finite range of ternary defects forced by binary descent

Let C count ones and let δ(x)=C(x)−3 log₃ x, η=2−3 log₃ 2. Suppose a least pure-power counterexample has an optimal display 1+3(E+1)=2^k of length 2k−s. Then E has exactly two factors of two for k>2.

Regroup a displayed top product as E=3^b F S, where the b ternary factors are available at their canonical cost, and S may be omitted. Optimality ensures that the grouped F costs C(F). Take j=1 or 2 with 2^j dividing F, and set z=F/2^j>1. Then for every 0≤t≤b+1,
$$
δ(3^t z)≥δ(F)+s−jη+2−C(2^{2-j}).
$$

Indeed 2^(k−j) can be displayed as (3^t z)3^(b+1−t)S+2^(2−j). A zero exponent calls for omitting its factor. Comparing its cost with 2(k−j), the minimum by minimality, yields
$$
 C(F)+3t−C(3^t z)≤2j−s−2+C(2^{2-j}).
$$
The left side is 3j log₃ 2+δ(F)−δ(3^t z), proving the bound. Because defect is nonincreasing under tripling, the final t gives the strongest defect test. No later saving revealed by stabilization is available unless that many threes can actually be allocated.

For j=2 and s≥1, already δ(z)≥2−2η. Therefore a displayed subproduct F carrying both twos cannot equal 4(2^m 3^a+1), for a≥0 and 1≤m≤7. The explicit formula for z gives δ(z)<1+mη≤1+7η<2−2η (the last inequality follows from η<1/9, equivalently 2^27>3^17). This exclusion allows other odd displayed factors outside F. If z divides E/4 then also 3z divides 2^(k−2)−1, so the multiplicative order of 2 modulo 3z must divide k−2. The order condition concerns numerical divisibility, whereas the defect test uses a displayed factorization.

[Earlier doubling and stabilization notes](</workspace/Research guide.md:70>)
