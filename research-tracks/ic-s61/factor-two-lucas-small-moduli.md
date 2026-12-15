# S61 factor-two obstruction at trial 229
Scope: T=455934283185072203297200793467779188; inherited consolidated additive obligation at 72bd256f04790ef2b5d797a95effd6553ca64f28, dyadic-certificates/IC-141-additive-only-consolidation/README.md. The inherited W boundary is not independently replayed here.

The following standalone Python 3 script verifies full Lucas certificates and regenerates unpruned exact residue maxima through budget 229. No dependency on sympy in verification. It records a no-gain result for root (2,227,2). This root requires C(T/2)>=228 to exclude it. All seven tested moduli fail to exclude it; no new complexity bound or Y/141 closure is claimed. The larger inherited moduli and their hashes have not been replayed in this pass.

```python
from math import prod,gcd
T=455934283185072203297200793467779188
N=T//2
cert=[
(3,2,{2:1}),(7,3,{2:1,3:1}),(13,2,{2:2,3:1}),
(5,2,{2:2}),(11,2,{2:1,5:1}),(23,5,{2:1,11:1}),
(277,5,{2:2,3:1,23:1}),(2419873,10,{2:5,3:1,7:1,13:1,277:1}),
(17,3,{2:4}),(19,2,{2:1,3:2}),(197,2,{2:2,7:2}),
(757,2,{2:2,3:3,7:1}),(17000707,3,{2:1,3:1,19:1,197:1,757:1}),
(2312096153,3,{2:3,17:1,17000707:1}),
(67,2,{2:1,3:1,11:1}),(7639,7,{2:1,3:1,19:1,67:1}),
(36583,7,{2:1,3:1,7:1,13:1,67:1}),(241,7,{2:4,3:1,5:1}),
(281,3,{2:3,5:1,7:1}),(14051,2,{2:1,5:2,281:1}),
(88043567,5,{2:1,13:1,241:1,14051:1}),
(20372474980721988613,5,{2:2,3:2,23:1,7639:1,36583:1,88043567:1})]
known={2}
for p,a,fs in cert:
    assert set(fs)<=known
    assert prod(q**e for q,e in fs.items())==p-1
    assert pow(a,p-1,p)==1
    assert all(gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in fs)
    known.add(p)
factors=[2,2,2419873,2312096153,20372474980721988613]
assert set(factors)<=known and prod(factors)==T
assert N==227967141592536101648600396733889594
expected={
7:811022383617810278826245323491815076,
8:946192780887445325297286210740450922,
9:720908785438053581178884731992724528,
13:1081363178157080371768327097989086768,
16:946192780887445325297286210740450922,
27:569606941580684311054921269722647552,
32:826041316647769728434138755408330170}
for m,v in expected.items():
    D=[[0]*m for _ in range(230)]
    D[1][1]=1
    for t in range(2,230):
        R=D[t]=D[t-1].copy()
        for i in range(1,t//2+1):
            A,B=D[i],D[t-i]
            for a,x in enumerate(A):
                if not x: continue
                for b,y in enumerate(B):
                    if not y: continue
                    k=(a+b)%m; R[k]=max(R[k],x+y)
                    k=a*b%m; R[k]=max(R[k],x*y)
    assert D[227][N%m]==v and v>=N
    print(m,227,N%m,v)
```

Recurrence justification: positive values maximize both addition and multiplication independently within fixed operand residues and budgets. Every formula has a root operation or is a literal one; the carry-forward row allows smaller budgets. Thus induction proves exact at-most-budget maxima, not just heuristic estimates. Zero denotes an empty fiber. Horizon 229 includes the queried 227. This is a new independent small-modulus control, not a match of the inherited seven larger tables. The factorization was discovered using sympy and the displayed modular witness conditions were checked during discovery; the standalone transcription above has not separately been executed as a file.
