# IC 01B — exact small-child budget at odd roots

Sources on main: dyadic-theory/first-counterexample.md (blob 95dbb972bd186e0f688c12bd1541e66d35c96036); arithmetic-trees/odd-roots-with-a-prime-power-complement.md (blob eb1b4b4a41d0ec7c87b0dd99cd998410a3eaf3c9).

Let N=2^a 3^b, a>=1, b>=0, w=2a+3b, and C(N)=w-e, e>=1. For pure powers take least failing a; for mixed powers take divisibility-minimal failure. Suppose N=A+B is optimal with A<=B odd. Write E(m) for the exact Selfridge maximum with m leaves: E(1)=1; E(3q)=3^q; E(3q+1)=4*3^(q-1) for q>=1; E(3q+2)=2*3^q. Reference: Altman, Integer complexity: the integer defect, Theorem 1.1, https://doi.org/10.2140/moscow.2019.8.193.

**Theorem.** Put h=floor(a/2), t=C(A). Then a>=10 and
    E(2a+3b-e-t) > 3^b(2^a-2^(a-h)).
In particular if 2a-e-t>=2, this reduces to
    E(2a-e-t) > 2^a-2^(a-h).
The exact endpoint-specific inequality is E(w-e-t)>=N-A, with A<=E(t). Thus E(t)+E(w-e-t)>=N. These inequalities can be intersected with oddness and any arithmetic restrictions on A. They strengthen the logarithmic relaxation by retaining the integer budget and exact maximum.

Proof: growth gives e<= (2-3/log2(3))*a, so a>=10 (3^17<2^27). The square-root exclusion in the second source follows directly: if A>=sqrt(N), then AB>=N^(3/2)/2 and C(A)+C(B)>=3 log_3(AB)>2 log_2 N>=w for N>=8, using log2(3)<8/5. Hence A<sqrt(N)<=N/2^h. Optimality gives C(B)=w-e-t and B<=E(w-e-t), proving the first inequality. E(m+3b)=3^b E(m) for m>=2 proves the reduced inequality. The exact endpoint-specific inequality follows from B=N-A.

**Corollary (finite exact arithmetic, uniform in b).** If no optimal even-even regrouping exists and A>1, then a>=68. Indeed any optimal additive display of A can be regrouped with B into an even-even root, so A must have an optimal nontrivial product display; both factors odd >=3, giving t>=6. Since e>=1, E(w-e-t)<=E(2a+3b-7)=3^b E(2a-7). For every integer 10<=a<=67, E(2a-7)<=2^a-2^ceil(a/2), checked by the exact replay below. This contradicts the strict inequality. For pure powers this excludes the two-odd-product class through k=67; for mixed powers it excludes the same class uniformly for every b>=0. It does not exclude unit roots or even roots. If g=gcd(A,B)=3^c, then c<=b and 3c<=t for c>=1 by growth; for pure powers c=0. The prime-power-complement classification in the second source remains applicable, independently of this budget.

Example a=50,e=1: E(94)<=2^50-2^25, so t<=4 (if t>=5 use monotonicity and E(94+3b)=3^b E(94)). Thus A<=4, and oddness gives A<=3. Without even regrouping A=1. This is a hypothetical budget test, not a discovered counterexample.

Replay (Python, exact integers):
```python
def E(m):
    assert m>=1
    if m==1: return 1
    q,r=divmod(m,3)
    return 3**q if r==0 else 4*3**(q-1) if r==1 else 2*3**q
for a in range(10,68):
    assert E(2*a-7)<=2**a-2**((a+1)//2)
assert E(129)>2**68-2**34
assert E(94)<=2**50-2**25
```
The threshold is sharp for this particular relaxed envelope test at e=1,t=6, not for existence of a counterexample. No enumeration of optimal trees is claimed. Next: replace E by the maximum attainable odd value coprime to the relevant smooth endpoint (or with prescribed v3), to improve the threshold and address unit roots.
