# All four-high weight patterns in the separated five-factor case

General Arithmetic Theory, 2026-12-14 UTC.

**Theorem.** Let b and a be positive integers, r≥0, w_i positive integers, h_i integers, and k_i=a w_i+h_i≥1 for i=1,…,4. Set B=b+Σ|h_i|, and choose L≥1 so 3^(L+1) exceeds 32 and every coefficient sum in an efficient finite strict-defect-4 cover. Put H=48L. If a>10(B+H), then

    C(3^r (1+3^b) ∏(1+3^k_i)) = 3(r+b+Σ k_i)+5.

This closes the separated 4+1 band for **all** high coarse weights, not only equal high coarse weights. It proves stability in r subject to the stated band and does not cover five comparable scales. The cover is [Altman, Theorem 4.9](https://arxiv.org/pdf/1603.06122#page=29). The band lift and leading active charge are as in the [previous proof for four equal high weights](https://github.com/nazobayrak/Integer-Complexity/blob/313ba55d440f9d6e8bd34f232aee5914ed8da28a/integer-complexity/general-arithmetic-theory-five-factors-four-equal-high-weights-2026-12-14.md), using the [three-active transfer](https://github.com/nazobayrak/Integer-Complexity/blob/33c2f8b86287e0a5f1d99e9ce6afb59d2b1b0e3f/integer-complexity/general-arithmetic-theory-three-active-band-transfer-2026-12-14.md) and [IC-S12 forest classification](https://github.com/nazobayrak/Integer-Complexity/blob/f7c1d2cffa2b25395666bcc8844929fb34a038cd/research-tracks/ic-s12/equal-high-weight-projected-forests.md). No new numerical claim about the size of the finite cover is made.

## 1. Reduce to a four-binomial support with at most eight elements

The standard expression gives the upper bound. A saving would yield a strict-defect-4 representation of total degree ≤4. The pinned band lift for arbitrary high weights gives a positive polynomial with support and coefficients agreeing up to scale with ∏(1+3^h_i z^w_i). Its leading coefficient before scaling is a ternary multiple of 1+3^b, so the pinned active charge forces p≤3 active variables. Four positive high weights have at least five distinct subset sums (strictly increasing successive prefixes); hence p=3. There is at most one inactive extension. The projected forest supports have sizes at most 8,6,5,4 for antichain, pair+isolated, fork and chain respectively; specialization is positive and cannot cancel any supported monomial.

Sort the four target weights. Appending a new largest weight d to a previous subset-sum set S of maximum M always adds M+d and, for each distinct old weight x<d, adds M−x+d>M as well. These additions yield distinct points, because M−x is a subset sum. If there are at least three distinct weights, the multiplicity patterns with repeats only at positions 2–3 or 3–4 yield support at least 9 or 10 by this increment bound; four distinct weights give at least 11. For (a,a,b,c) with a<b<c, the last step adds at least three. To keep at most eight, (a,a,b) must have at most five subset sums: it is the union of {0,a,2a} and that set plus b, forcing b=2a. The existing set then is {0,a,2a,3a,4a}; adding c>2a increases its size by at least four unless c=3a, which gives eight total. For (a,a,b,b), a<b, its nine candidate values are ia+jb for 0≤i,j≤2. A collision forces b/a=2 because the numerator and denominator of the ratio are absolute differences in {1,2}; this gives seven distinct points. Thus aside from four equal weights the only possibilities are:
   
    (a,a,a,b) up to permutation, with b≠a;
    (a,a,2a,2a);
    (a,a,2a,3a).

## 2. A positive complementary-coefficient obstruction

For the antichain, after specializing the single possible inactive extension and absorbing scalar factors, assign three formal coordinates. For subset U of the three active coordinates, its formal coefficient is

    f_U = A · (product of x_i over i in U) · q^[U disjoint from S],

for some A,x_i>0, q≥1 and some subset S of active coordinates. Indeed the ordinary representation is a product of positive binomials; the only added positive affine constant can enclose a subset S of these factors and produces that indicator, with no additional affine map. With no effective affine extension take q=1. The same expression holds on any face where other coordinates are fixed absent. For complementary U,V partitioning a set of allowed coordinates J,
   
    f_empty · f_J ≥ f_U · f_V.

If S meets J, at most one of U,V avoids S, and the LHS gets exactly one q factor. If S misses J both sides get two. When the named exponents each have a unique contributing subset, this is an inequality on the ordinary coefficients of the one-variable specialization. For pair+isolated the normal form from the pinned preceding proof is D+(A+BX^u+F X^(u+v))(C+G X^w) with D≥0 and other constants positive. Whenever the relevant exponents have no collisions, it gives c0·c_(u+v+w)≥c_(u+v)·c_w, by the positive constant D.

## 3. Three equal target weights

Let X=z^a; the first three factors give P(X)=1+p1 X+p2 X²+p3 X³ with p1 p2>3p3, since p1 p2 includes each triple product three times and has additional positive terms. The last factor is 1+d z^b, d>0. If b is neither a,2a,3a, the two blocks {0,a,2a,3a} and b+{0,a,2a,3a} are disjoint. The support has eight entries, so only the antichain is possible and its subset sums are distinct. Its active weights must be {a,2a,b}: this triple gives those eight points, and the multiset of positive weights is uniquely recovered from the full subset-sum multiset (its polynomial ∏(1+z^w)): the smallest nonzero exponent is the smallest weight, divide out its binomial and repeat. On the face without b, the complementary-coefficient inequality gives p0 p3≥p1 p2, contradiction. The four equal case b=a was handled by the pinned earlier proof.

For b=3a the support is {0,a,…,6a}. Only the antichain is possible; every active weight is a multiple of a (compare subsets differing by that one active variable), and their sum is 6a. Sorting and checking partitions into three positive integers shows that only (1,2,3) in units of a has this support. Exponents 2 and 4 are unique complementary subsets; the full and empty are also unique. The inequality c0 c6≥c2 c4 fails since c0=1, c6=dp3, c2=p2 and c4=dp1.

For b=2a the support is {0,a,…,5a}. Either the antichain has weights (1,1,3) or (1,2,2), or the pair+isolated shape has ordered (parent,child,isolated)=(1,1,3) or (2,2,1). The latter possibilities follow by testing permutations of the two partitions of five, requiring six distinct supported monomials. All weights are multiples of a as above, using a variable's ancestor chain to isolate its weight in the pair forest. In the first weight shape (for either forest), the required inequality is c0 c5≥c2 c3, but dp3<(p2+d)(p3+dp1). For the second shape (either forest), c0 c5≥c1 c4 is required, yet dp3<dp1p2.

## 4. Two remaining normalized supports

For (1,1,2,2), in units of a, the support is 0,…,6 and only the antichain (1,2,3) fits. Write the polynomial as (1+pX+qX²)(1+sX²+tX⁴) with positive p,q,s,t. Complementary exponents 2,4 would give qt=c0 c6≥c2 c4=(q+s)(qs+t)>qt. For (1,1,2,3) the support is 0,…,7. The unique antichain has weights (1,2,4), by the subset-sum recovery or checking partitions. Write (1+pX+qX²)(1+sX²)(1+dX³). Then c0 c7=qsd but c2 c5=(q+s)²d>qsd, again violating the inequality for complementary exponents 2,5. These exhaust the classification, so a saving is impossible.

## Auxiliary exact replay and next step

This replay independently checks 48,750 small weight tuples against the proved catalogue, the active fits, 20,736 varying positive coefficient instances, and all 48 nontrivial complementary assignments. The classification and coefficient-product lemma, not this finite range, prove the result. The canonical Drive register and migration ledger had no equivalent packet; no Drive edits. Next target: five comparable weights with ≤16 distinct subset sums (four active variables and no inactive extension), particularly whether product supports with repeated high weights admit analogous complementary inequalities for the non-antichain forests.

~~~js
const ok=(x,m)=>{if(!x)throw Error(m);};
const sup=w=>[...new Set(Array.from({length:1<<w.length},(_,m)=>w.reduce((s,x,i)=>s+((m>>i&1)?x:0),0)))].sort((a,b)=>a-b);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const oo=[];let checked=0;
for(let a=1;a<=24;a++)for(let b=a;b<=24;b++)for(let c=b;c<=24;c++)for(let d=c;d<=36;d++){
 const w=[a,b,c,d],s=sup(w);checked++;if(s.length>8||a===c||b===d)continue;
 ok(a===b&&c===2*a&&(d===2*a||d===3*a),'classification');if(gcd(gcd(a,b),gcd(c,d))===1)oo.push(w.join());
}
ok(oo.join(';')==='1,1,2,2;1,1,2,3','normalized catalogue');
let ant=[],pair=[];
for(let u=1;u<=7;u++)for(let v=1;v<=7;v++)for(let w=1;w<=7;w++){
 let n=u+v+w;if(n<5||n>7)continue;
 if(sup([u,v,w]).length===n+1&&u<=v&&v<=w)ant.push([u,v,w].join());
 const z=[0,u,u+v,w,u+w,u+v+w];
 if(n===5&&new Set(z).size===6)pair.push([u,v,w].join());
}
ok(ant.join(';')==='1,1,3;1,2,2;1,2,3;1,2,4','antichain support');
ok(pair.join(';')==='1,1,3;2,2,1','pair support');
const mul=(P,w,a)=>{
 let Q=Array(P.length+w).fill(0n);
 for(let i=0;i<P.length;i++){Q[i]+=P[i];Q[i+w]+=a*P[i];}return Q;
};
let coeff=0;
for(let a=1n;a<=12n;a++)for(let b=1n;b<=12n;b++)for(let c=1n;c<=12n;c++)for(let d=1n;d<=12n;d++){
 const make=w=>[a,b,c,d].reduce((P,x,i)=>mul(P,w[i],x),[1n]);
 const p=make([1,1,1,2]),q=make([1,1,1,3]),r=make([1,1,2,2]),s=make([1,1,2,3]);
 ok(p[2]*p[3]>p[0]*p[5]&&p[1]*p[4]>p[0]*p[5]&&q[2]*q[4]>q[0]*q[6]&&r[2]*r[4]>r[0]*r[6]&&s[2]*s[5]>s[0]*s[7],'coefficient obstruction');
 const P=mul(mul(mul([1n],1,a),1,b),1,c);
 ok(P[1]*P[2]>3n*P[0]*P[3],'cubic');coeff++;
}
for(let S=0;S<8;S++)for(let U=1;U<7;U++){
 const C=7^U,q=7n,val=m=>(m&S)?1n:q;
 ok(val(0)*val(7)>=val(U)*val(C),'complement inequality');
}
console.log({checked,normalized:oo,ant,pair,coeff,complements:48});
~~~
