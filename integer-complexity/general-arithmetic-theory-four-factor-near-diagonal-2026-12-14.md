# Four ternary factors: uniform stable optimality near the diagonal

General Arithmetic Theory | 2026-12-14 UTC.

Let k_i be four positive integers, a=min k_i, and W=max k_i−a. There is an effectively obtainable constant L>=1 such that whenever **a>16W+64L**,
`C(3^r product_(i=1)^4(1+3^k_i)) = 3(r+sum_i k_i)+4` for every r>=0.
In particular the four offsets may grow with a. This is a uniform region, not merely a separate eventual theorem on every fixed translated diagonal. No numerical value for L is claimed. This does not cover all comparable four-tuples.

## Band lift with variable widths

Write k_i=a+w_i, 0<=w_i<=W. The straightforward construction gives the upper bound. If there is a saving, the real defect is strictly below three because the target exceeds 3^(r+sum k_i). By [Altman, Theorem 4.9](https://arxiv.org/pdf/1603.06122#page=28), use a fixed finite degree-at-most-three leader cover, with an exterior ternary exponent j. A value which is not a leader reduces to one by removing threes at exact cost three, without changing defect. The positive cover polynomial g has at most eight monomials. Choose L with 3^(L+1)>max(16,max_g g(1,...,1)); it depends on the cover, not on the exponents.

The target starts, before collecting coefficients, belong to five nonempty bands `[r+sa, r+sa+sW]`, s=0,...,4. Write the candidate starts as j+sum_(i in I) u_i for supports I of g, with all u_i>=0. As in the [fixed-ray argument](general-arithmetic-theory-dense-ternary-rays-2026-12-14.md), cut the combined starts at every gap greater than L. Equality of total values implies equality on each resulting cluster: cutting before exponent q, each prefix is strictly smaller than 3^q because all coefficients are positive and their sum is bounded, and comparing modulo 3^q forces the prefixes equal. Every cluster contains both target and candidate starts. A cluster cannot bridge two target bands: their distance exceeds 9L, and there are just eight candidate starts. Each candidate start lies within H=8L of a target start from its band, since consecutive candidate-only steps of connectivity number at most eight. The least candidate start j is in band zero, which has the single target start r, so |j-r|<=H.

For each variable i of g, choose two supports differing only at i: its strict ancestor set and that set with i added, in the rooted forest of low-defect nesting. Their starts must lie within offsets in [-H,4W+H] of their assigned multiples r+s a. Subtract them to express u_i=q_i a+h_i with |h_i|<=4W+2H and q_i>=0, since u_i>=0 and a>4W+2H. For a monomial with support I labeled s, the distance between a(sum_(i in I) q_i) and a s is bounded above by
`H+3(4W+2H)+(4W+H)=16W+8H<a`.
Thus the label is the sum of its q_i. Sum exact cluster equalities within each band and divide by 3^(r+s a). This gives the polynomial identity
`F(z)=product_i(1+c_i z)=3^(j-r) g(3^h_i z^q_i : i), c_i=3^w_i>0.`
Large coefficients c_i present no issue: clustering used the separated target starts before collecting them, not a bound on c_i by an absolute constant.

## Real-root obstruction

All roots of F are negative real. A factor in Q[z] with nonnegative coefficients dividing F has, after scaling by its positive end coefficient, all strictly positive coefficients from degree zero through its degree: it is a product of positive affine terms. Hence its degree is at most its support size minus one.

There must be at least five univariate monomials, requiring three variables in g. Forest supports choose an arbitrary subset of incomparable roots, with each child requiring all its ancestors. This support rule follows recursively from disjoint multiplication and from the nesting operation g*x+c. If the three variables are pairwise independent, g is a product of three affine factors, each with specialized degree at most one. If there is just one ancestor relation, g is a product of a nested quadratic with at most three monomials and an independent affine factor with at most two. Their specialized degrees sum to at most three by the separate negative-root constraints. A three-element chain has only four supports regardless of the chosen exponents. The only possible shape left is one root with two children, giving a constant plus an outer power times a product of two positive binomials.

For the last shape, having five distinct powers requires all three exponents positive and the two child exponents distinct (when the outer exponent is zero, its existing constant merges with the added constant). The total constant term is 1; the first positive power of F−1 is z, so the outer exponent must be one. The four consecutive powers in (F−1)/z force the child exponents to be 1 and 2. Their product would obey e_1 e_4=e_2 e_3 for the elementary symmetric coefficients e_i(c_1,...,c_4). But
`e_2 e_3=e_4*(sum_(i<j) c_i c_j)*(sum_l 1/c_l)>3 e_1 e_4`.
To see the strict inequality, the terms with l=i or j in each pair add to c_i+c_j, giving 3 e_1 total; all remaining terms are positive. This is a contradiction even when some c_i coincide.

The proof extends the previously checked equal-weight ray; it does not require cyclotomic roots and it does not assert a new low-defect cover. An exact coefficient replay checked the displayed strict inequality over all 1,296 ordered offset quadruples in [0,5]^4, with minimum positive difference 12. That check is independent of and not needed for the argument.

~~~js
const assert=x=>{if(!x)throw Error("check");};let n=0,lo=null;
for(let a=0;a<=5;a++)for(let b=0;b<=5;b++)for(let c=0;c<=5;c++)for(let d=0;d<=5;d++){
 let e=[1n];for(const u of [a,b,c,d]){const z=3n**BigInt(u),f=Array(e.length+1).fill(0n);for(let j=0;j<e.length;j++){f[j]+=e[j];f[j+1]+=z*e[j];}e=f;}
 const x=e[2]*e[3]-3n*e[1]*e[4];assert(x>0n);if(lo===null||x<lo)lo=x;n++;
}
return {n,minGap:lo.toString()};
~~~

Checked the current inverse-formula chat, the fixed-ray and dominant-exponent Git notes, the Drive register, and the private migration ledger. This is a new exact region, not a duplicate migration packet. No Drive changes. Next: extend the band obstructions to other coarse exponent ratios with nontrivial coefficient weights, or cover the intermediate gap between this near-diagonal region and the dominant-factor regime.
