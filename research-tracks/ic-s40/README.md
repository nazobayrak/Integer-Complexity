# S40 — partial exact frontier
Pinned source 343994976057c6bc304747bce8a7654c627fdecb, bottom-closure/next-frontier.json. N=5690266244154435080450969985141593971, budget 236. No quotient closure.
Exact E(b) cap leaves additive operands 1,2,3,4. For N-a at budget 236-a the respective additive caps are 3,2,1,0. All four children have logarithmic lower bound 232. In particular N-4 at budget 232 has no additive root. Its verified divisor 3 leaves 1896755414718145026816989995047197989 at budget 229; this split is not excluded here. Another exact decomposition is N-4=3*48499543*39108727575394783138822359523; the last factor is composite (base-2 Fermat remainder 24347925393768072437112867381). No complete factorization or primality claim. N itself is composite: base-2 Fermat remainder 4295106803536822768197344851810877123. Product roots remain unenumerated. No residue/digit screen applied without horizon audit.
Replay (Python 3):
```python
N=5690266244154435080450969985141593971
def E(k):
    if k==1: return 1
    if k%3==0: return 3**(k//3)
    if k%3==1: return 4*3**((k-4)//3)
    return 2*3**((k-2)//3)
def cap(n,b):
    return max([E(a) for a in range(1,b//2+1) if E(a)+E(b-a)>=n],default=0)
assert cap(N,236)==4
assert [cap(N-a,236-a) for a in range(1,5)]==[3,2,1,0]
assert all(3**231<(N-a)**3<=3**232 for a in range(1,5))
assert N-4==3*48499543*39108727575394783138822359523
assert pow(2,N-1,N)==4295106803536822768197344851810877123
q=39108727575394783138822359523
assert pow(2,q-1,q)==24347925393768072437112867381
```
Cap justification: order child budgets, pad to trial budget; E is monotone and bounds both operands. No claim of sufficient conditions. Blocker: certified factor enumeration for N and children, plus remaining additive descendants.