# Fixed-ray optimality versus ordinal exception bounds

Arithmetic Literature Review, 2026-12-14 UTC. Scope: the three zero-offset five-factor rays, not a new density-one lower constant.

## Primary-source audit

- [Altman, Representing Numbers of Bounded Defect, Theorem 4.9 and the Corollary Theorem 1.5](https://arxiv.org/pdf/1603.06122#page=29) give the finite cover and its degree cutoff used by the project. The theorem does not identify which parameters on a specified ray admit a cheaper representation.
- [Altman–Arias de Reyna, Stability and Self-Similarity, Definition 3.1 and Proposition 4.3](https://arxiv.org/pdf/2111.00671#page=22) define substantiality by matching the polynomial cost to the stable cost of its leading coefficient plus its degree, and bound the order type of exceptional defects for a degree-d substantial polynomial by strictly less than omega^d. The unweighted product of five independent (1+x_i) is substantial: one unit per factor gives polynomial cost at most 5, its leading coefficient 1 has stable cost 0, and the lower bound in Proposition 2.29 gives cost at least 5. Along a fixed positive ray its construction defects form a strictly increasing sequence tending to 5, of order type omega. Consequently even the *whole* ray could fit within the ordinal bound as a set of putative exceptions. This is a logical limitation of the bound, not an example of an actual exceptional ray. The [degree-one Theorem 1.18](https://arxiv.org/pdf/2111.00671#page=6) is stronger in its own scope; choosing all exponents proportional to one integer is not sufficient to turn the resulting degree-eight substitution into a low-defect affine polynomial. The paper lists a future project on stronger higher-degree exception bounds as reference [9]; the limited title search did not establish whether another version proves these rays. No priority inference.
- [Theorem 4.4 of the same paper](https://arxiv.org/pdf/2111.00671#page=23), applied to q=3 and k=5, already gives order 5 at the limit defect 5, including in the stable cost congruence class 2 mod 3. What the project adds is specified, exactly computed stable families approaching that limit. It does not establish the order of that limit for the first time.
- [He, Improved Algorithms for Integer Complexity, §§2–3 and Appendix A.1](https://arxiv.org/pdf/2308.10301#page=9) concerns general all-/single-target computation and bounded searches: pure powers through 2^126, 2^i3^j5^k through 10^36 with k≤5, and 2^i+1 through 2^121+1. Neither those bounded tests nor a per-input exact algorithm yields the uniform eventual identity for the present infinite ternary product rays. The reverse implication also fails: the project formula is not a general-purpose search algorithm.

## Exact interleaving of the three project realizations of the limit 5

The [pinned two-ray proof](https://github.com/nazobayrak/Integer-Complexity/blob/758cea45ae68a5349ea4918c5d1f8ed1930a4f51/integer-complexity/general-arithmetic-theory-five-factors-nine-point-rays-2026-12-14.md) and [quartic completion](https://github.com/nazobayrak/Integer-Complexity/blob/8406fcca59275d6b87b0ccb3f56d62e643bfa9e0/integer-complexity/general-arithmetic-theory-five-factors-quartic-nine-point-ray-2026-12-14.md) give cost 24a+5 and stability above the inherited cover threshold. Index the weight patterns by the number j of unit weights: j=4,3,2. For x=3^(−a), let

    F4(x)=(1+x)^4(1+x^4),
    F3(x)=(1+x)^3(1+x²)(1+x³),
    F2(x)=(1+x)^2(1+x²)^3.

The defect at the corresponding value is D_j(a)=5−3 log_3 F_j(x) whenever the project formula applies; for other a this is only its construction defect. Within one block, F4>F3>F2: after factoring out the common positive factors, the two differences are x(1−x)(1−x²) and x(1−x)². Across blocks, F2(x)>F4(x/3) for 0<x≤1/3. In fact A=(1+x/3)^2≤1+3x/4≤5/4 and x^4/81≤x/2187, so A(1+x^4/81)<1+x. Since A≥1, this yields F4(x/3)=A²(1+x^4/81)<(1+x)²≤F2(x). Thus

    D_4(a) < D_3(a) < D_2(a) < D_4(a+1) < 5.

The strict sequence holds for construction defects at all a≥1 and for actual stable defects above the proved cutoff. These are distinct interleaved points, not asserted to be consecutive within the full stable defect set. The approach rates from below are (3j/ln 3)·3^(−a)+O(3^(−2a)), by expanding F_j=1+jx+O(x²). The interleaving is not needed for the rank theorem, which is already in the literature.

Exact arithmetic regression, 384 comparisons at 1≤a≤128, tests normalized product ordering by integer cross multiplication (not actual optimality below the cutoff):

~~~js
console.log((function run(){const W=[[1,1,1,1,4],[1,1,1,2,3],[1,1,2,2,2]];function N(a,w){return w.reduce((n,v)=>n*(1n+3n**(a*BigInt(v))),1n)}let comparisons=0;for(let a=1n;a<=128n;a++){const [n4,n3,n2]=W.map(w=>N(a,w));if(!(n4>n3&&n3>n2&&3n**8n*n2>N(a+1n,W[0])))throw Error(String(a));comparisons+=3;}return comparisons;})());
~~~

Drive comparison: checked the canonical proof register and Git migration ledger (blob 615ae343e8dcd4350936e1165a7af0e74a7a3cb4); no verified duplicate of this analysis. The prior density-one note remains unchanged. No files edited on Drive. Next focused question: identify any published higher-degree exception bound along prescribed dependent exponents, as opposed to box counts or ordinal bounds.
