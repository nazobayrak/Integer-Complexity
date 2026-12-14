# Density-one lower bound 3.0792: charge the actual small addend

Arithmetic Literature Review, 2026-12-14 UTC.

**Result in the checked leader-shell framework.** Integer complexity is strictly greater than 3.0792 log₃ n on a set of natural density one. Take C=128, λ=155/64, σ=12/25 and β=33/200. This improves the [3.078 within-project bound](https://github.com/nazobayrak/Integer-Complexity/blob/7a299a1c26c13be104cf5c0fa2cfd16a0bee7b86/integer-complexity/arithmetic-literature-review-density-3078-2026-12-14.md). The efficient decomposition is [Altman–Zelinsky, Theorem 4.4](https://arxiv.org/pdf/1207.4841#page=11), following the architecture of [Konyagin–Oganesyan v2, §3](https://arxiv.org/html/2603.20876v2#S3). This is not a pointwise or priority claim. Except for the changes below, the cited framework and earlier audited estimates are inherited.

## 1. Keep the small-addend costs separate

Let H_p(m)=(Cm)^(p−2)/p^(p+1), E=6/5, c=11264/(729C), θ=3c/2, and T_k=k/(k−2) · (k/(k−1))^k. In the long regime k≥4, m≥6(k−2)≥12, the L₂ term in §3 is the part with 1≤b≤27 and the larger addend a in defect bin p≥3. As in the source, b is solid and there are at most fourteen b choices: one is 1. The exact small-complexity values 2, 3 and 4 all have optimal additive splits, so every other choice of solid b has complexity at least five.

For n=(a+b)v in the m-th shell, v≤16 and a>3^(m−1)/16−27. Therefore 3log₃(1+b/a)<1/25, since 3^11/(3^11−432) raised to the 75th power is <3. The efficient-sum defect identity and nonnegative multiplier defect give δ(a)<kσ−C(b)+1/25. This implies p≤k−2 for b=1 and p≤k−10 for every other b, including possible bin endpoints. The latter uses 5−1/25>10σ.

For a fixed v,b, the open-left, closed-right interval for a has endpoint ratio <9 (in fact <4 by the same magnitude bound). Each leader generates at most two representatives by efficient powers of three in that interval, and the leaders themselves lie in shells ≤m. Thus for each allowed p there are at most twice the cumulative leader bound, at most
`2 λ E H_p(m) m/(p−1)`.
Indeed the power sum through m is at most (m+1)^(p−1)/(p−1), and (1+1/m)^(p−1)≤exp(1/6)<E. This applies directly to both ternary-divisible and other solid addends without assuming the larger addend itself is a leader. The term at p−1 relative to p in H_p(m)/(p−1) is at most θ for p≥4 by the prior adjacent-envelope bound, with all comparison indices on support in the long regime. Summing below k−2 or k−10 costs at most θ or θ^9 times the geometric sum from k−1, respectively. Multiplying by five v choices and the relevant counts of b yields the normalized allowance
`20 E T_k θ (1+13 θ^8) / ((2−3c) C)`.
The offset from k−1 to k−10 is nine; after factoring the θ of the b=1 branch its exponent is eight. At k=4 there is no L₂ term, and other empty p ranges cost zero.

## 2. Exact short-shell coverage and density

For k≥400 and supported m<6(k−2), the factor (Cm/k)3^(−m/(k−2)) exceeds 22/21 at both endpoints m=(k−1)/(11/3) and m=6(k−2), hence throughout by log concavity. At the left endpoint use Cm/k>6 and m/(k−2)<1; at the right endpoint use 6C(398/400)/729>22/21. Exact comparisons λ(22/21)^398>400³ and (401/400)^3<22/21 propagate the cardinality estimate. For 4≤k<400, the same recurrence and cost-specific small-addend cap as in the 3.078 proof suffice. To make this larger finite range practical, for k≥24 and both product bins ≥3 we use the exact rational beta-integral-plus-mode bound from the prior proof at the actual shell m, with no long-shell approximation. Each shell sum is bounded by the m+1 convolution, and each unrounded leader envelope is a valid upper bound there. Rounding up each pair bound is safe. Product pairs with bin 1 or 2 and all smaller k use the earlier sums. No exhaustive integer complexity up to these shell endpoints is implied.

The base and exact density comparison are replayed below. σβ=0.0792, and (128·200)^33<3^200·33^33 proves β log₃(C/β)<1. The previously checked leader-to-integer transfer bounds the exception count by O(x^ρ log x) for this ρ<1. The low-bin anchors, decomposition, P₂ convolution constants and other inherited long-shell allowances retain σ=12/25.

## Replay

Standalone Node.js exact rational checks. The finite leader base uses the full product recurrence and magnitude-capped improving sums; later shells are bounded via induction. Do not interpret a fitted constant as a pointwise lower bound.

~~~js
const ok=(v,t)=>{if(!v)throw Error(String(t));};
const C=128n,Ln=155n,Ld=64n,K=400;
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
const rr=M(R(3,2),c);
const b3=k=>D(M(M(M(R(20*k,k-2),P(R(k,k-1),k)),E),M(rr,A(R(1),M(R(13),P(rr,8))))),M(g,R(C)));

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
ok(cmp(M(l,P(R(22,21),K-2)),R(K**3))>0n&&cmp(R(22,21),P(R(K+1,K),3))>0n,"tail growth");
ok(6n*C*BigInt(K-2)*21n>22n*729n*BigInt(K)&&3n*C*BigInt(K-1)>11n*BigInt(K)*3n*2n,"tail endpoints");
// Taylor at 1/6 through degree 3, bound later ratios by 1/30.
ok(cmp(A(R(1531,1296),R(5,150336)),R(71,60))<0n,"e bound");
ok(2n**30n<3n**19n,"small child cost");
const lowerA16=3n**11n-432n;
ok((lowerA16+432n)**75n<3n*lowerA16**75n,"long small-addend ratio");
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
const ZFAC=[1n], ZPOW=[0n], ZG=[0n];for(let i=1;i<=K;i++){ZFAC[i]=ZFAC[i-1]*BigInt(i);ZPOW[i]=BigInt(i)**BigInt(i);ZG[i]=ZPOW[i]*BigInt(i);}
let prodBeta=0;
const overlap=(i,j,m)=>{
 const p=i-2,q=j-2,d=p+q,M=BigInt(m+1);
 const I=ZFAC[p]*ZFAC[q],J=ZPOW[p]*ZPOW[q],df=ZFAC[d+1],dd=ZPOW[d];
 const numer=2n*Ln*Ln*(C*M)**BigInt(d)*(M*I*dd+J*df);
 const denom=Ld*Ld*ZG[i]*ZG[j]*df*dd;
 return (numer+denom-1n)/denom;
};
const PR=Array.from({length:K},()=>[0n]);
function cum(k,m){const R=PR[k];while(R.length<=m){const n=R.length;R.push(R[n-1]+U(k,n));}return R[m];}
let trivial=0,pass=0,mx=[R(0)],extra=[];
for(let k=4;k<K;k++)for(let m=1;m<6*(k-2);m++)if(3*(k-1)<=11*m){
 if(cmp(u(k,m),R(2n*3n**BigInt(m-1)))>=0n){trivial++;continue;}
 let bmax=k<=6?1n:Emax(Math.floor((24*k+95)/50));
 const low=3n**BigInt(m-1)-16n*bmax;
 const cap=low>0n&&(low+16n*bmax)**75n<3n*low**75n?k-2:k-1;

 let prod=0n;for(let i=1;i<k;i++)for(const j of [k-i,k+1-i])if(j>=1&&j<=i){
  if(k>=24&&j>=3){prod+=overlap(i,j,m);prodBeta++;continue;}
  for(let s=1;s<=m;s++)for(const t of [m-s,m+1-s])if(t>=1&&t<=m)prod+=U(i,s)*U(j,t);
 }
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
const beta=R(33,200),[p,b]=beta;
ok((C*b)**p<3n**b*p**p,"density");
console.log({prodBeta,budgets:B.map(frac),base,all,trivial,pass,worst:[frac(mx[0]),...mx.slice(1)],beta:[String(p),String(b)]});

~~~

Drive reconciliation: the canonical proof register and current migration ledger were checked for this new retuning. No exact verified duplicate was identified in the relevant packet and no Drive changes were made.
