# Independent review of IC 01B exact odd-child budget

Reviewed main file research-tracks/ic-01b/exact-odd-child-budget.md, blob SHA 1a5e4c2b06176279222a4d597a72edb2e09592be. Treating that SHA as a commit returned 404; fetching main confirmed exact blob identity.

Verdict: conditional bound a>=68 verified. No unsupported step in central proof. No claim covering all least counterexamples.

Let N=2^a3^b, a>=1,b>=0, saving e>=1, optimal additive display A+B=N, A<=B both odd. Minimality not needed for budget once display assumed. For pure least failure product root impossible by smaller powers equality. For mixed divisibility-minimal failure product root impossible by canonical equality for ALL proper divisors >1, including pure powers. Minimality among mixed targets alone does not suffice for that argument. Neither argument excludes even-even additive roots.

Growth bound gives e<=(2-3 log_3 2)a, a>=10 (3^17<2^27). If A>=sqrt(N), AB>=N^(3/2)/2. Set x=log_2 N>=3. Then C(A)+C(B)>=3 log_3(AB)>(15/8)(3x/2-1)>2x>=2a+3b, contradiction. Thus A<sqrt(N)<=N/2^floor(a/2). With t=C(A), B<=E(2a+3b-e-t) and B>3^b(2^a-2^ceil(a/2)).

Parity regrouping: if A>1 had an optimal additive display A=X+Y, one child is even and other odd. Regroup even child against odd child+B, yielding an even-even root of equal supplied cost; since original cost optimal, regrouping is optimal. Therefore absence of ANY optimal even-even root implies no optimal additive display of A. A has optimal nontrivial product display, both factors odd >=3, so t>=6. This hypothesis is not merely that the chosen root is odd-odd.

E(m+3b)=3^b E(m) for every m>=2 by the three residue formulas. Not uniform for m=1: E(4)=4 !=3 E(1); m<=0 has no ordinary positive-leaf interpretation. The endpoint-specific cancellation is only asserted when m=2a-e-t>=2. The corollary does not require this for actual t: monotonicity gives E(C(B))<=E(2a+3b-7)=3^b E(2a-7), where 2a-7>=13. Hence uniformly b>=0, E(2a-7)>2^a-2^ceil(a/2). No hidden assumption on v3(A) or v3(B) in this step.

Exact independent BigInt replay of all 58 exponents 10..67: no failures of E(2a-7)<=2^a-2^ceil(a/2). At 67: 145891985508683145612 <= 147573952572496543744. At 68: 328256967394537077627 > 295147905162172956672. Example a=50: E(94)<=2^50-2^25 verified. Python replay:
```python
def E(m):
    assert m>=1
    if m==1: return 1
    q,r=divmod(m,3)
    return (3**q if r==0 else 4*3**(q-1) if r==1 else 2*3**q)
for a in range(10,68):
    assert E(2*a-7)<=2**a-2**((a+1)//2)
assert E(129)>2**68-2**34
assert E(94)<=2**50-2**25
```
Pure b=0: gcd(A,B)=1 since odd and divides 2^a. Mixed b>0: gcd(A,B)=3^c, 0<=c<=b; if c>=1, t>=3 log_3 A>=3c. The proof needs neither coprimality nor cancellation of an actual factor in the tree: only numerical growth envelope scaling. Cutoff sharp for relaxed test at e=1,t=6, not existence or actual optimal odd children. Next: prove a parity/v3-constrained envelope with explicit scaling domain, or retain b in the table; do not import E scaling into a new constrained maximum without proof.
