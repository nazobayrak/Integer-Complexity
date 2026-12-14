# IC 05A — Relative deficit does not bound misplaced leaves

Source: arithmetic-trees/general-arithmetic-theory-eliminating-unit-products-in-gate-signatures.md, main blob d97902607a8c25a8df088f6d0dd3e18ad2376d04.

## Definitions and proof
Consider binary +/* trees on L ones with exactly one multiplication (p=2), both product operands nonunit. Up to associativity and commutativity of addition, every such tree is (a)(b)+s, where a,b>=2 are sums of ones, s>=0 counts leaves outside the multiplication subtree, and a+b+s=L. Its value is ab+s. The maximum at fixed s is F_L(s)=floor((L-s)^2/4)+s by balancing a,b. For 0<=s<L-4, F_L(s)-F_L(s+1)=floor((L-s)/2)-1>=1. Hence the unrestricted maximum M=F_L(0), and all extremizers have s=0 and balanced operands. The smallest non-block tree has L=5, a=b=2,s=1, value 5 vs M=6, absolute deficit 1. No smaller example exists since s>=1 requires L>=5.

For the assigned additive-root envelope h=1, s>=1 and every such triple with s>=1 has an additive-root realization satisfying h=1. Thus U(L,2;1)=F_L(1), and extremizers have s=1 and balanced operands. The smallest excess-exterior-leaf example is L=6,a=b=2,s=2, value 6 vs U=7. No smaller one exists since s>=2 requires L>=6.

Take L=2m^2+m, a=b=m^2,s=m, m>=2. Value V=m^4+m. Relative deficit (M-V)/M tends to zero since M=m^4+m^3+floor(m^2/4). The same holds for (U-V)/U, by V<=U<=M. But s=m tends to infinity, and the difference from the additive-root extremal exterior-leaf count is m-1. Therefore no finite bound depending only on a fixed positive relative-deficit tolerance controls this exterior-leaf discrepancy, even at p=2,h=1. This is not a claim about rotation distance, normalized leaf fractions, or absolute deficit. Indeed F_L(s)-F_L(s+1)>=1 proves absolute deficit bounds the excess s (or s-1 for additive roots). This does not address general p or h.

## Finite check
A direct JS enumeration of balanced fixed-s profiles for L=4..30 was executed in chat; the analytic proof above, not the check, establishes minimality. Minimality refers only to the specified exterior-leaf property, not an unspecified stability conjecture.

## Minimal replay (Python)
```python
for L in range(4,31):
    F = [max(a*(L-s-a)+s for a in range(2,L-s-1))
         for s in range(L-3)]
    assert F == [(L-s)**2//4+s for s in range(L-3)]
    assert all(x>y for x,y in zip(F,F[1:]))
    if L==5: assert F==[6,5]
    if L==6: assert F==[9,7,6]
```
The Python replay is supplied but was not executed in chat.

Next: determine whether absolute deficit bounds a suitable leaf-relocation distance uniformly in p, after quotienting additive associativity and commutativity.
