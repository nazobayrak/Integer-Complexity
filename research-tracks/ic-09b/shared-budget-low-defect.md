# IC-09B: Shared budget and low-defect transfer

Input: bounded-ternary-desuspension.md, blob 977a1975fbd8ba1b2a1991822e178c7e0ae5ea91, read from main. C(1)=1, targets n>1. Let e=2-3 log_3 2, c=3 log_3 2.

## Allocation theorem
For 2e <= D < 3e, each positive-defect additive-root block has defect x>=e, total defects <=D, and ternary valuation <= B(x) from the previous note. In this interval floor(2*3^(x/3))=2 (since 2*3^e=9/4<3), so B(x)=1+floor(F(x)), F(x)=2^((x+c)/e-1). At most two blocks occur. One contributes <=B(D). Two, by monotonicity, may be assigned total defect D; convexity of F(x)+F(D-x) on [e,D-e] gives maximum at endpoints. Their combined valuation is <=2+floor(F(e)+F(D-e)). Thus H_new=max(B(D),2+floor(F(e)+F(D-e)) is sufficient by the deletion proof in the input. Strict improvement over 2B(D): F(e)+F(D-e)<=F(D) because F(e)<=F(D-e) and F(D)=2F(D-e). Hence H_new<=B(D)+1<2B(D), since B(D)>1. This uses the continuous envelope, not convexity of floor(F).

At D=2e the exact allocation maximum is max(B(2e),2B(e)); high-precision numerical evaluation (70 decimal digits, not certified interval arithmetic) gives B(e)=206367, B(2e)=412733, so allocation maximum 412734 versus old 825466. The tempting rule of putting all defect into a single block fails for the relaxed B allocation: 2B(e)>B(2e) in this numerical check. This is not a realizable arithmetic counterexample. The symbolic strict improvement does not depend on numerical rounding.

## Stronger exact result on the same regime
For any optimal additive-root block a+b, a<=b, with defect <3e, the bound a<=2*3^(D/3)<3 forces a=1 or 2. If a=1 and b>=4, defect >=1-3 log_3(5/4)>3e (equivalent to (32/5)^3>243). If a=2 and b>=3, defect >=2-3 log_3(5/3)>3e (equivalent to (24/5)^3>81). Remaining sums have values 2,3,4. Their defects are e,0,2e and ternary valuations 0,1,0. Therefore every noncanonical block has valuation zero. Choose k attaining stable complexity of n and flatten an optimal tree for 3^k n; all ternary valuation lies in canonical 3 blocks, so delete k. Hence delta_st(n)<3e implies C(n)=C_st(n) for all n>1; no smoothness or ternary valuation hypothesis. This is a restricted elementary proof, not a novelty claim or improvement on known low-defect stability literature.

## Independent finite check
Executed Python exact integer DP for all 2<=n<=500. For each n compute minimum additive root cost and minimum product cost over divisors <=isqrt(n); C(1)=1. Test delta(n)<=2e using exact inequality 64*3^C(n)<=81*n^3. Retain n only if minimum additive root cost equals C(n). Output (n,C(n),v3(n)): [(2,2,0),(3,3,1),(4,4,0)].

Replay:
```python
from math import isqrt
N=500
C=[0,1]+[0]*(N-1)
rows=[]
for n in range(2,N+1):
    a=min(C[i]+C[n-i] for i in range(1,n//2+1))
    C[n]=min([a]+[C[i]+C[n//i] for i in range(2,isqrt(n)+1) if n%i==0])
    if a==C[n] and 64*3**C[n]<=81*n**3:
        t=n; q=0
        while t%3==0:
            t//=3; q+=1
        rows.append((n,C[n],q))
assert rows==[(2,2,0),(3,3,1),(4,4,0)]
print(rows)
```

Finite check is independent of proof and is not used to extend scope. Next step: classify positive-defect additive blocks divisible by 3 at the first larger defect where they occur, using smaller-summand cost and divisibility together. No Drive changes.
