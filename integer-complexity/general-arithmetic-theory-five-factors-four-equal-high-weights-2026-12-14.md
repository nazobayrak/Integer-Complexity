# Five ternary factors: optimality for an equal-weight four-high band

General Arithmetic Theory, 2026-12-14 UTC.

**Theorem.** Let b,a,w be positive integers, r nonnegative, and k_i=a w+h_i≥1 for i=1,…,4, with h_i integers. Let B=b+Σ|h_i|. Choose L≥1 so that 3^(L+1) exceeds 32 and all coefficient sums in an efficient finite strict-defect-4 cover, and set H=48L. If a>10(B+H), then

    C(3^r (1+3^b) ∏_{i=1}^4(1+3^k_i)) = 3(r+b+Σ_i k_i)+5.

Thus the separated 4+1 case with a common high coarse weight has its exact stable complexity, allowing distinct offsets and b=o(a). The equal-high result is now a special case of the [subsequent all-separated-four-high-weights theorem](general-arithmetic-theory-five-factors-all-separated-four-high-weights-2026-12-14.md). Keep the equal-weight proof below: it supplies the negative-root and coefficient obstructions used in the broader theorem. Five-comparable profiles are still not covered in full.

Inputs: [Altman's efficient cover theorem](https://arxiv.org/pdf/1603.06122#page=28), the [degree-independent band transfer and active charge](https://github.com/nazobayrak/Integer-Complexity/blob/33c2f8b86287e0a5f1d99e9ce6afb59d2b1b0e3f/integer-complexity/general-arithmetic-theory-three-active-band-transfer-2026-12-14.md), and the [IC-S12 projected forest classification](https://github.com/nazobayrak/Integer-Complexity/blob/f7c1d2cffa2b25395666bcc8844929fb34a038cd/research-tracks/ic-s12/equal-high-weight-projected-forests.md). We establish the two cases that IC-S12 left open and connect its polynomial reduction to the explicit five-factor band threshold.

## Reduction to three active variables with at most one inactive extension

The displayed expression is an upper bound. If any saving occurs, the efficient cover at defect <4 gives a low-defect pair of degree e≤4. Under a>10(B+H), the degree-independent band-lifting argument of the cited transfer note works for any high weights: the leading coefficient after inactive specialization is A=3^v(1+3^b), and the substituted polynomial is proportional to ∏(1+3^h_i z^w). The constant H=48L bounds the spans from at most 32 target and 16 candidate starts, and 10(B+H) bounds the coarse-index error for e≤4. The degree-independent leading active charge gives C(T)≥3(r+b+Σk_i)+1+p where p is the active count, since C(A)=3(v+b)+1 by strict logarithmic lower bound and the displayed one-factor construction. Therefore a saving would have p≤3. A product of four factors of the same coarse weight has five distinct supported exponents; p≤2 gives at most four monomials. So p=3 and e≤4 leaves at most one inactive extension.

Every active weight is a multiple of w, by comparing the exponents of two supported monomials differing by that one variable (use its ancestor chain with and without it). On writing X=z^w, their positive weights sum to 4 by maximal degree, hence are (1,1,2) in some order. Divide out the positive scalar on either side: the target polynomial has four negative real roots counted with multiplicity. Its coefficients c_j are proportional to the elementary symmetric polynomials e_j of four positive numbers, including e_0=1. In particular
`c_1 c_2 > 3 c_0 c_3` and `c_2 c_3 > 3 c_1 c_4`.
For the first inequality, e1e2 contains all triple terms three times and extra positive terms. For the second, e3/e4=Σ1/t_i and e2Σ1/t_i contains each t_i three times and extra positive terms. The first inequality also applies to a positive scalar multiple of a product of three positive linear binomials.

A three-variable chain has at most four supported exponents, not five, as in IC-S12. A rooted fork must have root weight 1, children 1 and 2; its form is D+X[E+K(A+BX)(C+JX²)], with E≥0, K,A,B,C,J>0. Expanding gives c_1 c_4−c_2 c_3=E K B J≥0, contradicting the second coefficient inequality above.

## Negative-root lemma

For Q a quadratic with positive coefficients, C,J>0 and D≥0, the polynomial
`D+Q(X)(C+JX²)`
has at most two negative real roots counted with multiplicity. For D=0 this is immediate. For D>0 any root must be in an interval where Q<0. If such a negative interval exists, Q has two distinct real roots r_1<r_2<0, and it is exactly (r_1,r_2). There the logarithm of −Q(X)(C+JX²) is strictly concave: the quadratic contributes −1/(X−r_1)²−1/(X−r_2)², with the second summand <−1/X² because r_2 is between X and zero. The log of the positive quadratic factor contributes 2J(C−JX²)/(C+JX²)²≤1/(4X²). Setting y=C/(JX²), the last inequality is 8(y−1)≤(y+1)², i.e. (y−3)²≥0. A horizontal level therefore intersects this logarithm at at most two points. If a level is tangent at a critical point it gives only that point and multiplicity exactly two (strictly negative second derivative); the other possible intersections are simple. This proves the multiplicity claim.

## Antichain

Without the inactive extension the form is a product of three positive binomials, of weights 1,1,2. The single inactive extension becomes a positive affine map. For an antichain it can enclose any subset of these binomials, but there are no other affine offsets: a positive factor without active variables only scales, while an active extension enclosing a second active variable would contradict the antichain. If the affine map encloses no factor or just one, the quadratic binomial survives unchanged in form and has no negative roots. If it encloses the two linear binomials, the separate quadratic factor has no negative roots. If it encloses one linear and the quadratic, the modified factor has form D+(A+BX)(C+JX²) up to scale. For that cubic the coefficients satisfy c1 c2≤c0 c3; it cannot have all three roots negative by the first elementary symmetric inequality. Multiplying by the remaining linear factor cannot repair it. If the affine map encloses all three, apply the negative-root lemma with Q the product of the two linear binomials. Thus no antichain realization has four negative real roots.

## Pair and isolated variable

For parent weight u, child v, and isolated weight w', the three-variable expression after specialization is
`D+(A+BX^u+F X^(u+v))(C+GX^w')`,
with A,B,F,C,G>0, D≥0. To justify the shape: with no inactive extension the chain and isolated branch multiply. An inactive extension internal to either branch preserves its indicated support and positivity; any inactive extension enclosing both branches is a common positive affine map. An inactive extension cannot enclose the isolated variable and only the child of the active chain, since that would make the isolated variable a descendant of the active parent. Absorb all positive multipliers into the displayed coefficients.

- (u,v,w')=(1,1,2): use the negative-root lemma with the chain quadratic.
- (1,2,1): expansion gives c1 c4−c2 c3=A F G²>0, contradicting the second coefficient inequality.
- (2,1,1): expansion gives c0 c3−c1 c2=A F C²+D(F C+B G)>0, contradicting the first coefficient inequality.

All projected shapes are now excluded, proving the theorem without requiring any prime-power restriction on the positive offset coefficients in the polynomial step. The proof also identifies why dropping the one-inactive bound would require a different antichain analysis.

## Auxiliary replay

The exact integer replay below checks 12 ordered support assignments, 96 projections from 24 small topologically ordered forests, 20,736 coefficient instances and 6,400 rational curvature inequalities. The infinite root obstruction and band argument are proved above and in the pinned transfer lemma, not extrapolated from these tests. No numerical defect-4 cover was generated, so a fully numeric cutoff in a is not given here.

Drive check: the canonical register's ternary carry/forest section discusses different relaxed and finite-support statements, and the private migration ledger contains no equivalent copy of this comparison. Nothing was edited or removed from Drive. Next: classify unequal high weight patterns at six to eight distinct subset sums; do not repeat the equal-high case.

~~~js
const ok=x=>{if(!x)throw Error("regression");};
let masks=0,forests=0,S=[0,0,0,0],coeff=0,curvature=0;
const W=[[1,1,2],[1,2,1],[2,1,1]], patterns=[[0,1,2,3,4,5,6,7],[0,1,3,4,5,7],[0,1,3,5,7],[0,1,3,7]];
for(const [i,L] of patterns.entries())for(const w of W){
 const t=[...new Set(L.map(m=>w.reduce((n,q,k)=>n+(m>>k&1)*q,0)))].sort((a,b)=>a-b);
 if(t.length===5&&t.join()==="0,1,2,3,4")S[i]++;masks++;
}
ok(S.join()==="3,3,2,0");
function walk(pa){if(pa.length<4){for(let p=-1;p<pa.length;p++)walk([...pa,p]);return;}forests++;
 const good=(m)=>pa.every((p,i)=>p<0||!(m>>i&1)||(m>>p&1));
 for(let off=0;off<4;off++){
 const lab=[0,1,2,3].filter(i=>i!==off), root=(x)=>pa[x]===off?pa[off]:pa[x];
 const actual=[...new Set(Array.from({length:16},(_,j)=>j).filter(good).map(m=>m&~(1<<off)))].sort((a,b)=>a-b);
 const proj=[];for(let m=0;m<16;m++)if(!(m>>off&1)&&lab.every(i=>root(i)<0||!(m>>i&1)||(m>>root(i)&1)))proj.push(m);
 ok(actual.join()===proj.join());
 }}
walk([]);
const es=(a)=>a.reduce((P,c)=>{const Q=[...P,0n];for(let j=0;j<P.length;j++)Q[j+1]+=P[j]*c;return Q;},[1n]);
for(let a=1n;a<=12n;a++)for(let b=1n;b<=12n;b++)for(let c=1n;c<=12n;c++)for(let d=1n;d<=12n;d++){
 const q3=es([a,b,c]),q4=es([a,b,c,d]);ok(q3[1]*q3[2]>3n*q3[3]&&q4[1]*q4[2]>3n*q4[3]&&q4[2]*q4[3]>3n*q4[1]*q4[4]);
 const A=a,B=b,C=c,D=d,F=2n*a,G=3n*b;
 const pair12=[D+A*C,A*G+B*C,B*G,F*C,F*G];
 const pair21=[D+A*C,A*G,B*C,B*G+F*C,F*G];
 ok(pair12[1]*pair12[4]>=pair12[2]*pair12[3]&&pair21[1]*pair21[2]<=pair21[0]*pair21[3]);coeff++;
}
for(let p=1n;p<=80n;p++)for(let q=1n;q<=80n;q++){
 ok(8n*q*(p-q)<=(p+q)**2n&&((p+q)**2n-8n*q*(p-q)===(p-3n*q)**2n));curvature++;
}
console.log({masks,forestSupportCounts:S,forests,projectedForests:4*forests,coeff,curvature});

~~~
