# S57 synthesis: joint divisibility cutoff for dependent-power weighted menus

Sources: 4be2e3fd341c680fd7b290ccb78cba21ea22e99a/research-tracks/ic-s57/dependent-power-logarithmic-tail-dec15-late.md; d59d795e76b68b4d561692e4fb1f65e43837a4c4/arithmetic-trees/general-two-prime-cost-cones/README.md.

Scope: A_e=1+b^(e+j), b>=2, e,j nonnegative integers, augmented rational charge g(e)=gamma+beta*e, gamma>=0,beta>0; reusable declared positive arithmetic subtrees with separate operation fees, no sharing. Fix distinct primes p,r, nonnegative rational supporting row lambda, two independent tight fixed menu vectors and their lattice Lambda. Fixed menu reduced charges nonnegative. No claim about unrestricted formulas.

## Joint estimate
Write n=e+j>=1. Use the [exact dependent-power valuation theorem](dependent-power-logarithmic-tail-dec15-late.md#exact-valuations): an odd prime i not dividing b with even order 2m_i has valuation h_i+v_i(n) on n/m_i odd integer, zero otherwise, where h_i=v_i(b^m_i+1). Other odd primes contribute zero. The same theorem bounds the binary contribution by H_2=v_2(b+1) for odd b, zero for even b. Define J to be active odd primes, H_i=h_i there and zero for inactive primes; C=sum lambda_i H_i. Treat n=0 separately (atom 2). Set W=max_{i in J}lambda_i and a=min J; empty J gives W=0,a=2. Since product_{i in J} i^v_i(n) divides n, a^sum v_i(n)<=n, hence lambda*d(e)<=C+W floor(log_a n). Same bound works for any integer radix 2<=a<=min J. This improves prior C+(sum active lambda_i)floor(log_2 n) on the same radix and further allows a larger radix. It is an upper bound, not simultaneous attainment of individual valuations; no assertion for independent coefficient c.

## Certified rational cutoff
Let U be maximum shortest reduced distance in the fixed menu quotient graph including formal negative unit slack steps. For integer radix a above choose smallest t>=0 satisfying
 beta*a^t >= U+C+W*t+beta*j-gamma,
 beta*(a-1)*a^t >= W,
 a^t>=j.
B=a^t-j is sufficient. Existence follows from beta>0 and exponential growth. All comparisons exact rational; no real logs needed. For e>=B, k=floor(log_a(e+j))>=t, reduced charge ell(e)>=gamma-beta*j+beta*a^k-C-W*k>=U since successive difference beta*(a-1)*a^k-W>=0. Each tail edge is dominated in reduced cost by a fixed-menu path with its residue. Thus finite and infinite quotient graph distances identical. Check retained e<B for nonnegative reduced costs, including n=0 when present; a violation invalidates proposed supporting row. For finite shortest simple paths with signed displacements z_s, exact augmented covering price H(q)=lambda*q+L_[q] on q-z_[q] in the nonnegative cone of the tight pair (lattice membership already holds). Subtract outer fee for nonempty product. Not a claim of equality outside shifted cones. At same radix 2 cutoff cannot grow because W<=sum active lambda; different radix may give different rounding, so use minimum of certified cutoffs, not a universal monotonicity claim.

## Common fixture and exact prices
b=2,j=1,p=3,r=11 (both active odd primes), h_3=h_11=1, m_3=1,m_11=5. Fixed weighted leaves 3^2*11 and 3*11^2 have vectors (2,1),(1,2), augmented charge 3 each. lambda=(1,1), quotient class sum mod 3, fixed-only distances (0,2,1), U=2. Candidate g(e)=3/2+e/4, realizable by leaf 1 weight 5/4 and base leaf weight 1/4 with node fees zero. C=2; separate coefficient 2, joint W=1. Scale charges by 4 throughout replay.
Old radix 2 separate: t=6, B=63; joint same radix t=5,B=31; joint radix 3 t=3,B=26. Main scaled comparison a^t>=11+L*t with L=8 (old) or 4 (joint), and (a-1)a^t>=L. Minimum retained scaled reduced charge 0, attained only at e=2 (n=3, A=9, d=(2,0), g=2). Thus support globally certified. The zero-length step of class 2 generates quotient; all three exact residue prices become zero under all cutoffs and infinite menu. Select z_0=(0,0), z_1=(4,0), z_2=(2,0). All three reduced menus have exact H(q)=q_1+q_2 on q-z_[q] in cone of (2,1),(1,2). This is not an assertion that cutoff 26 is minimal. Bounded-horizon period at P=R=1 is lcm(2,10)=10, but e=4 and 14 have full vectors (1,1),(2,1), same capped (1,1) and different lattice classes. Thus full-quotient reduction relies on charge domination rather than capped periodicity.

## Executed exact replay (JavaScript)
```js
function v(n,p){let k=0;while(n%p===0n){n/=p;k++}return k}
function atom(e){let n=1n+2n**BigInt(e+1);return [v(n,3n),v(n,11n),6+e]}
function cutoff(a,L){for(let t=0;;t++)if(a**t>=11+L*t&&(a-1)*a**t>=L)return a**t-1}
function dp(menu,B){let H=Array.from({length:B+1},()=>Array(B+1).fill(0));for(let x=0;x<=B;x++)for(let y=0;y<=B;y++)if(x||y){let z=Infinity;for(let [a,b,g] of menu)if(x&&a||y&&b)z=Math.min(z,g+H[Math.max(0,x-a)][Math.max(0,y-b)]);H[x][y]=z}return H}
let cut=[cutoff(2,8),cutoff(2,4),cutoff(3,4)],fixed=[[2,1,12],[1,2,12]],menu=B=>fixed.concat(Array.from({length:B},(_,e)=>atom(e)));
let R=dp(menu(480),40),eq=cut.map(B=>JSON.stringify(dp(menu(B),40))===JSON.stringify(R)),red=Array.from({length:cut[2]},(_,e)=>{let[a,b,g]=atom(e);return g-4*(a+b)});
let inside=0,strict=0;for(let x=0;x<=40;x++)for(let y=0;y<=40;y++)if(x||y){let u=x-[0,4,2][(x+y)%3];if(2*u>=y&&2*y>=u){if(R[x][y]!==4*(x+y))throw Error("cone");inside++}else if(R[x][y]>4*(x+y))strict++}
if(JSON.stringify(cut)!=="[63,31,26]"||!eq.every(Boolean)||Math.min(...red)!==0||inside!==838||strict!==518)throw Error("control");
console.log({cut,eq,min:Math.min(...red),zeros:red.map((x,i)=>x===0?i:-1).filter(i=>i>=0),period:[atom(4),atom(14)],inside,strict});
```
Observed cut [63,31,26], eq [true,true,true], min 0, zeros [2], period [[1,1,10],[2,1,20]], inside 838, strict 518 (cone counts checked in first matched replay at 31 and 63). Reference DP exact for infinite family on [0,40]^2: 40 fixed atoms of vector (2,1) cover any target at scaled cost 480, while every e>=480 costs >480. All 1680 nonzero targets agree across all three horizons. 838 are in certified shifted cones; 518 outside strictly exceed zero-residue lower bound. Off-cone agreement is finite evidence only. No other tracks modified.
