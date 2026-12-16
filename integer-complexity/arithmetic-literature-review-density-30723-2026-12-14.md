# Retuning the leader-shell argument to 3.0723 on a density-one set

Arithmetic Literature Review, 2026-12-14 UTC.

**Result.** With the corrected versions of the estimates in [Konyagin–Oganesyan, §3, arXiv v2](https://arxiv.org/html/2603.20876v2#S3), the leader-shell induction closes with envelope parameter C=220 and λ=4/3 at σ=12/25. Thus integer complexity of n is strictly greater than 3.0723 log₃ n on a set of natural density one. The proof is an adaptation of their method and uses [Altman–Zelinsky, Theorem 4.4](https://arxiv.org/pdf/1207.4841#page=11). This is not an optimal coefficient claim, a priority claim, a pointwise inequality, or a statement about the finite computations in [He, Appendix A.1](https://arxiv.org/pdf/2308.10301#page=9).

Inputs from the private repo: the [retuned estimate derivations](https://github.com/nazobayrak/Integer-Complexity/blob/9fa5c14a41c2d87bb887cb76664cbf04bc1eb145/integer-complexity/arithmetic-literature-review-density-retuning-2026-12-14.md), the [independent review including its 59049 recurrence and numerical convolution replay](https://github.com/nazobayrak/Integer-Complexity/blob/67eb9d198dce9cfa2a3f8db5dc971012175852f1/research-tracks/ic-s09/density-3065-independent-audit-2026-12-14.md), and the [global 17-leader classification and sharper shell-3 base](https://github.com/nazobayrak/Integer-Complexity/blob/dbdb1136073824e667042274a6022a9b816d8229/integer-complexity/arithmetic-literature-review-density-leader-dependencies-2026-12-14.md). The 17-leader classification is proved in the latter, not inferred from the 59049 recurrence. The published decomposition is still invoked. Here the larger recurrence and convolution constants are imported as previously replayed, not rerun.

**Consolidation status (2026-12-15).** The [3.074736 successor, corrected base census](arithmetic-literature-review-density-30747-2026-12-14.md) establishes the corrected finite leader counts and rechecks this parameter choice. The strongest coefficient in this chain is [3.07968](arithmetic-literature-review-density-307968-2026-12-14.md), conditional on the inherited decomposition and estimates. Retain this note for its distinct C=220 case-stratified budget argument. The [original version](https://github.com/nazobayrak/Integer-Complexity/blob/12e8cab97b7fee9f414390219e7b3c4a6b044cba/integer-complexity/arithmetic-literature-review-density-30723-2026-12-14.md) contains the superseded census and replay input; use the corrected counts below instead.

## Method and both support regimes

Write U_B(k,m) for the number of leaders with defect in [(k−1)σ,kσ) and value in (3^(m−1),3^m], using the original shell convention. As in the source there is no support for k−1>(11/3)m. Claim the upper bound u(k,m)=λ H_k, where H_k=(Cm)^(k−2)/k^(k+1) on support and zero off support for k>=3. The base k=3 uses the corrected six leader counts 18,19,18,16,16,15 for m=5,…,10 (exact recurrence through 3^10 in the successor note), the bound 15 for m>=11, and independent recurrence through 81 in the present replay for m<=4 (counts 0,0,4,14). In particular we cannot replace the six leader counts by total-integer counts for these parameters.

On support, whenever m>=6(k−2), the repaired general induction estimates apply, as detailed below. For smaller m, use U_B(k,m)<=2·3^(m−1), the cardinality of the whole shell. For k>=32 put v=(k−1)/(11/3) and w=6(k−2). The logarithm of `(Cm/k)3^(−m/(k−2))` is concave in m. At v it is the logarithm of a number larger than 33/20, since Cv/k>6 and v/(k−2)<1. At w its argument is ≥6C(30/32)/729>33/20. Hence on [v,w], u/3^m>λ(33/20)^(k−2)/k³>1. The last inequality holds at k=32 and propagates since (1+1/k)^3<33/20. This uses the corrected identity u/3^m=(λ/k³)((Cm/k)3^(−m/(k−2)))^(k−2).

For 4<=k<32 there are exactly 37 supported short shells in which u is smaller than the shell cardinality. Handle them directly using the same published decomposition and the induction hypothesis for all lower defect bins. The T_σ exception products do not enter bin >=4. For a product of leaders, sum over bins i,j<=k−1 with j<=i and k<=i+j<=k+1 and over shell indices s,t with s+t=m or m+1. Bound each factor's leader count by 5 for bins 1,2, the just-stated checked bin-3 bound for bin 3, and ceiling(u(i,s)) for higher lower bins. For an additive witness (a+b)v, v in {1,2,4,8,16}, use the decomposition's original bound C(b)<kσ+3log₃2<kσ+19/10, making b<=E(floor(kσ+19/10)) by Selfridge's exact extremal function E. If k<=6, b=1 because no number of complexity 2,3 or 4 is solid (each has an optimal sum). For larger k the replay counts every b up to the extremal bound, even if not solid. The inequality a>=n/(2v)>3^(m−1)/32>3^(m−5) places a in at most five shells, m−4 through m. Its defect bin is at most k−1 by the decomposition; when the exact ratio test using a>3^(m−1)/16−b_max ensures 3log₃(1+b/a)<1/25, its bin is at most k−2. For each shell of a use at most 17 numbers in the first two bins together, plus sums of inductive leader bounds over all lower shells for bins ≥3 (efficient stripping). Multiply by five choices of v and b_max choices of b. These bounds count representations rather than distinct values, which is sufficient. With the corrected census the largest tested fraction of u after both contributions is exactly 3/5, at (k,m)=(4,8); all 37 cases still pass. This replaces the blanket short-shell cutoff; no exhaustive recurrence at the sizes of those shells is claimed.

## Long-shell budgets, with an expense charged at its first possible bin

For m>=6(k−2) and k>=4, put c=11264/(729C) and E0=6/5. The source's adjacent-bin bound (21) is unchanged; c<1/8. For P1 and L2 use the audited estimates but retain the factor T_k=k/(k−2)·(k/(k−1))^k instead of its uniform k=4 value. It is decreasing by differentiation of the logarithms, or by log(1+x)<x applied to the second factor. In units of u, the P1 allowance is `20 E0 T_k/((2−3c)C)`. For L2, `111 T_k(3c/2)/((2−3c)C)` follows from the original 55.5 factor using exp(1/6)<71/60 and from deleting the terminal bin (as in the independently audited small-b improvement). At k=4 L2 is empty. P2 uses the previous convolution upper bounds and coefficient 26, giving `26 E0 λ/C`; P2 is empty for k=4. The comparison replacing the lower of the two adjacent indices in the P2 sum by the larger raw envelope still holds even when the larger index is just outside support. In that comparison the lower index p−1>=3 is supported, so m2≥(p−2)/(11/3) and the ratio H_(p−1)/H_p is at most 2(11/3)(4/3)^4/C<1. Drop support only for this comparison, keeping the induction itself on support.

M1 and M2, when present, have the same allowances as in the corrected independent audit. Its M1 comparison with 2c/(1−c) requires only c<1/8, by cross-multiplying `(16c/9)/(1−16c/9)<2c/(1−c)`, not the stronger bound c<1/20 used there for the old parameter. M2 uses the audit's trapezoid logarithm repair, correct denominator 1−1.3c³, and m>=3k; its coefficient does not require C=450. No term with b>27 exists at k=4,5, by the same original solid-child complexity bound used in the finite shells. Thus the 4335(m−3) constant expense starts only at k>=6. At k=4 the constant allowance is `1309·1024/(144 λ C²)` (Q4+L1), and at k=5 it is at most c times that, by (21). At k>=6 the full source constant term still fits inside `286749/(λ C²)` in units of u(4,m), but now `H_4<=c² H_k` by (21) and m>=6(k−2). Thus use only c² times that last constant allowance. We are bounding the sum case by case, not requiring a single fixed six-way partition over k=4,5 and k>=6. This is where most of the extra margin comes from.

For k=4,5 and k>=6, respectively, the resulting normalized upper sums are below 0.530, 0.661 and 0.977. All comparisons below use exact integers; decimals describe results, not the test. This completes the induction without applying the long-shell estimates outside their hypotheses.

## Density transfer

Apply the corrected monotone leader sum from the IC-S09 audit with β=241/1600 and γ=σβ=723/10000. The exact inequality `(220·1600)^241 < 3^1600·241^241` gives ρ=β log₃(220/β)<1. After efficient stripping, the number of exceptions to the strict complexity inequality in the theorem is O(x^ρ log x) plus O(log x) from the first two defect bins. Powers of three remain a pointwise obstruction, and the estimate is unrelated to their sparse dyadic analogues.

## Replay

The standalone JavaScript checks the small base through 81, imports the corrected counts for shells 5–10 from the successor's exact recurrence, and checks the analytic endpoint comparisons, 2,428 supported short shells by shell cardinality, 37 by the exact inductive upper sums, the three long-shell budgets, and the exponential comparison. It does not compute complexity through the large shell endpoints. No optimum of the parameters was asserted.

~~~js

const ok=(v,t)=>{if(!v)throw Error(String(t));};
const C=220n,Ln=4n,Ld=3n,K=32;
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0];
const R=(n,d=1n)=>[BigInt(n),BigInt(d)];
const M=([a,b],[c,d])=>[a*c,b*d],D=([a,b],[c,d])=>[a*d,b*c],A=([a,b],[c,d])=>[a*d+b*c,b*d],S=(a,b)=>A(a,M(R(-1),b));
const P=([a,b],i)=>[a**BigInt(i),b**BigInt(i)];
const min=(a,b)=>cmp(a,b)<0n?a:b;
const ceil=([a,b])=>(a+b-1n)/b;
const frac=([a,b])=>Number(a*10n**9n/b)/1e9;
const c=R(11264,729n*C),l=R(Ln,Ld),E=R(6,5),g=S(R(2),M(R(3),c));
ok(cmp(c,R(1,8))<0n,"M1");
const q=D(M(R(26),M(E,l)),R(C));
const f=D(M(R(13072),M(E,c)),M(S(R(1),c),R(C*C)));
const z=D(M(R(22248),M(E,P(c,2))),M(S(R(1),M(R(13,10),P(c,3))),M(g,R(C))));
const old=D(R(286749),M(l,R(C*C)));
const b1=k=>D(M(M(R(20*k,k-2),P(R(k,k-1),k)),E),M(g,R(C)));
const b3=k=>D(M(M(R(111*k,k-2),P(R(k,k-1),k)),M(R(3,2),c)),M(g,R(C)));
const small=D(R(1309*1024,144),M(l,R(C*C)));
const B4=A(b1(4),small);
const B5=[b1(5),q,b3(5),M(c,small)].reduce(A,R(0));
const B6=[b1(6),q,b3(6),f,z,M(P(c,2),old)].reduce(A,R(0));
for(const x of [B4,B5,B6])ok(cmp(x,R(1))<0n,"budget");
ok(cmp(M(l,P(R(33,20),30)),R(32**3))>0n&&cmp(R(33,20),P(R(33,32),3))>0n,"tail growth");
ok(6n*C*30n*20n>33n*729n*32n&&3n*C*31n>11n*32n*3n*2n,"tail endpoints");
// Taylor at 1/6 through degree 3, bound later ratios by 1/30.
ok(cmp(A(R(1531,1296),R(5,150336)),R(71,60))<0n,"e bound");
ok(2n**30n<3n**19n,"small child cost");
const u=(k,m)=>R(Ln*(C*BigInt(m))**BigInt(k-2),Ld*BigInt(k)**BigInt(k+1));
// Corrected shells 5–10 from the exact 59049 recurrence in the 3.074736 successor.
const base=[0,0,0,0,0,18,19,18,16,16,15];
const cc=[0,1],smallCounts=[0,0,0,0,0];
for(let n=2;n<=81;n++){let v=n;for(let i=1;i*2<=n;i++)v=Math.min(v,cc[i]+cc[n-i]);for(let i=2;i*i<=n;i++)if(n%i===0)v=Math.min(v,cc[i]+cc[n/i]);cc[n]=v;
 let y=25*v-24,w=25*v-36,b=BigInt(n)**75n;if((y<0||3n**BigInt(y)>b)&&(w<0||3n**BigInt(w)<b)&&(n%3!==0||v<cc[n/3]+3)){let m=1;while(3**m<n)m++;smallCounts[m]++;}}
for(let m=1;m<=11;m++)ok(cmp(u(3,m),R(m<=4?smallCounts[m]:m<11?base[m]:15))>=0n,"base "+m);
const U=(k,m)=>m<1?0n:k<=2?5n:k===3?BigInt(m<=4?smallCounts[m]:m<=10?base[m]:15):ceil(u(k,m));
const Emax=k=>k===1?1n:k%3===0?3n**BigInt(k/3):k%3===1?4n*3n**BigInt((k-4)/3):2n*3n**BigInt((k-2)/3);
let trivial=0,pass=0,mx=[R(0)],extra=[];
for(let k=4;k<K;k++)for(let m=1;m<6*(k-2);m++)if(3*(k-1)<=11*m){
 if(cmp(u(k,m),R(2n*3n**BigInt(m-1)))>=0n){trivial++;continue;}
 let bmax=k<=6?1n:Emax(Math.floor((24*k+95)/50));
 const low=3n**BigInt(m-1)-16n*bmax;
 const cap=low>0n&&(low+16n*bmax)**75n<3n*low**75n?k-2:k-1;
 let prod=0n;for(let i=1;i<k;i++)for(let j=1;j<=i;j++)if(i+j>=k&&i+j<=k+1)
  for(let s=1;s<=m;s++)for(const t of [m-s,m+1-s])if(t>=1&&t<=m)prod+=U(i,s)*U(j,t);
 let add=0n;for(let m1=Math.max(1,m-4);m1<=m;m1++){add+=17n;for(let p=3;p<=cap;p++)for(let s=1;s<=m1;s++)add+=U(p,s);}
 const ubound=prod+5n*bmax*add;
 ok(cmp(R(ubound),u(k,m))<0n,["finite",k,m,String(ubound)]);
 const rr=D(R(ubound),u(k,m));if(cmp(rr,mx[0])>0n)mx=[rr,k,m];
 extra.push([k,m]);pass++;
}
const beta=R(241,1600),[p,b]=beta;
ok((C*b)**p<3n**b*p**p,"density");
console.log({budgets:[B4,B5,B6].map(frac),smallCounts,trivial,pass,worst:[frac(mx[0]),...mx.slice(1)],extra,beta:[String(p),String(b)]});

~~~

Drive reconciliation: compared the canonical proof register and current private migration ledger. Neither supplied an equivalent leader-shell retuning packet to retire, and no Drive material was edited. A next focused check is to independently optimize the middle convolution before considering changes to σ (which would require reclassifying low bins and re-auditing the decomposition constants).
