# A density-one lower bound of 3.078 from a sharper product split

Arithmetic Literature Review, 2026-12-14 UTC.

**Result within the checked leader-shell framework.** Integer complexity is strictly greater than `3.078 log₃ n` on a set of natural density one. Take C=140, λ=15/7, σ=12/25, β=13/80. This improves the [3.074736 proof](https://github.com/nazobayrak/Integer-Complexity/blob/518274be73d74614b18e66471530eb4f8979300c/integer-complexity/arithmetic-literature-review-density-30747-2026-12-14.md). It uses the efficient decomposition of [Altman–Zelinsky, Theorem 4.4](https://arxiv.org/pdf/1207.4841#page=11) and adapts [Konyagin–Oganesyan v2, §3](https://arxiv.org/html/2603.20876v2#S3). No pointwise or novelty/priority claim is made. The published decomposition and previously audited estimates below remain inputs.

Let H_k(m)=(Cm)^(k−2)/k^(k+1), u=λH, τ=11/3, c=11264/(729C). Use U_B(k,m) for the leader count in defect bin [(k−1)σ,kσ) and ternary shell (3^(m−1),3^m]. Induct on k to prove U_B≤u on support k−1≤τm. Keep the corrected recurrence for k=3, the 17 global low-bin anchors and the m≥11 base bound of 15 from the pinned papers/notes. An exact finite replay below independently regenerates all ten smaller shell counts and verifies the envelope (λC=300).

## 1. Product term P2 at low and high indices

P2 counts products of two leaders, both bins p,q≥3, p≥q, with p+q∈{k,k+1} and shells s,t where s+t is m or m+1. It is empty at k=4. Work in the long regime m≥6(k−2). Keep both bin sums separately for k=5,…,15. For each pair p,q, put d=p+q−4. Drop the support for an upper bound and replace the two shell sums by twice the m+1 sum, using monotonicity in the second shell. For f(x)=x^(p−2)(m+1−x)^(q−2), the sum on integer interior samples is ≤ integral plus maximum: shift the unit intervals toward the maximum on the increasing and decreasing parts, leaving at most one sample uncovered. The exact beta integral factor is I=(p−2)!(q−2)!/(d+1)! in units of (m+1)^(d+1); the maximum factor is J=(p−2)^(p−2)(q−2)^(q−2)/d^d in units of (m+1)^d. Normalize by λH_k. With E=6/5 (larger than exp(1/6)), the resulting per-pair allowance is bounded by

    (2 E λ k^(k+1) / (C p^(p+1) q^(q+1))) · (I + J/[6(k−2)])

for p+q=k+1, and by that same expression divided by C·6(k−2) for p+q=k. The bound follows by replacing every remaining negative power of m by its value at 6(k−2) and (1+1/m)^(d+1) by E. No finite samples in m substitute for this uniform estimate.

For k≥16 use the previously audited Beta-plus-maximum bound 26 E λ/C, but improve its factor four in the estimate after the first P2 sum of the published §3. The contribution with lower q−1 never exceeds r_* times the higher raw envelope, including the case where the higher index falls just outside support. In fact a supported lower bin implies t≥(q−2)/τ and q≥4, so
   
    H_(q−1)(t)/H_q(t) = (q/(Ct))(q/(q−1))^q
                      ≤ r_* := 2τ(4/3)^4/C.

Extending the larger raw branch to all ordered p in [3,k−2], and similarly bounding both shell sums, replaces four by 2(1+r_*). The previously audited convolution constants .52 and .31 bounding the sums in source (25) and (26) are inherited here; the sole rescaling gives the tail allowance 13(1+r_*)Eλ/C. This extension uses no induction hypothesis at an unsupported point. The exact local treatment and the sharpened tail bound are both on the same P2 overcount, not two expenses to be added.

## 2. Long-shell constants and short-shell repair

Keep the pinned preceding P1, L2, M1 and sharpened M2 normalized inequalities. Their hypotheses hold (in particular c<1/8) and T_k in P1/L2 decreases. For k=4,5, the solid child b must be 1 because C(b)<kσ+3log₃2<5, and 2,3,4 all have optimal sums. Thus L1≤5·2·17=170 by the shifted shell ratio <9, as in source (28), and Q_k≤9 still, so the constant allowance at k=4 uses 179 rather than 1309. At k=5 multiply it by max H4/H5=5^6/(18·4^5 C) using m≥18. For k≥6 use the earlier coarse absolute charge (286749/(λ C²) in units of λH4), but attenuate it by H4/H6≤6^7/(24²·4^5 C²), then H6≤H_k by the on-support adjacent ratio. This is much sharper than c². Exact normalized long-shell budgets are <.939 for each of k=4,…,15, and <.962 at k≥16 by evaluating the uniform tail allowance and the decreasing T bound at 16.

For the short regime m<6(k−2) with k≥128, the factor (Cm/k)3^(−m/(k−2)) exceeds 9/8 across the supported interval by log concavity and two endpoint checks. At its left endpoint Cm/k>6 and m/(k−2)<1. At its right endpoint use 6C(126/128)/729>9/8. Exact comparisons λ(9/8)^126>128³ and (129/128)^3<9/8 let the same inequality propagate thereafter, so the whole ternary shell fits.

For k<128 in the short regime the exact arithmetic check uses 44,547 cardinality cases and 459 exceptional sums. The product count is the complete prior upper sum; we may set unsupported U bounds to zero. For additive witnesses a+b times an allowed multiplier with a≥b, use the preceding five-shell bound on a. If the ratio test certifies 3log₃(1+b/a)<.04 for all b up to b_max, further group by the **exact** cost ℓ=C(b). Efficiency and nonnegative multiplier defect give δ(a)<kσ−ℓ+.04. The contributing bin p therefore satisfies p≤ceil((24k+2−50ℓ)/24); if that cap is nonpositive there are no witnesses. Count at most E(ℓ) possible b at cost ℓ and sum the corresponding prior shell bounds, not the full higher-defect allowance for each b. If the ratio test fails, use the preceding coarse b_max bound and p≤k−1. This is an overcount in both cases with no unseen lower-bin assumptions. The largest normalized exceptional upper sum is <.922, attained at (4,8).

## 3. Density transfer and replay

Efficient ternary stripping preserves defect, and the cumulative leader-envelope argument from the pinned preceding proof applies unchanged. Since σβ=.078 and (140·80)^13<3^80·13^13, ρ=β log₃(140/β)<1, and the exceptions have count O(x^ρ log x). This includes equality in the exceptions, giving the strict inequality on a density-one set. Sparse powers of three preclude a pointwise interpretation.

The following standalone JavaScript exactly checks the corrected base, all new numerical estimates, both support endpoints, the short-shell allowance and the density comparison. The product sum coefficients used in the finite regime are integers/rationals; the display truncates only after the inequalities are checked. It does not evaluate integer complexity in the large short shells. No Drive duplicate matched this new packet in the canonical register or private migration ledger; no Drive edits. Next bottleneck: optimize the L2 coefficient and test sharper large-k truncation before changing σ.

~~~js
const ok=(v,t)=>{if(!v)throw Error(String(t));};
const C=140n,Ln=15n,Ld=7n,K=128;
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0];
const R=(n,d=1n)=>[BigInt(n),BigInt(d)];
const M=([a,b],[c,d])=>[a*c,b*d],D=([a,b],[c,d])=>[a*d,b*c],A=([a,b],[c,d])=>[a*d+b*c,b*d],S=(a,b)=>A(a,M(R(-1),b));
const P=([a,b],i)=>[a**BigInt(i),b**BigInt(i)];
const min=(a,b)=>cmp(a,b)<0n?a:b;
const ceil=([a,b])=>(a+b-1n)/b;
const frac=([a,b])=>Number(a*10n**9n/b)/1e9;
const c=R(11264,729n*C),l=R(Ln,Ld),E=R(6,5),g=S(R(2),M(R(3),c));
ok(cmp(c,R(1,8))<0n,"M1");
const qTail=D(M(M(R(13),A(R(1),R(2n*11n*4n**4n,3n*3n**4n*C))),M(E,l)),R(C));
const f=D(M(R(13072),M(E,c)),M(S(R(1),c),R(C*C)));
const z=D(M(R(7290),E),M(S(R(1),R(4,9n*C**3n)),M(g,R(C**3n))));
const old=D(R(286749),M(l,R(C*C)));
const b1=k=>D(M(M(R(20*k,k-2),P(R(k,k-1),k)),E),M(g,R(C)));
const b3=k=>D(M(M(R(111*k,k-2),P(R(k,k-1),k)),M(R(3,2),c)),M(g,R(C)));

