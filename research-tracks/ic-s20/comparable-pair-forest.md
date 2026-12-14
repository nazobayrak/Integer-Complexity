# IC S20 — Twelve-point comparable support
Source: b269a6e6029d8dba614a1267e1ffecc970685ab8, integer-complexity/general-arithmetic-theory-five-factors-all-separated-four-high-weights-2026-12-14.md.

Scope: conditional on the positive band-polynomial identity of the inherited band-lift framework, exactly four active variables and no inactive extension. We exclude the forest consisting of one parent-child pair and two isolated vertices for coarse weights (1,1,2,3,4), in arbitrary common positive units. No claim about all comparable bands or actual complexity savings.

Let P(z)=prod_i(1+a_i z^{w_i}), a_i>0, w=(1,1,2,3,4). Its subset multiplicity polynomial is (1+z)^2(1+z^2)(1+z^3)(1+z^4), with coefficients (1,2,2,3,4,4,4,4,3,2,2,1). Thus support is exactly 0..11. For every interior k, writing A=prod a_i, c_k c_(11-k)>A=c_0 c_11: every subset of weight k pairs with its complement, contributing A, and there are at least two such subsets. All other terms are positive. This works for arbitrary positive real a_i, in particular ternary powers.

The pair forest with no inactive extension has normal form F=(B+C z^u+D z^(u+v))(E+G z^s)(H+J z^t), all constants positive and all weights positive. This follows from the nested affine construction for the pair and separate affine factors for the isolated vertices; scalar factors can be absorbed. There are 12 formal monomials. If F=lambda P for lambda>0, all 12 must specialize to distinct exponents, because P has 12 support points. The maximum W=u+v+s+t=11. In particular the exponents k=u+v and W-k=s+t are unique and interior. Their coefficients are DEH and BGJ, while the endpoint coefficients are BEH and DGJ. Hence f_k f_(W-k)=f_0 f_W, contradicting the strict target inequality, which is invariant under scalar multiplication. This rules out every weight assignment for this forest, not just one assignment. The support itself is feasible: (u,v,s,t)=(1,1,3,6).

Optional exact replay (JavaScript; no numerical coefficient assumptions):
```js
const w=[1,1,2,3,4], m=Array(12).fill(0);
for(let i=0;i<32;i++)m[w.reduce((s,x,j)=>s+((i>>j&1)?x:0),0)]++;
let fits=[];
for(let u=1;u<11;u++)for(let v=1;v<11;v++)for(let s=1;s<11;s++){
 let t=11-u-v-s;if(t<s)continue;
 let a=[0,u,u+v].flatMap(x=>[x,x+s,x+t,x+s+t]);
 if(new Set(a).size===12)fits.push([u,v,s,t]);
}
console.log({m,fits});
```
Executed output: m=[1,2,2,3,4,4,4,4,3,2,2,1], fits=[[1,1,3,6],[2,2,1,6],[4,4,1,2]]. Enumeration is auxiliary: integrality follows in normalized units from differences of supported exponents (u, u+v, s, t). The proof does not need enumeration.

Remaining: antichain (16 formal monomials, hence collisions possible), other target patterns, and any band-lift hypotheses not already established. No cost claim is made. No Drive or shared index changes.
