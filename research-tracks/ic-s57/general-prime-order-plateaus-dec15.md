# General arithmetic-tree prime-order plateaus, Dec 15

Scope: arbitrary integral base b with |b|>=2, positive integral coefficient c, prime p not dividing bc, exponent e>=0. No literal-one complexity or specialized target. For b=1 the factor is constant; b=-1 is a parity test (even: 1+c; odd: 1-c, including zero). Define v_p(0)=infinity. Negative base with |b|>=2 is covered by the same modular argument.

## Order and solvability

Choose seed level m=1 for odd p, m=2 for p=2 (at q=1 for p=2 every exponent works). Let d=ord_{p^m}(b), h=v_p(b^d-1)>=m. For every q>=m,
D_q=ord_{p^q}(b)=d*p^max(0,q-h).
Indeed any identity exponent at q>=m is dt, and v_p(b^(dt)-1)=h+v_p(t) by LTE; in the binary case b^d=1 mod 4, so the same identity applies. This identity also follows by binomial expansion, first for t prime to p, then repeatedly raising to p. Thus h is the last level before permanent multiplicative-order growth.

The divisibility target is b^e=-c^(-1) mod p^q. If the seed has no solution, no q>=m works. Otherwise let e_m be its unique representative in [0,d), s=v_p(1+c*b^e_m). For q<=h, all e=e_m+dt give the same value modulo p^h. If s<h, solvability holds exactly m<=q<=s and dies forever; if s>=h, the seed survives through h and all higher levels. Proof of the latter: for q>=h, D_{q+1}=p D_q and v_p(b^D_q-1)=q. If e_q solves level q, write
A=(1+c*b^e_q)/p^q mod p,
B=(b^D_q-1)/p^q mod p.
For e=e_q+jD_q, j=0,...,p-1, the new quotient modulo p is A-jB, since c*b^e_q=-1 mod p. Unique digit j=A*B^(-1) mod p. Hence e_{q+1}=e_q+jD_q. All solutions at any live level are e_q+D_q*t, t>=0. The canonical exponent is nondecreasing; its separate plateau lasts exactly as long as its current shifted factor's valuation, then a positive digit is necessary. Order plateaus and exponent plateaus are distinct.

## Sharp declared weight

For fixed tree schema 1+c*product_{i=1}^e b, with the e=0 case interpreted as 1+c, declare arbitrary nonnegative leaf weights w_1,w_c,w_b and separate per-node addition alpha and multiplication mu, independent of shape. Every binary multiplication tree of c and e base leaves has e multiply nodes. Thus W(e)=w_1+w_c+alpha+e(w_b+mu). At live level q its exact least weight is W(e_q), attained; at dead level it is infinity. Positive exponents only: replace e_q=0 by D_q. The same minimizer applies to any nondecreasing declared weight W(e). For arbitrary exponent-dependent or shape-dependent weights no monotonicity is automatic: the exact statement is inf_{t>=0} W(e_q+tD_q) (or min if attained), where W is the optimal declared cost within the admissible schema at that exponent. E.g. b=3,c=40,p=11,q=2 gives e=1,6,11,...; assigning W(1)=10,W(6)=1 and all others 10 refutes a universal least-exponent/least-weight equivalence for arbitrary nonmonotone declarations. This is not a minimum over all arithmetic formulas for the same value, and no claim is made about shared subtrees or alternative factorizations. Multiplication reassociation preserves the fixed schema's count; moving addition generally changes the value and is not covered.

## Plateau control

3 mod 11^q: d=5 since 3^5=243=1+2*121 and 3 !=1 mod 11; h=2. For q=1..5 the orders are 5,5,55,605,6655.
c=1: no solution at any level (order odd).
c=10: canonical e=0 at q=1, no solution q>=2 (s=1<h).
c=40: canonical exponents 1,1,31,306,2121.
c=120: canonical exponents 0,0,30,305,2120.
The c=40 plateau is live at q=2; its next digit is 6 because A=121/121=1, B=242/121=2, and 2^(-1)=6 mod 11.

## Executed replay (Python 3)

```python
def val(n,p):
    h=0
    while n%p==0: n//=p;h+=1
    return h
def orbit(b,c,p,q):
    m=p**q;x=1;sol=[];d=0
    while True:
        if (1+c*x)%m==0:sol.append(d)
        x=x*b%m;d+=1
        if x==1:return d,sol
count=0
for p in [2,3,5,7,11]:
    for b in range(2,16):
        for c in range(1,17):
            if b*c%p==0:continue
            m=2 if p==2 else 1
            d,L=orbit(b,c,p,m);h=val(b**d-1,p)
            e=L[0] if L else None
            s=val(1+c*b**e,p) if L else 0
            for q in range(m,5):
                D=d*p**max(0,q-h)
                if q>m and e is not None and (1+c*pow(b,e,p**q))%p**q:
                    old=d*p**max(0,q-1-h)
                    opts=[e+j*old for j in range(D//old) if (1+c*pow(b,e+j*old,p**q))%p**q==0]
                    e=opts[0] if opts else None
                assert orbit(b,c,p,q)==(D,[] if e is None else [e])
                assert (e is not None)==(bool(L) and (s>=h or q<=s))
                count+=1
assert count==2588
for c in [1,10,40,120]: print(c,[orbit(3,c,11,q) for q in range(1,6)])
```

Executed 2588 matched level checks, plus the 20 controls above. The replay enumerates each cyclic orbit independently and tests the lift by enumerating possible digits, not by using the closed inverse formula; the inverse formula is proved algebraically above. Only positive bases tested computationally; negative bases covered algebraically. No other tracks modified.
