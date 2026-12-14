# IC S35 — shifted sums and exponential gaps

Ordinary literal-one +,× complexity only. Independent derivation; no stability assumption. Classical maximum bound value <= 3^(b/3) for b leaves (follows from exact maximal integer product partition). Direct complement bridge n+D=3^m, n,D>=2 gives 3m-C(D)<=3log_3((n+D)/D)<=3log_3 n.

## Proof
Set q=2/3^(2/3). For an additive root with b>=5 leaves, value <= 1+3^((b-1)/3): singleton child gives this immediately; otherwise convexity bounds sum by 3^(2/3)+3^((b-2)/3), which is <= desired bound at b=5 and thereafter (difference increasing).
Flatten root multiplication into blocks each a literal one or additive root. If output nonzero mod 3, every block nonzero mod 3. Normalized block value (divide by 3^(block budget/3)) <=q: budgets 1..4 have nonzero-mod-3 maxima 1,2,2,4; for >=5 use 3^(-1/3)+3^(-5/3)<q. Normalized values multiply.
For b>=301 and product root, if any block has >=10 leaves its normalized value <=3^(-1/3)*28/27; another block contributes <=q, and (28/27)*q<1 (cube both sides). Otherwise >=34 blocks, q^34<3^(-1/3) (equivalently 2^102<3^67). Thus product root value <3^((b-1)/3), and any root value <=1+3^((b-1)/3).
Padding by multiplication by one makes exact-budget exclusions valid for at-most budgets.
For m>=100, 3^m+2^k (k>=1) exceeds the envelope at b=3m+1. For k=1 upper expression gives exact 3m+2.
For k>=101, gap 3^k-2^k exceeds envelope at b=3k since (2/3)^k+3^-k<=17/81<1-3^(-1/3) for k>=4. Hence gap complexity >=3k+1.
Finite replay below extends shifted k=1 to all m>=1, gap to all k>=4. At m=3 envelope permits 29 at budget 10 (maximum residue 2 is 32); 29 is prime, so no proper product; additive root maximum at budget 10 <=1+3^3=28. Product by one can be stripped and padded to an additive root at budget <=10, or use E[9][2]=20. Thus 29 excluded. For general k>=1 and m<=99, no blanket claim.
For k>=4 rounded log bound for gap is 3k, so improvement is one. No dyadic conjecture inference. Cyclotomic factorization G_(2t)=G_t*(3^t+2^t) is an upper bound transfer only; lower bounds on factors do not imply lower bound on product. It does allow ruling out that specific product root if child lower bounds sum exceeds budget.

## Exact finite replay (Python 3)
```python
E=[[0]*3 for _ in range(302)]
E[1][1]=1
for b in range(2,302):
    for i in range(1,b//2+1):
        for r in range(3):
            for s in range(3):
                a,c=E[i][r],E[b-i][s]
                if a and c:
                    u,v=(r+s)%3,r*s%3
                    E[b][u]=max(E[b][u],a+c)
                    E[b][v]=max(E[b][v],a*c)
# zero sentinel means empty. Exact by induction, monotonicity, residue compatibility.
assert [m for m in range(1,101) if E[3*m+1][2]>=3**m+2]==[3]
assert E[9][2]==20 and E[10][2]==32
assert all(E[3*k][(3**k-2**k)%3]<3**k-2**k for k in range(4,101))
assert 2**102<3**67
assert 2**3*28**3<3**2*27**3
```
Equivalent BigInt JS recurrence executed: only shifted exception m=3; zero gap exceptions. Threshold chosen for simplicity, not optimized. No repository-wide novelty audit performed.
