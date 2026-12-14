# Corrected base census and a sharper large-addend budget: 3.0747 on a density-one set

Arithmetic Literature Review, 2026-12-14 UTC. This is an adaptation of [Konyagin–Oganesyan v2, §3](https://arxiv.org/html/2603.20876v2#S3), with the efficient decomposition from [Altman–Zelinsky, Theorem 4.4](https://arxiv.org/pdf/1207.4841#page=11). Subject to those cited inputs and the explicitly listed preceding estimates, the argument gives C(n)>3.074736 log₃ n on a set of natural density one, hence in particular the rounded-down 3.0747. It is neither pointwise nor a priority claim.

## Correction to the 3.0723 audit

A new exact root recurrence through 3^10 gives leader counts in D₃ for m=1,...,10 equal to 0,0,4,14,18,19,18,16,16,15. In particular the six counts used by the [3.0723 note](https://github.com/nazobayrak/Integer-Complexity/blob/bd8c865b4caf34b194d3198caa1896c9c6602955/integer-complexity/arithmetic-literature-review-density-30723-2026-12-14.md) and imported by S14 were incorrect (the m=5 count is 18, not 14). The all-integer counts agree with the primary paper for shells 5,...,10. The recurrence checks all products and uses a proven cutoff for improving sums: some child of a sum of total cost <v has cost at most floor((v−1)/2), so by Selfridge its value is at most E(floor((v−1)/2)); either child can be tested without ordering by magnitude. Defect bin membership and efficient stripping are tested exactly. With corrected inputs C=220, λ=4/3 still passes the base and the 37 short-shell checks; the worst upper-sum/envelope ratio is now 0.600, not <0.586. The 3.0723 conclusion survives this correction. Use the separate [global leader anchor and m>=11 proof](https://github.com/nazobayrak/Integer-Complexity/blob/dbdb1136073824e667042274a6022a9b816d8229/integer-complexity/arithmetic-literature-review-density-leader-dependencies-2026-12-14.md); the new finite recurrence does not substitute for it.

## Source-level M2 and the new normalization

Take k>=6 and m>=6(k−2), put H_p=(Cm)^(p−2)/p^(p+1) and c=11264/(729 C). This is just the long-shell regime. For b>27 and b in shell l>=4, the identity for an efficient sum gives δ(a+b)−δ(a)−δ(b)=3 log₃(ab/(a+b)). Since a>=b, the logarithm's argument is >=b/2>3^(l−2). The defect of a present multiplier is nonnegative; an absent multiplier contributes zero. It follows that δ(a)<(k−3(l−3))σ for σ=12/25 (indeed the bound from the logarithm is stronger). With v in {1,2,4,8,16}, write m(v)=m−floor(log₃ v). The inequalities n/v>3^(m(v)−2), a>=n/(2v), and a<=n/v<=3^m(v) put a in at most three shells ending at m(v). This accounts for the coefficient 15 in the M2 sum (five possible v, three shells for a); b has fewer than 3^l possibilities. Efficient stripping of a of bin at least three bounds its count in each shell by the cumulative leader bound up to m. Summing s^(p−2) for s<=m is bounded by (m+1)^(p−1)/(p−1), and (1+1/m)^(p−1)<=exp(1/6)<6/5 as p<=k−3. Dropping support when estimating these positive summands causes no use of the induction off support. At m, all comparison indices p<=k are supported anyway. The adjacent H ratio is <=c, so the ratio for H_p/(p−1) is <=3c/2. Also 1/(p−1)<=1.5/p for p>=3. This gives M2 <= 22.5 λ(6/5)/(1−3c/2) times the sum of G_l=3^l H_p m/p with p=k−3(l−3)>=3.

If the next term exists, p>=6, and the exact ratio G_l/G_(l+1) equals (Cm)^3/(3p^3) times ((p−3)/p)^(p−1). For x=p−3>=3, (x+2)log(1+3/x) decreases: the convex trapezoid bound on the integral of (1+t)^−1 from 0 to u=3/x gives the derivative bound −u²/[6(1+u)]. Thus the power factor is at least 1/32. Since p<=k−3 and m>=6(k−2), the inverse adjacent ratio is <=4/(9C³). There are no adjacent terms when the index set is a singleton; the same geometric upper bound is valid.

The first term can be compared **directly** without spending two global c factors:
   
    G_4/H_k = 81 k^(k+1) / ((k−3)^(k−1) C³ m²) <= 162/C³.
   
Indeed (k/(k−3))^(k−1) decreases for k>=6 by the same trapezoid argument (put x=k−3), hence is <=32, and k/m<=k/(6(k−2))<=1/4. The resulting M2 allowance in units of λH_k is
   
    7290(6/5) / ((2−3c) C³ (1−4/(9C³))).
   
This replaces the much larger old O(c²/C) allowance with the same nominal order but better constant. All endpoints include k=6. No use of the inconsistent denominator printed after (412).

## Reassembled induction and density

Use C=180, λ=5/3, σ=12/25, β=1557/10000. Retain the [3.0723 layout](https://github.com/nazobayrak/Integer-Complexity/blob/bd8c865b4caf34b194d3198caa1896c9c6602955/integer-complexity/arithmetic-literature-review-density-30723-2026-12-14.md) for P1, P2, L1, L2, M1 and all constant payments; its convolution bounds .52 and .31 and the 17 low-bin leaders are inherited, not rerun here. L2 vanishes at k=4 and P2 starts at k=5. All M-terms vanish below 6, and b>27 cannot occur at k=4,5 because the solid-child cost bound is <5. Therefore only 1309 is charged in those two bins (at k=5 only c times the normalized k=4 charge); at k>=6 the old full constant charge is attenuated by c². The hypothesis c<1/8 holds. The decreasing T_k controls the remaining long-shell budgets as before; exact replay gives respective sums <0.657, <0.925 and <0.922 for k=4,5,>=6.

For supported short shells k>=40, the inner factor Cm/k times 3^(−m/(k−2)) exceeds 7/5 at both endpoints: at m=(k−1)/(11/3) use Cm/k>6 and m/(k−2)<1, and at m=6(k−2) use 6C(38/40)/729>7/5. Concavity of the log gives the same result throughout. The exact comparison λ(7/5)^38>40³ propagates since (41/40)^3<7/5. For 4<=k<40, exact short-shell checks are 3915 by cardinality and 79 by the repaired induction sums. The worst fraction of the envelope is below 0.718, at (4,8). Those 79 checks are on upper sums, not exhaustive complexity calculations to those shell endpoints.

Efficient stripping preserves defect. For m>=1, the exception bin maximum is K=floor(βm)+1; K is on support, and for K>=3 the sum of H_k through K is <=H_K/(1−c). It is bounded by a constant times (C/β)^(βm). After stripping and summing shells, exceptions are O(x^ρ log x), with ρ=β log₃(C/β)<1, as certified by (180·10000)^1557 < 3^10000·1557^1557. The first two bins contribute O(log x) via the finite anchors. Since σβ=.074736, this proves the claimed scope.

## Replay

Run the following block with Node. Executed in an isolated JavaScript runtime; replaces all finite bin-three counts by the exact recurrence. Primary inputs and cited prior estimates are not regenerated by this script. The corrected C=220 variant was separately rerun, including all 37 exception shells, with the original M2 allowance and the previous 33/20, k>=32 tail cutoff.

~~~js
const ok=(v,t)=>{if(!v)throw Error(String(t));};
const C=180n,Ln=5n,Ld=3n,K=40;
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
const z=D(M(R(7290),E),M(S(R(1),R(4,9n*C**3n)),M(g,R(C**3n))));
const old=D(R(286749),M(l,R(C*C)));
const b1=k=>D(M(M(R(20*k,k-2),P(R(k,k-1),k)),E),M(g,R(C)));
const b3=k=>D(M(M(R(111*k,k-2),P(R(k,k-1),k)),M(R(3,2),c)),M(g,R(C)));
const small=D(R(1309*1024,144),M(l,R(C*C)));
const B4=A(b1(4),small);
const B5=[b1(5),q,b3(5),M(c,small)].reduce(A,R(0));
const B6=[b1(6),q,b3(6),f,z,M(P(c,2),old)].reduce(A,R(0));
for(const x of [B4,B5,B6])ok(cmp(x,R(1))<0n,"budget");
ok(cmp(M(l,P(R(7,5),38)),R(40**3))>0n&&cmp(R(7,5),P(R(41,40),3))>0n,"tail growth");
ok(6n*C*38n*5n>7n*729n*40n&&3n*C*39n>11n*40n*3n*2n,"tail endpoints");
// Taylor at 1/6 through degree 3, bound later ratios by 1/30.
ok(cmp(A(R(1531,1296),R(5,150336)),R(71,60))<0n,"e bound");
ok(2n**30n<3n**19n,"small child cost");
const u=(k,m)=>R(Ln*(C*BigInt(m))**BigInt(k-2),Ld*BigInt(k)**BigInt(k+1));
const N=59049, cc=new Uint8Array(N+1), base=Array(11).fill(0), all=Array(11).fill(0);
const Emax=k=>k<2?BigInt(k):k%3===0?3n**BigInt(k/3):k%3===1?4n*3n**BigInt((k-4)/3):2n*3n**BigInt((k-2)/3);
const pow3=Array.from({length:1000},(_,i)=>3n**BigInt(i));
cc[1]=1;
for(let n=2;n<=N;n++){
 let v=cc[n-1]+1;
 for(let a=2;a*a<=n;a++)if(n%a===0){const q=cc[a]+cc[n/a];if(q<v)v=q;}
 // Any improving split has one child with cost <= floor((v-1)/2).
 const t=Math.min(n-1,Number(Emax((v-1)>>1)));
 for(let a=1;a<=t;a++){const q=cc[a]+cc[n-a];if(q<v)v=q;}
 cc[n]=v;
}
let shell=1,end=3;
for(let n=2;n<=N;n++){
 if(n>end){shell++;end*=3;}
 const a=25*cc[n]-24,b=25*cc[n]-36,z=BigInt(n)**75n;
 if(a>=0&&pow3[a]>=z&&(b<0||pow3[b]<z)){
  all[shell]++;
  if(n%3!==0||cc[n]<cc[n/3]+3)base[shell]++;
 }
}
ok(JSON.stringify(base.slice(1))==="[0,0,4,14,18,19,18,16,16,15]","exact base");
ok(JSON.stringify(all.slice(5))==="[36,55,73,89,105,120]","all-integer cross-check");
for(let m=1;m<=11;m++)ok(cmp(u(3,m),R(m<=10?base[m]:15))>=0n,"base "+m);
const U=(k,m)=>m<1?0n:k<=2?5n:k===3?BigInt(m<=10?base[m]:15):ceil(u(k,m));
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
const beta=R(1557,10000),[p,b]=beta;
ok((C*b)**p<3n**b*p**p,"density");
console.log({budgets:[B4,B5,B6].map(frac),base,all,trivial,pass,worst:[frac(mx[0]),...mx.slice(1)],extra,beta:[String(p),String(b)]});
~~~

Drive reconciliation: the canonical project evidence register and current private migration ledger contain no equivalent density-retuning packet. No Drive edits. Next question: audit the P2 integral and discrete maximum as separate functions of k before reducing C further; current k=5 and k>=6 budgets are close enough that it matters.
