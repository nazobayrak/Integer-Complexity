 # Ternary-shift square construction

For k>=2 let n=3^k+2. The identity n^2=(3^k+1)·3·(3^(k-1)+1)+1 gives a legal formula with exactly (3k+1)+3+(3(k-1)+1)+1=6k+3 leaves, one fewer than squaring the displayed 3k+2-leaf formula for n. All powers here are products of separate three-leaf blocks. For m>=1, r in {0,1}, multiply m copies of the square formula and, if r=1, one copy of n: n^(2m+r) has a formula with exactly m(6k+3)+r(3k+2) leaves, saving m against the displayed repeated-base baseline. No unit factor is inserted for r=0. This generalizes the framework's 121 example. It does not assert C(n)=3k+2 for every k, or optimality of the square formula. The k=1 exception is excluded because 3^0 is not a zero-leaf formula.

Exact finite replay: k=2,3,4 gives n=11,29,83; C(n)=8,11,14; C(n^2)=15,21,27 respectively. Thus for these bases the saving is against repeated *optimal* base formulas. k=1 gives C(5)=5, C(25)=10. The following exhaustive recurrence was executed through 6889; completeness follows by splitting at the root of an optimal formula (unit products removable).

```python
from math import isqrt
N=6889
c=[0,1]+[0]*(N-1)
for n in range(2,N+1):
    c[n]=min(c[a]+c[n-a] for a in range(1,n//2+1))
    for d in range(2,isqrt(n)+1):
        if n%d==0: c[n]=min(c[n],c[d]+c[n//d])
for k in range(1,5):
    n=3**k+2
    print(k,n,c[n],n*n,c[n*n])
```

Source: integer-complexity/integer-complexity-framework.md section 7. Collapse of powers is already studied in Iraids et al., Integer Complexity: Experimental and Analytical Results; no publication priority or repository-wide novelty is claimed. Next step: prove C(3^k+2)=3k+2 uniformly, or find an exception, using low-defect classification.
