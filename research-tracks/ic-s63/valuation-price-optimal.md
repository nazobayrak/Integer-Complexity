# Optimal valuation-only surcharge (S63 continuation)

Integrates S63 README with integer-complexity/scale-potential-and-lifted-box-certificates.md (blob 1150876f92c7969c1e3ef88850cafe32fcf2d2d6, section 2 rational potential) and smooth-defect-rigidity-and-penalty-saturation.md (blob 16cf7b9098ffea5083e7a39306a77017fb2e865a, sections 1–4). The latter tracks formula-dependent robust valuation, which is NOT ordinary endpoint valuation. No claim of priority or exhaustive deduplication.

Theorem. Among all functions P(1)=1, P(n)=3 log_3 n+g(v2(n)) for n>=2, g(0)=0, satisfying subadditivity under + and ×, there is a pointwise greatest surcharge:
g(0)=0; g(m)=m L for 1<=m<=9; g(m)=1+3 log_3(1-2^(-m)) for m>=10, where L=2-3 log_3 2. In particular C(n)>=ceil(P(n)). This is an elementary formula theorem, not a transfer of spectral wire cost.

Necessity: 1+1 and 1+2 force g(1)=L. Products of twos give g(m)<=mL. For m>=2, the split 1+(2^m-1) gives g(m)<=h(m)=1+3 log_3(1-2^-m). Thus the proposed g is the upper envelope min(mL,h(m)) for m>=2. h is increasing and concave on positive reals. h(2)=2L; h(9)>9L by 3*511^3>3^18; concavity implies h(m)>=mL for 2..9. For m>=10, mL>=10L>1>h(m). Hence the displayed branches. g is increasing, nonnegative, strictly below 1, and g(m)>=L for m>=1.

Sufficiency: multiplication with a unit is immediate. With nonunits need g(s+t)<=g(s)+g(t). If either valuation is zero this is equality. If both <=9 then use g(s+t)<= (s+t)L. Otherwise one >=10 and the other >=1, so g(s)+g(t)>=h(10)+L>1>g(s+t); the strict inequality follows from 3*(1023/1024)^3*(9/8)>3.

Addition: 1+1 is equality. For 1+b, b even, g(v2(b))>=L and 1+3 log_3(b/(b+1))>=-L, so the inequality holds. For b odd >=3, if m=v2(b+1)>=2, b>=2^m-1 gives available slack >=h(m)>=g(m); if m=1 then b>=5 and available slack >=1+3 log_3(5/6)>L. For a,b>=2 with unequal valuations, output valuation is the smaller and g is nonnegative; also ab>=a+b. With equal valuations, (2,2) is equality. Otherwise ab/(a+b)>=3/2: if odd both >=3, if even and one is 2 the other must be >=6, otherwise both >=4. Thus real slack >=3 log_3(3/2)>1>g(v2(a+b)). This proves all cases and the pointwise maximality theorem.

Rational synthesis: define W(m)=3^g(m). It equals (9/8)^m for m<=9 and 3(1-2^-m)^3 otherwise. For any expression E with value n>=2 and cost c, R(E)=3^c/n^3>=W(v2(n)); at the unit R(E)>=3. These are explicit rational weights in the existing scale-potential framework, on infinitely many valuation cells; the case proof certifies all transitions without finite truncation. To exclude trial t compare W(v2(n))*n^3>3^t by exact integer arithmetic. Since W<3, at most one integer leaf is gained over the scalar log ceiling. On n=2^m with m>=10 the bound reduces to ceil(1+3 log_3(2^m-1)); no new dyadic endpoint asserted.

Exact DP validation through 4096: C(1)=1, C(n)=min over a<=n/2 of C(a)+C(n-a), and over proper factor pairs C(a)+C(n/a). BigInt rational ceiling tests yield 400 improvements over the scalar logarithmic ceiling, zero overshoots of C. First examples (n, scalar, new, exact): (26,9,10,10), (38,10,11,11), (52,11,12,12), (56,11,12,12), (76,12,13,13), (78,12,13,13), (80,12,13,13), (104,13,14,14). This is comparison against scalar ceiling, not against all existing defect or integer-break bounds. Replay below.

Pinned window controls from b5dde584e9e14871adc571c0856eed78a10be209: for j>=1, v2(3^k-3^(k-2^j))=j+2. The corrected surcharge gives exactly the scalar ceiling at j=1 (3k) and at most 3k+1 thereafter; the existing exact window cost is 3k+j-1. In particular the old invalid price's two-leaf gains at j>=8 disappear. The stronger ternary-digit machinery remains necessary. The window theorem is inherited, not replayed.

Audit of prior S63: linear coefficient obstruction and smallest-output proof remain valid; scalar growth inequality n<=3^(C(n)/3) is valid, but the previously stated chain 2^v<=n<=3^(C/3) is merely a weak necessary condition. The new nonlinear price is maximal only within the specified valuation-only, fixed-real-coefficient, locally subadditive class. A different induction or formula-dependent resource is not ruled out.

## Replay (Node.js)
```js
const N=4096;
function v(n){let m=0;while(n%2===0){m++;n/=2}return m}
function weight(m){if(m<=9)return [9n**BigInt(m),8n**BigInt(m)];let t=2n**BigInt(m);return [3n*(t-1n)**3n,t**3n]}
let c=[0,1],improved=0,bad=0;
for(let n=2;n<=N;n++){
 let best=n;
 for(let a=1;a<=n/2;a++){
  best=Math.min(best,c[a]+c[n-a]);
  if(a>1&&n%a===0)best=Math.min(best,c[a]+c[n/a]);
 }
 c[n]=best;
 let x=BigInt(n)**3n,[u,w]=weight(v(n)),s=0,q=0;
 while(3n**BigInt(s)<x)s++;
 while(3n**BigInt(q)*w<x*u)q++;
 if(q>s)improved++;
 if(q>best)bad++;
}
if(improved!==400||bad!==0)throw Error('mismatch');
console.log({N,improved,bad});
```
Only S63 directory written; no Drive, Codex, shared index edits.
