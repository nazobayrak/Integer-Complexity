# Primitive-order support in an odd power-complement split

Arithmetic Structure and Proofs | 2026-12-14 UTC.

**Bottleneck.** The [odd power-complement classification](odd-roots-with-a-prime-power-complement.md) disposes of one prime-power complement under exact hypotheses. Can a partially factored complement certify a larger prime-support requirement, without assuming that its remaining cofactor is prime or that its displayed product is optimal?

## Order support theorem

Let H>X≥1 be coprime with H even and X odd, and write W=H^d−X^d, d≥1. Every divisor t≥2 of d has a prime divisor p_t of W with ord_{p_t}(H/X)=t, except t=6 for (H,X)=(2,1). If H−X>1 there is also a tag with order 1. The tags for different orders are distinct. Each p_t is odd and satisfies p_t≡1 mod t, so p_t≥t+1 for even t and p_t≥2t+1 for odd t>1. Order t≥3 forces p_t≥5 regardless of parity.

Proof: use [Bang–Zsigmondy, Zsigmondy's original 1892 paper](https://zenodo.org/records/2131326) for a primitive divisor of H^t−X^t. The exponent-two power-of-two-sum exception does not occur: H+X is odd and greater than one. The remaining exception is exactly the one displayed. Coprimality makes H/X a unit modulo p_t; primitive divisibility is equivalent to exact order t. As t|d this prime divides W; exact order prevents reuse. For t=1 choose any prime factor of H−X.

This also gives a check for **partial factorizations**. Remove any certified prime divisors and all their known powers (it is safe if some copies remain). For every required order absent among the removed primes, at least one distinct odd prime of that order still divides the cofactor. Thus the product of the individual lower bounds above, using 3 for an absent order 1, is a lower bound for the cofactor, and the number of absent tags is a lower bound for its distinct prime count. When 3∤W use 5 instead of 3 for absent orders 1 and 2. These are necessary tests, not a complete factorization or a primality witness.

## Exact valuation rule for individual tags

Define Φ_e(H,X)=∏_{s|e}(H^s−X^s)^{μ(e/s)}, the homogenized cyclotomic value. If p is an odd prime dividing W and t=ord_p(H/X), then
- v_p(Φ_t(H,X))=v_p(H^t−X^t);
- for e=t p^j with j≥1, v_p(Φ_e(H,X))=1;
- for all other e|d, the valuation is zero.

Indeed for s with t∤s, H^s−X^s has valuation zero. For s=t u, odd-prime LTE gives v_p(H^s−X^s)=v_p(H^t−X^t)+v_p(u). When e=t v, the contributing s|e with t|s are exactly s=t u for u|v. Möbius inversion sends the constant term to a mass at v=1, and sends v_p(u)=Σ_{j≥1,p^j|u}1 to masses at p, p², and subsequent powers. If t∤e there are no contributing s. This separates a primitive prime's home factor from repeats in later cyclotomic factors; cyclotomic values themselves need not be pairwise coprime. The partition of W by exact order uses all copies of each prime in precisely one bucket.

## Application to normalized odd roots

In a split with A=3^c X^d and N=2^a3^b=3^c H^d, B/3^c=W. These statements require the displayed coprimality after normalization. A concrete divisible case is A=3^c, b>c and d=gcd(a,b−c): then X=1 and H=2^(a/d)·3^((b−c)/d)≥6, so 3∤W and no exceptions occur. **At least τ(d) distinct primes ≥5 divide B/A**, where τ(d) counts positive divisors. For example, a proposed complement with at most two distinct primes ≥5 forces d=1 or prime; with at most three, d must be 1, prime, or a prime square. This is stronger than a uniform two-prime condition when d has at least three divisors.

For the pure shifted case W=2^d−1, order 1 contributes nothing, order 2 has only p=3, and order 6 is exceptional. Hence
`ω_{≥5}(W) ≥ τ(d)−1−[2|d]−[6|d]`.
At d=141, orders 3,47,141 guarantee three distinct primes ≥5 for the unit-exterior complement; this does not prove its complexity nor any portion of the exponent-141 certificate by itself. The bound is sharp in the small grounded examples 6^6−1=5·7·31·43 (orders 1,2,6,3) and 2^15−1=7·31·151 (orders 3,5,15).

## Independent finite regression and scope

Executed the following exact BigInt trial-division check as a function body (13 coprime bases, 91 cyclotomic rows, 116 prime-valuation rows, 85 primitive-bearing rows). Wrap in a function and print its return value. It does not prove the universal primitive-divisor theorem. The attempt to find an order-141 tag by scanning p≡1 mod 282 below 300000 found no witness; the existence statement above comes from Bang–Zsigmondy, not that cutoff.

~~~js
const assert=(p)=>{if(!p)throw Error("check failed")};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
const divisors=n=>Array.from({length:n},(_,i)=>i+1).filter(e=>n%e===0);
const factor=n=>{const f=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n)){let a=0;while(n%p===0n){n/=p;a++;}if(a)f.push([p,a]);}if(n>1n)f.push([n,1]);return f;};
const modpow=(x,k,p)=>{let r=1n;for(;k>0;k=Math.floor(k/2),x=x*x%p)if(k%2)r=r*x%p;return r;};
let pairs=0,rows=0,factorRows=0,tags=0;
for(let H=2;H<=10;H+=2)for(let X=1;X<H;X+=2)if(gcd(H,X)===1){
 pairs++;const h=BigInt(H),x=BigInt(X),phi=[0n];
 for(let e=1;e<=7;e++){
  rows++;let n=h**BigInt(e)-x**BigInt(e);for(const d of divisors(e))if(d<e){assert(n%phi[d]===0n);n/=phi[d];}
  phi[e]=n;let primitive=false;
  for(const [p,a] of factor(n)){
   factorRows++;const t=divisors(e).find(d=>modpow(h,d,p)===modpow(x,d,p));assert(t!==undefined);
   if(t===e) primitive=true;
   else {let z=BigInt(e/t);while(z%p===0n)z/=p;assert(z===1n&&a===1);}
  }
  if(primitive)tags++;
  assert(primitive===(!(H===2&&X===1&&(e===1||e===6))&&!(e===1&&H-X===1)));
 }
}
const exact=(H,e)=>factor(BigInt(H)**BigInt(e)-1n).map(([p,a])=>[String(p),a,divisors(e).find(t=>modpow(BigInt(H),t,p)===1n)]);
assert(JSON.stringify(exact(6,6))==='[["5",1,1],["7",1,2],["31",1,6],["43",1,3]]');
const ds15=exact(2,15);assert(JSON.stringify(ds15)==='[["7",1,3],["31",1,5],["151",1,15]]');return {pairs,rows,factorRows,tags,example:exact(6,6),ds15};
~~~

Compared the IC-01B follow-up, the repository's odd-root scope, the canonical Drive order–defect manuscript, and the existing migration ledger. The Drive manuscript supplies related order-price context, not this exact-order valuation/support audit; it was not edited or removed. The theorem is about number-theoretic support, not a count of formula gates, a leaf lower bound, a priority claim, or a closed exponent.

Next: use missing-order constraints to triage a particular partially certified factorization, then price factors separately before claiming an excluded expression split.
