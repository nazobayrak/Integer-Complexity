# IC-10F — Exact residue-conditioned inverse formula certificate

Follow-up to research-tracks/ic-09c/README.md, fetched on main (blob 766f9760b3bc9f75c53e7753981a22b4bf981ca6). No Drive changes.

For N=(1+3^a)(1+3^b), a,b>=2, the literal construction uses L=3(a+b)+2 leaves (each power is a product of separate three-one sums, plus one exterior literal per factor). No sharing. M(L-1)=4*3^(a+b-1), whereas N/3^(a+b)<=100/81<4/3, so the unrestricted growth certificate fails throughout this restricted family.

Define D[l,r] as the exact maximum value of a positive +/* formula with exactly l leaves and residue r modulo m, unattainable states omitted. D[1,1 mod m]=1. For each split i+j=l and reachable residues u,v, put x=D[i,u], y=D[j,v]; maximize D[l,(u+v) mod m] with x+y and D[l,uv mod m] with xy. Both operations are monotone on positive integers and preserve output residues when replacing children by residue maxima. Every formula splits at its root; every update is realized by actual child formulas. Induction proves equality, not merely an upper bound. Commutativity permits i<=j. E(B,r)=max_{1<=l<=B}D[l,r]. If N>E(L-1,N mod m), then no cheaper formula exists.

Executed independent exact integer-valued JavaScript DP for m=3 through 25 leaves (all values <= M(25)=8748, hence safe integers). Results:
|a|b|N|L|E(L-1,1)|
|--:|--:|--:|--:|--:|
|2|2|100|14|82|
|2|3|280|17|256|
|2|4|820|20|730|
|3|3|784|20|730|
|3|4|2296|23|2188|
|4|4|6724|26|6562|

All six pass, giving exact complexity L. No all-exponent inference. For first pair exact rows D[1..13] in residue order 0,1,2 (dash=unattainable):
(-,1,-),(-,1,2),(3,1,2),(3,4,2),(6,4,5),(9,7,8),(12,10,8),(18,16,14),(27,19,20),(36,28,32),(54,40,38),(81,64,56),(108,82,80).
Modulus 2 fails for N=100 (envelope 108), while modulus 3 succeeds.

Replay (equivalent Python, not separately executed):
```python
def envelope(m,B):
    D=[{} for _ in range(B+1)]
    D[1][1%m]=1
    for l in range(2,B+1):
        for i in range(1,l//2+1):
            for x in D[i].values():
                for y in D[l-i].values():
                    for z in (x+y,x*y):
                        r=z%m
                        D[l][r]=max(D[l].get(r,0),z)
    return D
D=envelope(3,25)
expected=[82,256,730,730,2188,6562]
got=[]
for a in range(2,5):
    for b in range(a,5):
        N=(1+3**a)*(1+3**b)
        L=3*(a+b)+2
        E=max(D[l].get(N%3,0) for l in range(1,L))
        got.append(E)
        assert E<N
assert got==expected
assert max(d.get(0,0) for d in envelope(2,13)[1:])==108
```

Complexity O(B^2 m^2) arithmetic operations and O(Bm) states, not constant bit cost. This is a proof of the recurrence plus finite evaluation, not a novelty claim or production speed benchmark. Next: derive a symbolic upper bound on residue-1 maxima at budgets 3K+1, or identify where this modular screen stops certifying the family. Keep that question separate from the six proved cases.
