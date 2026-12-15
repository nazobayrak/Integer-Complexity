# Two-variable obstruction and three-high-band transfer

General Arithmetic Theory, 2026-12-14 UTC.

**Result.** A stable-optimal lower-scale product of any number of ternary factors can absorb a sufficiently separated block of at most three high factors without losing optimality. In particular, for five factors with all exponents above an effective constant, if the top block selected at the first sufficiently large adjacent ratio from the top has one, two, or three exponents, the exact complexity is the construction cost. This proves the separated 3+2, 2+3 and 1+4 regimes (high block first), including arbitrary repeated coarse slopes in the three-high case. The 4+1 regime was subsequently resolved under the [general separated four-high band hypothesis](general-arithmetic-theory-five-factors-all-separated-four-high-weights-2026-12-14.md); five-comparable regimes are only partially resolved, for example by the [repeated-interior theorem](general-arithmetic-theory-five-comparable-repeated-interiors-2026-12-14.md) and the [nine-point rays](general-arithmetic-theory-five-factors-nine-point-rays-2026-12-14.md). The quantitative hypotheses of each successor still apply.

Use [Altman's efficient finite cover, Theorem 4.9 and proof of Theorem 1.5](https://arxiv.org/pdf/1603.06122#page=28) and the [four-factor all-scales proof](https://github.com/nazobayrak/Integer-Complexity/blob/87e11c50e060f20333f3a64efdeba6546c0f0c6e/integer-complexity/general-arithmetic-theory-four-ternary-factors-all-scales-2026-12-14.md). That proof treats three high factors with at most one inactive variable. Here the coefficient constraint is invariant under specializing arbitrarily many inactive variables.

## The two-variable projection invariant

In a low-defect expression, operations are positive constants, products on disjoint variable sets, and extensions F x+c with a new variable x and c>0. Specialize all but two variables X,Y to arbitrary strictly positive real values. If the specialized polynomial has all four terms, then it has the form
`D+K(A+BX)(E+FY)`, with D>=0 and K,A,B,E,F>0. In particular its coefficient array satisfies
`[1]g [XY]g >= [X]g [Y]g`.
This is an exact class of four-term arrays over positive reals: given coefficients (a,b,c,d)>0 with ad>=bc, write it as (a−bc/d)+(b+dY)(X+c/d).

To prove necessity inductively, constant subexpressions specialize to positive scalars. If a product puts the two active variables in different factors, each factor is an affine linear polynomial with both coefficients positive and the product has the form with D=0. If both are in one factor, the other factor is a positive scalar. In F x+c with inactive x, specialization applies a positive affine transform, preserving the form. With active x and the other active variable in F, the other variable can never occur without x, so the result does not have all four terms. An ancestor operation with no new active variable cannot manufacture the missing singleton monomial; multiplication above that subtree only uses inactive variables, and inactive additions introduce only a constant. This proves the invariant, independent of how many inactive vertices lie below, above, or beside the two active variables.

Consequently, if a positive univariate projected polynomial from at most two active variables represents a product of three positive binomials `∏(1+β_i z^{w_i})` up to a common positive scalar, with positive integer w_i and β_i>0, there is a contradiction. If the three weights differ, their subset sums have at least five distinct values: for ordered x<=y<=z, if x<y the first pair already gives four and the third gives a new maximum; if x=y<z then z+x and z+2x exceed 2x. Otherwise all weights equal w and the target has support 0,w,2w,3w. A two-variable representation with four distinct monomials needs active weights w and 2w and a full coefficient array. Its inequality requires s3>=s1 s2 for elementary symmetric functions of the β_i, but s1 s2>3s3. A single active variable has at most two monomials.

## Quantified transfer

Let d=ℓ+k, where ℓ>=1 and k>=1. Let the lower exponents b_i and higher exponents k_i be positive integers, and suppose the lower product `M=∏(1+3^b_i)` already satisfies
`C(3^v M)=3(v+S)+ℓ` for every integer v>=0, where S=Σb_i. Choose an efficient finite cover for strict defect d−1, let L>=1 satisfy `3^(L+1)>max(2^d, maximum coefficient sum of a cover polynomial)`, and set `H=(2^d+2^(d−1))L`. Write the high exponents as `k_i=a w_i+h_i`, with a,w_i positive integers and h_i arbitrary integers. Set `B=S+Σ|h_i|`. If
`a>2d(B+H)`,
then `C(3^r M ∏(1+3^k_i))=3(r+S+Σk_i)+d` for all r>=0, provided either k<=3 or the high weights have more than 2^(k−1) distinct subset sums. The latter is a sufficient condition, not necessary.

Proof: the construction supplies the upper bound. A saving makes defect strictly less than d−1 since the product strictly exceeds its full leading power of three. Strip efficient exterior factors of three until a leader (or already prime to three), preserving defect and cost identity. The efficient cover then represents the target by `3^j g(3^u_i)` with cost `c+3(j+Σu_i)`, degree e<=d−1, nonnegative integer j,u_i, and a low-defect construction of cost at most c. Truncated cover pairs still have the defining construction; the cost c may be larger than the minimum construction budget.

Each target start lies within B of a center `r+a σ`, where σ is a high subset sum. Combine its at most 2^d starts with at most 2^(d−1) candidate starts (multiplicities are allowed). Cut at gaps greater than L between consecutive starts. At a cut the sum of terms strictly below it is less than the next power of three, because both sides have total coefficient below 3^(L+1); the terms at or above the next start vanish modulo that power. Equality of the evaluated integers yields equality of both lower sums and thus equality in each cluster. A cluster has span at most H, contains starts of both types, and cannot bridge two target bands because a−2B>H. Every candidate start has distance at most B+H to its assigned center. The minimum j is in band zero because it and the target minimum r occur in the first cluster. For each variable there exist supported monomials differing in only that variable: at its introduction choose the constant term of F and compare F x with c, and propagate this pair through products and later extensions. Subtract their starts to obtain `u_i=a q_i+d_i`, with |d_i|<=2(B+H) and q_i>=0 (as u_i>=0 and a>2(B+H)). For each candidate monomial, its assigned band differs from j's band plus Σq_i over its variables by an integer of absolute value at most `(2e+2)(B+H)/a<1`. Their equality proves the following exact identity on grouping cluster sums by band:
`M ∏(1+3^h_i z^w_i)=3^(j−r)g(3^d_i z^q_i)`.

The q_i>0 describe the p active variables. Before taking the full-active coefficient A, specialize every inactive variable to 3^u_i. The highest-degree monomial after projection is the full-active monomial, since all active weights are positive. Comparing degrees and coefficients in the identity yields `A=3^v M` with an integer v>=0 (A is integer and M is prime to three), and `j+Σ_active u_i=r+Σk_i−v`. The active construction charge `C(A)+p <= c+3Σ_inactive u_i` follows from the cited d<=4 proof's induction, which is degree-independent: specialize inactive extensions, dropping their outer additive constant when an active variable is below them, and keep each active extension's paid constant as a unit charge. Evaluating a wholly inactive subtree obeys the construction budget. Thus `C(target)>=3(r+S+Σk_i)+ℓ+p`. For k=1,2 use support counting (a k-factor product has at least k+1 supported exponents), for k=3 use the two-variable obstruction, and for the last hypothesis use at most 2^p candidate monomials. All give p>=k, contradiction.

## Effective five-factor scope with no prescribed ray

Take J=256, Q=J², R=1024Q, C0=QR²+2. Choose N to exceed the four-factor lower cutoff and `Q(64(3C0+H+2)+2)` for d=5. Sort the five exponents and take the final block with adjacent ratios at most R, stopping at the first larger ratio while scanning downward from the top. Assume this block has k<=3. Its minimum n gives high ratios between 1 and R²; the earlier exponent sum S<=4n/R. Pigeonhole the fractional parts of the other k−1 ratios multiplied by 0,...,J^(k−1) in cubes of side 1/J. This yields 1<=q<=Q and positive integral w_j with |q k_j/n−w_j|<1/J and w_j<=QR²+1; for the minimum use w=q. Let a be the nearest integer to n/q. Then n<=q(a+1/2), max|h_i|<=a/J+C0, and S<=(a+1)/256. The choice of N supplies a>=64(3C0+H+2), which gives `a>10(S+3 max|h_i|+H)>=10(B+H)`. Apply the transfer: the lower block has at most four exponents and the pinned four-factor theorem establishes its stable optimality. No numerical efficient cover was generated; N is effective in its coefficient sums and the earlier cutoff.

## Exact auxiliary regression and scope

The standalone JavaScript block checks 91,881 ordered triples of weights through 81 (81 have exactly four sums); 34,969 positive coefficient arrays under products and successive inactive affine maps; 9,261 target symmetric-function comparisons; and 87 explicit large-scale five-factor inputs with 1, 2, and 3 high exponents using exact BigInt. These tests are not a finite check of the defect catalogue and not a proof of unbounded optimality by extrapolation. The next distinct question is whether a support obstruction plus additional coefficients can force a fourth active variable for a 4+1 split; that is separately assigned to IC-S12.

Drive reconciliation: the canonical proof register and current private migration ledger distinguish existing sparse-digit and structural framework notes from this claim. No exact duplicate of this new proof and replay was located in that packet; nothing was edited or removed.

~~~js
const ok=x=>{if(!x)throw Error("regression");};
const subsets=ws=>ws.reduce((S,w)=>new Set([...S,...[...S].map(x=>x+w)]),new Set([0]));
let triples=0,tight=0;
for(let x=1;x<=81;x++)for(let y=x;y<=81;y++)for(let z=y;z<=81;z++){
 const s=subsets([x,y,z]);ok(s.size>=4&&(s.size!==4||x===z));triples++;if(s.size===4)tight++;
}
const aff=(f,b)=>f.map((v,j)=>b*v+(j===0?1n:0n));
const product=(f,g)=>[f[0]*g[0],f[1]*g[0],f[0]*g[1],f[1]*g[1]];
let mats=0;
for(let a=1n;a<=17n;a++)for(let b=1n;b<=17n;b++)for(let c=1n;c<=11n;c++)for(let d=1n;d<=11n;d++){
 const f=aff(aff([a,b],3n),5n),g=aff(aff([c,d],7n),11n);
 const v=aff(aff(aff(product(f,g),2n),31n),2161n);
 ok(v[0]*v[3]>=v[1]*v[2]);mats++;
}
let targets=0;
for(let x=1n;x<=21n;x++)for(let y=1n;y<=21n;y++)for(let z=1n;z<=21n;z++){
 ok((x+y+z)*(x*y+y*z+z*x)>3n*x*y*z);targets++;
}
const J=256n,Q=J**2n,R=1024n*Q,C0=Q*R**2n+2n,H=48n*20n,N=Q*(64n*(3n*C0+H+2n)+2n);
const abs=x=>x<0n?-x:x;
const nearest=(x,y)=>(2n*x+y)/(2n*y);
let splits=0;
for(let h=1;h<=3;h++)for(let b=2n;b<=30n;b++){
 const seq=[];for(let i=0;i<5;i++){const A=i>=5-h? N*(R+17n):N;seq.push(A+A*BigInt(i)/b+BigInt(i*i));}
 let j=4;while(j>0&&seq[j]<=R*seq[j-1])j--;
 ok(j===5-h);
 const high=seq.slice(j),n=high[0],S=seq.slice(0,j).reduce((x,y)=>x+y,0n);
 const q=high.length===1?1n:(()=>{for(let q=1n;q<=Q;q++){if(high.every(k=>J*abs(q*k-nearest(q*k,n)*n)<n))return q;}throw Error('q');})();
 const a=nearest(n,q),W=high.map(k=>abs(k-a*nearest(q*k,n))).reduce((x,y)=>x>y?x:y);
 ok(J*W<=a+J*C0&&J*S<=a+1n&&a>10n*(S+3n*W+H));splits++;
}
console.log({triples,tight,mats,targets,splits});

~~~
