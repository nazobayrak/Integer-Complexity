# Using the top odd ranks at an odd–odd mixed-power root

Arithmetic Structure and Proofs | 2026-12-14 UTC.

**Result.** Suppose a divisibility-minimal saving target N=2^a3^b, a≥1 and b≥0, has an optimal split N=A+B with 1<A≤B both odd, and has no optimal even–even root. Then **a≥77**, uniformly in b. This improves the **a≥72** symbolic restriction in [IC-01B](../research-tracks/ic-01b/sharp-odd-nonmaximizer.md) under the same hypotheses. It excludes 72, 74, 75 and 76 in addition to the earlier exclusion of 73. It is not a new mixed-power equality window or an exclusion of the unit-exterior or even-root branches.

## High odd ranks and provenance

The first three odd values at budget 3q in the range used here are 3^q, 7·3^(q−2), 19·3^(q−3). Filter [Altman, The Integer Defect, Theorem 1.12 / Table 1](https://msp.org/cnt/2019/8-3/moscow-v8-n3-p01-p.pdf#page=6), whose ranks 0,3,5 give exactly these odd values for q≥4. All intervening global ranks are even. The first three odd values at 3q+2 are 5·3^(q−1), 13·3^(q−2), 37·3^(q−3) for q≥6, by Table 2, ranks 2,6,10; the intervening ranks have even integer values. These are consequences of the published unrestricted rankings. In particular the second-odd-value formula for 3q+2 requested by IC-01B is already recoverable in the range q≥6. No original numerical rank is claimed for these two residue classes.

At budget 3q+1, the maximum odd value is 3^q by IC-01B. Its second largest odd value is **25·3^(q−3)** for q≥3. This one is below E(3q)=3^q and does not come by filtering Altman's above-previous-budget ranks. Construct it by forming two separate copies of 5 with five ones each, then multiplying by q−3 canonical threes. The cost is 10+3(q−3)=3q+1.

To prove this second-ranked upper bound, work with exact budgets by padding with literal-one multiplications before considering the root. For product rows, both children are odd. A (0,1) budget split can reach 3^q only if both children reach their odd maxima. If the residue-0 child falls short, the IC-01B nonmaximizer bound makes its ratio ≤7/9; this also holds at its smallest budget 3, where its only smaller odd value is 1. If the residue-1 child falls short, induction gives its ratio ≤25/27. At budgets 1,4,7 the nonmaximal odd list is respectively empty, bounded by 1, and bounded by 7, so the ratio is safe also at these boundaries. For a (2,2) split, use the two odd maxima bounded by 5·3^(u−1) and 5·3^(v−1), with u+v=q−1. If u or v is zero, the actual odd maximum at budget 2 is 1, so the bound still applies. Their product is at most 25·3^(q−3).

At an additive root with a unit-budget child, the other child must be even. Its budget is 3q and its unrestricted maximum 3^q is odd. [Rawsthorne's bound, Theorem 1.10 in Altman](https://msp.org/cnt/2019/8-3/moscow-v8-n3-p01-p.pdf#page=5) therefore bounds the even child by 8·3^(q−2). Adding one gives at most 25·3^(q−3) for q≥3. If both child budgets are ≥2, convexity and Selfridge give at most 3^(2/3)+3^(q−1/3), which is <3+(7/10)3^q< (25/27)3^q for q≥3. This closes the induction.

## Root exclusion

Optimality and the no-even-regrouping condition imply C(A)≥6: any optimal additive display for the nonunit odd A can be regrouped against B into an optimal even–even root, so an optimal A must be a nontrivial product of two odd integers ≥3. Thus C(B)≤2a+3b−7. The [odd-child size exclusion](../research-tracks/ic-01b/exact-odd-child-budget.md) gives
`3^b(2^a−2^ceil(a/2)) < B < 3^b·2^a`.
The earlier ordinary-growth bound excludes 10≤a≤67, and the saving itself forces a≥10 by Selfridge.

Write 2a−7=3q+r and use the exact odd ranks at 3(q+b)+r. All the rank formulas used here scale by 3^b, so a finite comparison of the ranks at 3q+r with the open interval above at b=0 suffices for **every** b. It is important to test rank gaps rather than just the top bound.

| a | Large-child budget before the 3b shift | Leading odd ranks above the entire interval | First odd rank below the interval, before scaling |
|---:|---:|---:|---|
| 68 | 129 | 1 | 7·3^41 |
| 69 | 131 | 0 | 5·3^42 |
| 70 | 133 | 0 | 3^44 |
| 71 | 135 | 1 | 7·3^43 |
| 72 | 137 | 1 | 13·3^43 |
| 73 | 139 | 0 | 3^46 |
| 74 | 141 | 2 | 19·3^44 |
| 75 | 143 | 2 | 37·3^44 |
| 76 | 145 | 1 | 25·3^45 |

At a=76 the exact second odd rank for 3q+1 is what is needed: the first overshoots and the second undershoots. The next unresolved exponent in this comparison is 77; no claim of a tight or realizable counterexample.

Finite arithmetic was executed with exact integers. The checks at b=0,1,37 are corroboration; uniformity in b is the exact common factor, not extrapolation. JavaScript function-body replay:

~~~js
const assert=(ok)=>{if(!ok)throw Error('bad check')};
const p=n=>3n**BigInt(n);
const threshold=a=>{const n=2n**BigInt(a);return [n,n-(2n**BigInt(Math.ceil(a/2)))];};
function E(t){const q=Math.floor(t/3);return t%3===0?p(q):t%3===1?4n*p(q-1):2n*p(q);}
for(let a=10;a<=67;a++)assert(E(2*a-7)<=threshold(a)[1]);
const rows=[];
for(let a=68;a<=76;a++){
 const m=2*a-7,q=Math.floor(m/3),r=m%3;
 const M=r===2?[5n*p(q-1),13n*p(q-2),37n*p(q-3)]:r===0?[p(q),7n*p(q-2),19n*p(q-3)]:[p(q),25n*p(q-3)];
 const [n,l]=threshold(a);
 const top=M.filter(b=>b<=l)[0];assert(top!==undefined);assert(M.every(b=>b>n||b<=l));
 for(let b of [0,1,37])assert(M.map(x=>x*p(b)).every(x=>x>n*p(b)||x<=l*p(b)));
 rows.push([a,m,M.filter(b=>b>n).length,String(top),String(n),String(l)]);
}
return rows;
~~~

Compared the current IC-01B chat and Git result, the Drive order-defect manuscript, and the migration ledger. The Drive manuscript's differently scoped valuation threshold is not this odd-root rank-gap result. No Drive writes or removals. Next: constrain the root interval around a=77 under a simultaneous ternary valuation constraint; the above-previous-budget unrestricted ranks alone no longer reach the interval.
