# S57 sharp-tail: optimal logarithmic coefficient in compatible prime phases

Sources: 5f1cf898832cbf8cfe190118fc34bfa1b5b83d56/research-tracks/ic-s57/joint-divisibility-rational-cutoff-synthesis-dec15.md and 4be2e3fd341c680fd7b290ccb78cba21ea22e99a/research-tracks/ic-s57/dependent-power-logarithmic-tail-dec15-late.md.

Scope: positive dependent-power atoms A_e=1+b^(e+j), integral b>=2, e,j>=0, distinct primes p,r, fixed nonnegative supporting weights lambda_i (real weights allowed for theorem, rational for exact cost algorithms). Put n=e+j, V(n)=sum lambda_i*v_i(1+b^n). Logs natural. No unrestricted expression minimization.

## Sharp coefficient
Use the [canonical exact valuation formula](dependent-power-logarithmic-tail-dec15-late.md#exact-valuations). Call an odd prime i active when i does not divide b and its order is 2m_i; put h_i=v_i(b^m_i+1). On the phase n/m_i odd integral, its valuation is h_i+v_i(n), otherwise zero. Inactive odd primes contribute zero for n>=1, and the binary valuation is uniformly bounded. The exceptional n=0 atom is 2 and does not affect the asymptotic result.

Let J be active odd primes, K=max_{i in J} lambda_i/log i, with empty maximum 0. Let C=sum_{i in J}lambda_i*h_i plus lambda_2*v_2(b+1) if 2 is a selected prime and b odd. Distinctness gives product_{i in J} i^v_i(n) | n. Therefore V(n)<=C+K log n for every n>=1. For any active i, n=m_i*i^t stays in its phase, v_i(A)=h_i+t, and log n=t log i+log m_i. Nonnegativity of other weights proves limsup V(n)/log n >=lambda_i/log i. Hence the global limsup is K, including K=0 by boundedness or zero weights. Fixed shift j merely changes e=n-j; discard finitely many negative e. Equivalently K is the least coefficient admitting V(n)<=constant+K log n uniformly, and the bound is attained up to O(1) along the explicit maximizing sequence.

## Common phase intersection
Assume both p,r active odd. Write m=m_p, s=m_r, L=lcm(m,s). The phases intersect iff v_2(m)=v_2(s). Necessity: any odd multiple of m has exactly its 2-adic valuation, and likewise s. Sufficiency: equal 2-adic valuations imply L/m and L/s odd. The entire intersection is n=L*u with u positive odd: common divisibility gives L|n, and oddness is equivalent to u odd. Thus a single class n=L mod 2L. For either i=p or r take n=L*i^t (e=n-j>=0 eventually). Both phases hold at every t, and
V(n)=lambda_p*(h_p+v_p(L))+lambda_r*(h_r+v_r(L))+lambda_i*t.
The other prime valuation stays constant even if L contains that prime; do not assume L coprime to pr. Since log n=log L+t log i, maximizing i gives the same limsup K even restricted to the common phase, and V(n)-K log n is exactly constant along that ray. The intersection does not permit adding the two individual asymptotic slopes: joint divisibility bounds the total logarithmic resource. If weights tie either ray works. This is a limsup, not a limit.

If both active but incompatible, the common phase is empty, not a zero-valued limsup along an existing sequence. At most one valuation is nonzero at each n>=1. On each individual phase n=m_i*i^t realizes its slope exactly in the limit, and the unrestricted limsup is still K. The universal intercept can be tightened in this case to max(lambda_p*h_p,lambda_r*h_r). With only one active odd prime, its phase realizes K regardless of bounded or inactive other coordinate. With no active odd prime, V is bounded and K=0. If one also imposes a binary parity requirement, odd active half-order permits only odd n and even half-order only even n; multiplying by an odd prime does not change parity. A phase requiring the opposite parity is empty. No claim about arbitrary independent coefficients c.

## Controls
Compatible b=2,p=3,r=11: m=1,s=5,L=5,h_p=h_r=1. Along n=5*3^t the pair is (1+t,1); along n=5*11^t it is (1,1+t). For lambda=(1,1), K=1/log 3, attained on first ray; for lambda=(1,3), K=3/log 11 attained on second (11<3^3). Incompatible b=2,p=3,r=5: m=1,s=2, phases odd n and n=2 mod4. n=3^t gives (1+t,0), n=2*5^t gives (0,1+t). Global slope still max. These are weighted valuation statements, not cone covering prices. Prior finite-tail theorem still applies, with K log n as sharper real-valued envelope; exact rational cutoff can use certified rational upper bounds or prior radix method. No new claim of minimal finite cutoff.

## Executed exact replay (JavaScript, Node)
Uses modular exponentiation to independently compute exact valuations even for huge exponent n, no floating point valuation or slope tests. For each active pair enumerates one common phase period and verifies exact valuation on both witness rays through t=12.
```js
function v(n,p){let k=0;while(n%p===0n){n/=p;k++}return k}
function pow(b,n,m){let z=1n;while(n){if(n%2n)z=z*b%m;b=b*b%m;n/=2n}return z}
function valpow(b,n,p){let m=p,k=0;while((pow(b,n,m)+1n)%m===0n){k++;m*=p}return k}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function half(b,p){if(b%p===0n)return 0n;let x=b%p,d=1n;while(x!==1n){x=x*b%p;d++}return d%2n?0n:d/2n}
let ps=[3n,5n,7n,11n,13n,17n,19n],pairs=0,compatible=0,incompatible=0,checks=0;
for(let b=2n;b<=20n;b++)for(let i=0;i<ps.length;i++)for(let k=i+1;k<ps.length;k++){let p=ps[i],r=ps[k],m=half(b,p),s=half(b,r);if(!m||!s)continue;pairs++;let L=m*s/gcd(m,s),ok=v(m,2n)===v(s,2n);if(ok)compatible++;else incompatible++;let hits=0;for(let n=1n;n<=2n*L;n++)if(n%m===0n&&n/m%2n===1n&&n%s===0n&&n/s%2n===1n)hits++;if(hits!==+ok)throw Error("phase");for(let a of [p,r])for(let t=0n;t<=12n;t++){let n=(ok?L:a===p?m:s)*a**t;for(let [z,h] of [[p,m],[r,s]]){let expected=n%h===0n&&n/h%2n===1n?valpow(b,h,z)+v(n,z):0;if(valpow(b,n,z)!==expected)throw Error("val");checks++}}}
if(pairs!==132||compatible!==41||incompatible!==91||checks!==6864)throw Error("counts");
console.log({pairs,compatible,incompatible,checks,fixture:[0n,1n,2n,3n,4n].map(t=>{let n=5n*3n**t;return [String(n),valpow(2n,n,3n),valpow(2n,n,11n)]}),incompatibleFixture:[String(half(2n,3n)),String(half(2n,5n))]});
```
Observed 132 active pair/base cases, 41 compatible and 91 incompatible, 6864 exact valuation checks with no disagreement. Compatible fixture rows n=5,15,45,135,405 give (1,1),(2,1),(3,1),(4,1),(5,1). Inactive and binary cases covered algebraically, not included in this replay. No numerical simulation of limsup needed.
