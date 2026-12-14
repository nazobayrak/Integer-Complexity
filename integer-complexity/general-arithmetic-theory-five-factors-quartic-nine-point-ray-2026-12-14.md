# Exact stable complexity on the quartic nine-point five-factor ray

General Arithmetic Theory, 2026-12-14 UTC.

**Theorem.** Let `w=(1,1,1,1,4)` and `k_i=a w_i+h_i≥1`, with positive integer `a`, integer offsets `h_i`, and `B=Σ|h_i|`. Choose `L≥1` with `3^(L+1)` greater than 32 and the coefficient sum of every polynomial in a fixed efficient strict-defect-4 cover. If `a>10(B+48L)`, then for every integer `r≥0`,

    C(3^r ∏_i (1+3^k_i)) = 3(r+Σ_i k_i)+5.
In particular the zero-offset expression `3^r(1+3^a)^4(1+3^(4a))` has complexity `3r+24a+5` above that cutoff. Combined with the [two earlier nine-point rays](https://github.com/nazobayrak/Integer-Complexity/blob/758cea45ae68a5349ea4918c5d1f8ed1930a4f51/integer-complexity/general-arithmetic-theory-five-factors-nine-point-rays-2026-12-14.md), this covers every five-part positive weight vector of sum eight, up to permutation: the three partitions of the extra three units are (3), (2+1), and (1+1+1).

## Reduction and exact polynomial obstruction

The displayed cost is attained by the product expression; a saving forces defect strictly below four. The [pinned band reduction](https://github.com/nazobayrak/Integer-Complexity/blob/179771f3ba7a2f1803fca94b6767ce06a763d92e/integer-complexity/general-arithmetic-theory-five-comparable-repeated-interiors-2026-12-14.md), using [Altman, Theorem 4.9 and its representation corollary](https://arxiv.org/pdf/1603.06122#page=29), applies before any assumption on support size. The exponent starts from the 32 target terms and at most 16 cover terms form clusters cut at gaps > L; each lower sum below a cut is smaller than the power of 3 at the first start above the cut, making the two lower sums equal by congruence. The matched spans are at most `48L`. Thus the starts in each cluster lie in a unique target band. Subtracting two starts that differ only by an introduced variable recovers its coarse weight, and monomial addition recovers the sum of coarse weights (the error is strictly smaller than `a` by the assumed inequality). Matching cluster sums yields the exact specialized identity between the target and a positive low-defect forest. At least four variables have positive coarse weight because three variables give at most eight nonzero monomials; the cover has degree at most four, so no inactive extension remains.

Normalize the constant coefficient to 1. The target is `P(z)=(1+q z^4) ∏_{i=1}^4(1+x_i z)`, where `q,x_i>0`. Write `e_j` for the elementary symmetric coefficients of the four `x_i`, and `c_j=[z^j]P`. The target weights have multiplicities (1,4,6,4,2,4,6,4,1). Hence for every interior `j`, `c_j c_(8-j)>c_0 c_8`: there are at least two complementary subset choices contributing the endpoint product. A candidate forest must have all nine exponents and total weight eight. If two complementary exponents have unique representing masks that complement one another, the corresponding product is `c_0 c_8`. Indeed a complementary pair of ancestor-closed masks must take each component either entirely or not at all, and the forest polynomial factors by component.

With a root operation `A+B z^u ∏_j F_j(z)`, each tree has one more formal term than the product of its children’s term counts. Thus the only four-vertex shapes with at least nine terms are the antichain (16), one pair plus two singletons (12), fork plus singleton (10), two pairs (9), and connected three-leaf star (9). The exhaustive mask replay below leaves:
 
| Shape (weight order) | Survivors |
|---|---|
| Antichain (sorted) | 1124 |
| Pair (root, singleton, singleton, child) | 1124, 1142, 1241, 2141, 4121 |
| Fork (root, singleton, child, child) | 1124, 1214, 1412 |
| Two pairs | none |
| Star (root, leaf, leaf, leaf) | 1124 |

A weight-two singleton is impossible: at its positive imaginary root, neither the target linears nor its quartic vanish (the fourth power is positive). This eliminates the antichain, pair profiles 1124, 1241, 4121, and fork 1214. A weight-four singleton must coincide with the target quartic, by evaluating at its root of argument `π/4`. A weight-one singleton must coincide with some target linear, by evaluating at its negative real root.

* **Pair 1142 or 2141.** Cancel the quartic singleton and the linear singleton. Three target linears remain and have four support points, whereas the lone pair has exactly three.
* **Fork 1124.** Cancel the linear singleton. The remaining target has all degrees 0 through 7 (three linears followed by a quartic shift); the fork has at most five terms.
* **Fork 1412.** Cancel the quartic singleton. The remaining forest is `1+U z(1+V z)(1+W z^2)`. Matching coefficients would require `e_2 e_3=e_1 e_4`, but `e_2 (Σ_i 1/x_i)>e_1`: for each pair the two reciprocal terms already yield its two entries, giving exactly `3e_1` over the pairs, plus positive terms. Since `e_3=e_4 (Σ_i 1/x_i)`, the required equality is impossible. This independently checks the actual forest exclusion from [IC-S29](https://github.com/nazobayrak/Integer-Complexity/blob/6a554615ef017b4125040169bb232257f02a5ee4/research-tracks/ic-s29/fork-quartic.md). Its separate split-cubic identity is not a four-vertex forest after adjoining the quartic singleton.
* **Star 1124.** Its nonconstant part is `U z(1+V z)(1+W z^2)(1+Y z^4)`. Complementary coefficients in this shifted binary support yield `c_2 c_7=c_1 c_8`. The target has `c_2=e_2`, `c_7=q e_3`, `c_1=e_1`, `c_8=q e_4`, so precisely the same strict inequality excludes the star.

No cheaper forest remains. This proves equality uniformly for all outer ternary powers without any search over exponent `a`. No numerical value of the cover cutoff or assertion for unrelated nine-point supports is made.

## Replay and provenance

Run the following block with Node.js. Exact census: 95 compositions after symmetry pruning, 20 full-support profiles before the complementary-pair filter. Also checks 9,216 exact inequalities across 1,024 positive coefficient choices; these numerical comparisons are regressions, not the symbolic proof.

~~~js
console.log(JSON.stringify((function check(){const ok=(p,s)=>{if(!p)throw Error(s)}, shapes={A:[-1,-1,-1,-1],P:[-1,-1,-1,0],F:[-1,-1,0,0],PP:[-1,-1,0,1],T:[-1,0,0,0]},want={A:"1124",P:"1124,1142,1241,2141,4121",F:"1124,1214,1412",PP:"",T:"1124"};
const bins=(w,p)=>{const b=Array.from({length:1+w.reduce((x,y)=>x+y,0)},()=>[]);for(let m=0;m<2**w.length;m++)if(!p||p.every((j,i)=>j<0||!(m>>i&1)||(m>>j&1)))b[w.reduce((s,v,i)=>s+(m>>i&1)*v,0)].push(m);return b;};
const out={};for(const [name,p] of Object.entries(shapes)){let tested=0,full=0,keep=[];for(let a=1;a<=5;a++)for(let b=1;b<=6-a;b++)for(let c=1;c<=7-a-b;c++){let d=8-a-b-c,w=[a,b,c,d];if(name==="A"&&!(a<=b&&b<=c&&c<=d)||name==="P"&&b>c||name==="F"&&c>d||name==="T"&&!(b<=c&&c<=d))continue;tested++;let z=bins(w,p);if(z.some(v=>!v.length))continue;full++;if(name!=="T"&&z.some((v,k)=>k>0&&k<8&&v.length===1&&z[8-k].length===1&&(v[0]^z[8-k][0])===15))continue;keep.push(w.join(""));}ok(keep.join()===want[name],name);out[name]={tested,full,keep};}
let assignments=0,inequalities=0;const w=[1,1,1,1,4],z=bins(w);ok(z.map(v=>v.length).join()==="1,4,6,4,2,4,6,4,1","subset multiplicities");
for(let a=1n;a<=4n;a++)for(let b=1n;b<=4n;b++)for(let c=1n;c<=4n;c++)for(let d=1n;d<=4n;d++)for(let q=1n;q<=4n;q++){let x=[a,b,c,d,q],co=z.map(v=>v.reduce((s,m)=>s+x.reduce((t,r,i)=>(m>>i&1)?t*r:t,1n),0n));
for(let k=1;k<8;k++){ok(co[k]*co[8-k]>co[0]*co[8],"complement");inequalities++;}
ok(co[2]*co[7]>co[1]*co[8],"star");ok(co[2]*co[3]>co[1]*(co[4]-q),"fork");inequalities+=2;assignments++;}
return {out,assignments,inequalities};})()));
~~~

Drive comparison: checked the canonical proof register (current at this run) and the private migration ledger (blob 615ae343e8dcd4350936e1165a7af0e74a7a3cb4). No exact prior Drive duplicate of this theorem, full census and replay was established. The older synthesis document referenced in the overview chat was not readable through the connector on this pass. No Drive file edited or retired.
