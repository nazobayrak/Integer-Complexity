# IC S17 — finite quotient prefix

Input: cb77168eb93d4d2442667f2d5b7615eb1c731605, dyadic-theory/arithmetic-structure-and-proofs-effective-ternary-family-2026-12-14.md.

Result: for 2<=j<=25, C(11+32*3^(j-1))=3j+10 except j=4, where C(875)=21. The eventual result is inherited, not replayed.

Use the source's charged-addition traversal and terminal stripping. Recompute C through 27 by the exact root recurrence. For each rational cutoff h/100 enumerate products of prime-to-three terminal parts, storing minimum witnessed product cost (empty product cost zero). Nonnegative defects make every prefix of an admissible product admissible. Replacing a profile by a cheaper witnessed profile cannot remove a possible saving. Strict defect test is n^300>3^(100c-h), with the negative exponent case automatically true. The source's terminal size/defect bound ensures finiteness. Ignore literal-one terminal costs for exclusion; empty products are omitted in witnesses. Cutoffs h=254,166,77,78 apply respectively to zero, one unit, one double, two units. Each region separately satisfies the cutoff since all terminal defects are nonnegative. This overcovers the joint cutoff, safely. The target is coprime to 3, so no external ternary factor. Invert the shapes by exact divisibility and stripping powers of 3. Exponents in the loop are sufficient since all targets are below 3^28. In nested shape the outer large-addition condition may be omitted, safely enlarging the search. Every accepted cost is a constructive upper bound (empty factors omitted). No full target DP.

Replay below (Python 3); executed locally. Profile counts 286,71,11,11. All 24 targets have no budget-compatible hit except j=4, with hits ('zero',21) and ('one',35,8,1,1,21). In particular no hit at cost <=20. Witness 875=5^3*7, cost 21, or 35*(8*3+1), cost 21. Generic witness 2*(4*(4*3^(j-1)+1)+1)+1 costs 3j+10. No other scope claimed.

```python
C=[0,1]
for n in range(2,28):
    C.append(min([C[i]+C[n-i] for i in range(1,n)]+[C[i]+C[n//i] for i in range(2,n) if n%i==0]))
def profiles(h):
    p={1:0}; todo=[1]
    while todo:
        n=todo.pop(); c=p[n]
        for a in range(2,28):
            if a%3==0: continue
            m=n*a; k=c+C[a]
            if k>=p.get(m,999): continue
            if m**300<=3**max(0,100*k-h): continue
            p[m]=k; todo.append(m)
    return p
P={h:profiles(h) for h in [254,166,77,78]}
assert [len(p) for p in P.values()]==[286,71,11,11]
for j in range(2,26):
    q=11+32*3**(j-1); budget=3*j+9; hits=[]
    if q in P[254] and P[254][q]<=budget: hits.append(('zero',P[254][q]))
    for b,h in [(1,166),(2,77)]:
        p=P[h]
        for d,cd in p.items():
            if q%d: continue
            x=q//d-b
            if x<24: continue
            u=0
            while x%3==0: x//=3; u+=1
            if x in p and cd+p[x]+3*u+b<=budget: hits.append(('one',d,x,u,b,cd+p[x]+3*u+b))
    p=P[78]
    for d,cd in p.items():
        if q%d: continue
        z=q//d
        for e,ce in p.items():
            for u in range(30):
                a=e*3**u
                if a<24: continue
                if a>=z: break
                for shape in ['nested','disjoint']:
                    num=z-1 if shape=='nested' else z
                    if num%(a+1): continue
                    x=num//(a+1)-(shape=='disjoint')
                    if x<=0 or (shape=='disjoint' and x<24): continue
                    v=0
                    while x%3==0: x//=3; v+=1
                    if x in p and cd+ce+p[x]+3*(u+v)+2<=budget:
                        hits.append((shape,d,e,u,x,v,cd+ce+p[x]+3*(u+v)+2))
    print(j,q,hits)
    assert (hits==[('zero',21),('one',35,8,1,1,21)] if j==4 else not hits)
```
