# Exact parity gap for singleton faces and one product

In the literal-one binary formula model (unit products allowed), use the exact-leaf profile M(L,g,s,r) of intersections/residue-face-envelope.md. For k>=2, L=4k, g=1, s=1, modulus 2, the even maximum is 4k²-4k+2 and the odd maximum is 4k²-2k+1. The structural marginal is the latter; the even marginal with g=1 and unrestricted s is 4k². Thus the joint even bound improves their minimum by 2k-1.

Proof: flatten all additions. A one-product formula has value ab+c, a,b>=1, c>=0, a+b+c=L. Its cograph has a singleton maximal independent set iff c>=1: the product component is a disjoint union of two cliques, joined with c singleton vertices. For odd c, a+b is odd, so ab+c is odd. For c=2 the largest even value requires both factors even, giving a=2k-2,b=2k and value 4k²-4k+2. For even c>=4, ab+c<= (L-c)^2/4+c, decreasing on [1,L-2], so <=(2k-2)^2+4 <=4k²-4k+2 for k>=2. The structural maximum is at c=1 with a=2k-1,b=2k, giving odd value 4k²-2k+1 (use floor of the same decreasing bound). Without singleton constraint, c=0,a=b=2k gives the even marginal, and the same bound on [0,L-2] proves optimality. These constructions are legal and attain all bounds.

Finite replay (executed equivalent JS enumeration for k=2..100, all passed):
```python
for k in range(2,101):
    L=4*k
    best=[0,0]
    for a in range(1,L-1):
        for b in range(1,L-a):
            n=a*b+L-a-b
            best[n%2]=max(best[n%2],n)
    assert best==[4*k*k-4*k+2,4*k*k-2*k+1]
```

Scope: proof for one multiplication gate only, not a new power-conjecture certificate. Novelty relative to the two assigned notes, not the entire repository or literature. Next: extend the parity loss to g>=2 via the flattened additive/multiplicative skeleton.
