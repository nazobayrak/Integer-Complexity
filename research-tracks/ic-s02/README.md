# IC S02 — Fixed-total weighted two-star inversion

Sources: [IC-CORE-004](../../arithmetic-trees/IC-CORE-004/README.md) (incomparable two internal vertices), [IC-LIT-006](../../integer-complexity/IC-LIT-006/README.md) (unweighted inversion). Both read on default branch. This is a specialized alternative to the existing valuation-rank inversion, not a new complexity lower bound.

## Theorem (proved)
Fix positive integers j,k and nonnegative J. For 0 <= u <= J let F(u)=(1+2^j 3^u)(1+2^k 3^(J-u)). Then F is injective if j != k, and if j=k its fibers are exactly exchange orbits {u,J-u}.

Proof: write A=2^j, B=2^k. Expand and cancel the constant 1+AB3^J. If F(u)=F(w) with u<w, factor the resulting equality as A3^u(3^(w-u)-1)=B3^(J-w)(3^(w-u)-1). Cancel the nonzero common factor. Unique prime factorization gives j=k and u+w=J. Conversely exchange preserves the product for equal weights.

## Exact inverse
Given N, set P=AB3^J, S=N-1-P. Reject if S<=0 or D=S^2-4P is negative or not a perfect square. For each sign, test that x=(S +/- sqrt(D))/2 is a positive integer, x/A is an exact power 3^u with 0<=u<=J, and S-x=B3^(J-u). Return all distinct u. Necessity follows from x+y=S, xy=P; sufficiency follows by expansion. No factoring or exponent-composition scan is needed. Exact integer square root and repeated division by 3 suffice; the latter takes at most J successful divisions for a valid candidate (reject after J). No bit-complexity speedup benchmark claimed.

For the CORE-004 value first strip the specified 2^h (or infer h by v2 since both binomials are odd); require 3-coprimality separately. Zero exponents are permitted. This solves each fixed weight profile, not collisions across different profiles or optimality of a displayed formula.

## Finite check
Independent direct BigInt enumeration, j,k=1..8, J=0..30, all u=0..J: 31,744 evaluations, 1,920 repeated values within profiles, all exactly equal-weight exchanges. Reproduction:
```python
for j in range(1,9):
 for k in range(1,9):
  for J in range(31):
   seen={}
   for u in range(J+1):
    N=(1+2**j*3**u)*(1+2**k*3**(J-u))
    if N in seen:
     assert j==k and seen[N]+u==J
    else:
     seen[N]=u
```
This check is not the proof and does not independently test the quadratic implementation.

Next: investigate collisions when only j+k is fixed, as in a fixed residual leaf profile; the same quadratic recovers the unordered pair of monomials because P depends only on j+k and J, so unique factorization recovers their individual weights as well.