const small=D(R(179*1024,144),M(l,R(C*C)));
const mid=D(R(5n**6n,18n*4n**5n),R(C)); // H4/H5 at m>=18
const later=D(R(6n**7n,24n**2n*4n**5n),R(C*C)); // H4/H6 at m>=24
const fac=n=>{let b=1n;for(let i=2n;i<=n;i++)b*=i;return b;};
const qExact=(k)=>{
 let out=R(0);const m=R(6*(k-2));
 for(let p=3;p<k;p++)for(let q=3;q<=p&&q<k;q++)if(p+q===k||p+q===k+1){
  let d=p+q-4;
  let beta=R(fac(p-2)*fac(q-2),fac(d+1)), peak=R(BigInt(p-2)**BigInt(p-2)*BigInt(q-2)**BigInt(q-2),BigInt(d)**BigInt(d));
  let denominator=R(BigInt(p)**BigInt(p+1)*BigInt(q)**BigInt(q+1));
  let term=A(beta,D(peak,m));
  if(p+q===k)term=D(term,M(R(C),m));
  out=A(out,D(term,denominator));
 }
 return D(M(R(2n*BigInt(k)**BigInt(k+1)),M(E,M(l,out))),R(C));
};
const B=[A(b1(4),small)];
for(let k=5;k<=16;k++){
 let q=k===16?qTail:qExact(k);
 B.push([b1(k),b3(k),q,...(k===5?[M(mid,small)]:[f,z,M(later,old)])].reduce(A,R(0)));
}
for(const [i,x] of B.entries())ok(cmp(x,R(1))<0n,["budget",i+4,frac(x)]);
ok(cmp(M(l,P(R(9,8),K-2)),R(K**3))>0n&&cmp(R(9,8),P(R(K+1,K),3))>0n,"tail growth");
ok(6n*C*BigInt(K-2)*8n>9n*729n*BigInt(K)&&3n*C*BigInt(K-1)>11n*BigInt(K)*3n*2n,"tail endpoints");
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
const HM=Array.from({length:K},()=>new Map());
const U=(k,m)=>{
 if(m<1||3*(k-1)>11*m)return 0n;
 if(k<=2)return 5n;if(k===3)return BigInt(m<=10?base[m]:15);
 if(!HM[k].has(m))HM[k].set(m,ceil(u(k,m)));
 return HM[k].get(m);
};
const PR=Array.from({length:K},()=>[0n]);
function cum(k,m){const R=PR[k];while(R.length<=m){const n=R.length;R.push(R[n-1]+U(k,n));}return R[m];}
let trivial=0,pass=0,mx=[R(0)],extra=[];
for(let k=4;k<K;k++)for(let m=1;m<6*(k-2);m++)if(3*(k-1)<=11*m){
 if(cmp(u(k,m),R(2n*3n**BigInt(m-1)))>=0n){trivial++;continue;}
 let bmax=k<=6?1n:Emax(Math.floor((24*k+95)/50));
 const low=3n**BigInt(m-1)-16n*bmax;
 const cap=low>0n&&(low+16n*bmax)**75n<3n*low**75n?k-2:k-1;

 let prod=0n;for(let i=1;i<k;i++)for(const j of [k-i,k+1-i])if(j>=1&&j<=i)
  for(let s=1;s<=m;s++)for(const t of [m-s,m+1-s])if(t>=1&&t<=m)prod+=U(i,s)*U(j,t);
 const lmax=k<=6?1:Math.floor((24*k+95)/50),shellA=[0n,0n,0n];
 let count=0n;const lowShell=Math.max(1,m-4);
 for(let m1=lowShell;m1<=m;m1++)count+=17n;
 shellA[1]=shellA[2]=count;
 for(let p=3;p<=cap;p++){
  for(let m1=lowShell;m1<=m;m1++)count+=cum(p,m1);
  shellA[p]=count;
 }
 let add=0n;
 if(cap===k-2){
  for(let ell=1;ell<=lmax;ell++){
   const p=Math.min(cap,Math.ceil((24*k+2-50*ell)/24));
   if(p>=1)add+=Emax(ell)*shellA[p];
  }
 }else add=bmax*shellA[cap];
 const ubound=prod+5n*add;
 ok(cmp(R(ubound),u(k,m))<0n,["finite",k,m,String(ubound)]);
 const rr=D(R(ubound),u(k,m));if(cmp(rr,mx[0])>0n)mx=[rr,k,m];
 extra.push([k,m]);pass++;
}
const beta=R(13,80),[p,b]=beta;
ok((C*b)**p<3n**b*p**p,"density");
console.log({budgets:B.map(frac),base,all,trivial,pass,worst:[frac(mx[0]),...mx.slice(1)],beta:[String(p),String(b)]});
~~~
