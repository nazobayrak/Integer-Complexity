# IC-01B — sharp odd nonmaximizer theorem

For positive integer complexity C with + and * and separate leaf costs, define O(m)=max odd n with C(n)<=m. Then O(3q)=3^q (q>=1), O(3q+1)=3^q (q>=0), O(3q+2)=5*3^(q-1) (q>=1), and for q>=2,
    R_odd(q)=max{n odd: C(n)<=3q, n<3^q}=7*3^(q-2).
This is a proof for all q, not a finite test. The lower bounds are constructions by threes, padding by *1, and 5 or 7 times threes. The 7 construction is 3*2+1 with 6 leaves. Dependency: classical ordinary maximum E(m) as stated in exact-odd-child-budget.md.

Proof: simultaneous induction on exact leaf count (pad by *1). O(1)=O(2)=1; use upper bound O(3q+2)<=5*3^(q-1) also at q=0. At 3 leaves the only odd nonmaximizer is 1, bounded by 7/3. Ordinary maximum gives O(3q)=3^q.

Product root: both children odd. Write their budgets 3u+r and 3v+s.
* Total 3q, residues (0,0): u+v=q; if product is not 3^q at least one child is nonmaximal. Induction (including 3-leaf boundary) bounds product by 7*3^(q-2). Residues (1,2): u+v+1=q; product <=5*3^(q-2).
* Total 3q+1, residues (0,1): product <=3^q. Residues (2,2): u+v+1=q; product <=25*3^(q-3)<3^q.
* Total 3q+2, residues (0,2): product <=5*3^(q-1). Residues (1,1): product <=3^q<=5*3^(q-1).

Additive root: growth bounds sum by 3^(i/3)+3^((m-i)/3), convex in i. Use 3^(1/3)<1.5, 3^(-1/3)<0.7, 3^(2/3)<2.1, all verified by cubing.
* Total 3q, q>=3: sum /3^q <1.5/3^q+0.7<=1/18+0.7<7/9. At q=2 the three budget pairs (1,5),(2,4),(3,3) have exact ordinary sum bounds 7,6,6.
* Total 3q+1: if one child is a leaf, the other is even by oddness of sum; its ordinary maximum 3^q is odd, so sum<=3^q. Otherwise both budgets >=2 and convexity gives sum <2.1+0.7*3^q<=3^q for q>=2. q=1 follows from E(4)=4; q=0 is a leaf.
* Total 3q+2: if a child is a leaf, sum<=1+4*3^(q-1)<=5*3^(q-1) for q>=1. Otherwise sum<2.1+3^q<=5*3^(q-1) for q>=2. q=1 follows from E(5)=6 and oddness; q=0 already covered.
This proves the induction and sharpness.

## Consequence under original IC-01B hypotheses
Let N=2^a3^b be a divisibility-minimal failure (least exponent for b=0), C(N)=2a+3b-e, e>=1. Assume an optimal odd split N=A+B with 1<A<=B, and no optimal even-even root. Then t=C(A)>=6 and B>3^b(2^a-2^ceil(a/2)), as in exact-odd-child-budget.md. Thus B odd has budget <=m+3b where m=2a-7=3q+r. For r=1,2 the exact O formula scales by 3^b (here q>=1). For r=0, when 2^a<=3^q, B<N<=3^(q+b), so the sharp odd nonmaximizer theorem applies. Otherwise use ordinary max. Hence B<=3^b U(a) where U is defined in the replay. No fixed-v3 scaling assumed.

Exact finite replay (executed integer comparisons for 68..85; below minimal range):
```python
def U(a):
    q,r=divmod(2*a-7,3)
    if r==0:
        return 7*3**(q-2) if 2**a<=3**q else 3**q
    if r==1: return 3**q
    return 5*3**(q-1)
for a in range(68,72):
    assert U(a)<=2**a-2**((a+1)//2)
assert U(72)>2**72-2**36
assert U(73)<=2**73-2**37
```
Combined with original finite 10..67 result and growth excluding a<10, this proves a>=72 uniformly in b and separately excludes a=73 in this root class. The relaxed test fails to exclude 72; no claim of actual counterexample existence. The prior conversational claim that ordinary E alone excluded 69 and 70 was false; this proof supplies the correct odd-envelope argument. Pure-power stronger finite result a>=76 remains in mod54-odd-root-certificate.md. Neither result excludes unit or even roots.

No repository-wide novelty claim. No Drive edits.
