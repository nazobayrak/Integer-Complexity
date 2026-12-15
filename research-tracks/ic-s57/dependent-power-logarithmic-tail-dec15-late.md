# S57 late pass: dependent-power atoms, exact logarithmic valuation and positive-slope cutoff

Sources: 52fd90de4576005c04c734ce0a8ff4cd7ea7b5cc/research-tracks/ic-s57/general-two-prime-menu-tail-reduction-dec15.md and d59d795e76b68b4d561692e4fb1f65e43837a4c4/arithmetic-trees/general-two-prime-cost-cones/README.md. Scope: reusable positive weighted trees A_e=1+b^(e+j), b>=2, e,j nonnegative integers, augmented charge gamma+beta*e, gamma>=0,beta>0. No sharing; declared schema only.

## Exact valuations
Write n=e+j. At n=0 the atom is 2. For n>=1, a prime dividing b has valuation zero. For odd p not dividing b let d=ord_p(b). If d odd, valuation zero. If d even let m=d/2,h=v_p(b^m+1). Then v_p(A_e)=h+v_p(n/m)=h+v_p(n) when n/m is an odd integer, and zero otherwise. Proof: the unique order-two element of the cyclic subgroup is b^m=-1 mod p; on this class odd-exponent LTE applies, and p does not divide m. Thus v_p(A_e)<=h+floor(log_p n), sharp logarithmic coefficient along n=m*p^t. Also h=v_p(b^d-1) since b^m-1 is a unit; this is exactly the order plateau length from the prior theorem. For p=2 and b odd, odd n gives v_2(b+1) (odd geometric alternating quotient), even n gives 1 (b^n=1 mod 8). Hence 2 is uniformly bounded; if b even the valuation is zero. These formulas prove O(log n) for the pair and do not claim this bound for arbitrary independent coefficient c.

## Certified finite tail cutoff for every positive slope

The former separate-prime logarithmic envelope and cutoff proof are superseded by [the joint-divisibility rational cutoff](joint-divisibility-rational-cutoff-synthesis-dec15.md), with sharp asymptotic coefficient established in [compatible phases](sharp-log-coefficient-compatible-phases-dec15.md). Keep the old notation C=sum lambda_i H_i, L=sum lambda_i I_i, where H_i=h_i and I_i=1 for active odd primes, H_2=v_2(b+1) and I_2=0 for odd b, and both zero otherwise. For comparison with the historical fixture, the weaker bound C+L floor(log_2 n) and its sufficient cutoff B=2^t-j use beta*2^t >= U+C+L*t+beta*j-gamma, beta*2^t>=L, and 2^t>=j, with t>=0. These follow from the canonical radix cutoff proof using the weaker coefficient L. The stronger joint bound replaces L by max active lambda_i and allows radix up to the least active odd prime. In both cases verify nonnegative reduced charges below B, handle n=0 separately, and apply the exact quotient price only on the shifted tight cone; subtract the outer fee for nonempty products. The original proof is [pinned here](https://github.com/nazobayrak/Integer-Complexity/blob/4b1b36d4280bc77eda04af226b85f58f9f9fc478/research-tracks/ic-s57/dependent-power-logarithmic-tail-dec15-late.md); the original comparison fixture and replay remain below.

## Bounded horizons versus full quotient
For finite horizons P,R, take M=lcm of the orders modulo p^P,r^R for primes not dividing b; omit primes dividing b from M. Capped vectors are periodic in e for n>=1. Retain least representative per class among n>=1, plus exceptional e=0 if j=0; when j>=1 use e=0..M-1. Nondecreasing charge yields exact covering costs throughout bounded rectangle. For full valuations the period is not generally valid: b=3,j=1,p=2,r=7,P=2,R=1, M=lcm(2,6)=6. e=2 and 20 differ by 18 and give full vectors (2,1),(2,2), same capped vector (2,1). For Lambda=Z(2,1)+Z(1,2), residue by coordinate sum mod3, these differ. No confusion between exponent periods and lattice periods.

## Concrete control below previous slope threshold
Use b=3,j=1,p=2,r=7, fixed weighted leaves 2^2*7 and 2*7^2 with augmented cost 3, lambda=(1,1), g(e)=5/2+e/4. This slope is strictly less than prior magnitude threshold max(1/log2,1/log7)*log3. It is realizable with nonnegative declared weights (unit leaf 9/4, base leaf 1/4, zero node fees). C=3,L=1,U=2. t=5 meets inequalities (32>=11+4*5=31 after scaling by 4), B=31. Exact retained minimum reduced charge is zero, at e=2 whose vector (2,1) is tight. All other candidate atoms have nonnegative reduced costs. Tail is >=U. This demonstrates a certified cone reduction even at the smaller positive slope. The residue-price distances in this control need not be recomputed to certify tail removal.

## Executed exact replay (Node.js)
```js
function v(n,p){let k=0;while(n%p===0n){n/=p;k++}return k}
function ord(b,p){let x=b%p,d=1;while(x!==1n){x=x*b%p;d++}return d}
function pred(b,p,n){if(!n)return +(p===2n);if(b%p===0n)return 0;if(p===2n)return n%2?v(b+1n,p):1;let d=ord(b,p);if(d%2||n%d!==d/2)return 0;return v(b**BigInt(d/2)+1n,p)+v(BigInt(n/(d/2)),p)}
let count=0;for(let b=2n;b<=20n;b++)for(let p of [2n,3n,5n,7n,11n,13n,17n,19n])for(let n=0;n<=200;n++){if(pred(b,p,n)!==v(1n+b**BigInt(n),p))throw Error("valuation");count++}
function atom(e){let n=1n+3n**BigInt(e+1);return [v(n,2n),v(n,7n),10+e]}
function dp(menu,B){let H=Array.from({length:B+1},()=>Array(B+1).fill(0));for(let x=0;x<=B;x++)for(let y=0;y<=B;y++)if(x||y){let z=Infinity;for(let [a,b,g] of menu)if(x&&a||y&&b)z=Math.min(z,g+H[Math.max(0,x-a)][Math.max(0,y-b)]);H[x][y]=z}return H}
let fixed=[[2,1,12],[1,2,12]],F=dp(fixed.concat(Array.from({length:31},(_,e)=>atom(e))),40),G=dp(fixed.concat(Array.from({length:480},(_,e)=>atom(e))),40);
let min=Math.min(...Array.from({length:31},(_,e)=>{let[a,b,g]=atom(e);return g-4*(a+b)}));
if(count!==30552||min!==0||JSON.stringify(F)!==JSON.stringify(G))throw Error("control");
console.log({count,min,period:[atom(2),atom(20)],matchedNonzero:1680});
```
Observed count 30552, minimum scaled reduced charge 0, period atoms [2,1,12] and [2,2,30], all rectangle costs equal. DP reference exact on [0,40]^2: 40 copies of fixed atom cover rectangle at scaled cost 480, so e>=480 costs >480. Equality on all 1680 nonzero targets is finite evidence, not a global off-cone theorem. At beta=0 no general finite covering reduction: if an odd prime has even base order, valuations along n=m*p^t are unbounded while a constant positive charge allows any single-prime threshold at that charge; any finite menu has bounded per-atom valuation. This does not satisfy a positive supporting coordinate for that prime. No other tracks modified.
