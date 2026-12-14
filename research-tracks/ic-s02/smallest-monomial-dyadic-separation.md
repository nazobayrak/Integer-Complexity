# IC-20B / IC-S02 — Smallest-monomial dyadic separation

Predecessors: [two-star inversion](README.md), [three-star collisions](three-star-collisions.md), latter read from default branch at blob 6b0c585965a96ddd32c88d604af32d7b41355ac4.

## Theorem (proved)
Let x_i=2^j_i 3^u_i, j_i>=1, u_i>=0, N=prod(1+x_i), W=sum j_i, J=sum u_i. Set T=N-1-2^W 3^J=e1+e2; e3=2^W 3^J is separate. Suppose j_1=a and j_2,j_3>=a+g for a known integer g>=1. Suppose u_1 belongs to a known integer interval [L,U] contained in [0,J]. Define d(g)=ord_(2^g)(3): d(1)=1, d(2)=2, d(g)=2^(g-2) for g>=3. If U-L<d(g), then the triple is uniquely recoverable up to permutation within the promised class.

Proof: every summand of T other than x_1 is divisible by 2^(a+g). Hence T=2^a 3^u_1 mod 2^(a+g), v2(T)=a and T/2^a=3^u_1 mod 2^g. The order formula follows since odd m has 3^m=3 mod 4 and for even m>0 the standard lifting-the-exponent identity gives v2(3^m-1)=2+v2(m). The g=1,2 cases follow directly. Two exponents have equal residues iff their difference is divisible by d(g); thus an interval of width less than d(g) has at most one candidate. This width criterion is exact for injectivity of the residue map on an entire consecutive interval, not necessary for injectivity of the full target map. Recover x_1, divide N by 1+x_1, subtract a,u_1 from W,J, then apply the two-star quadratic inverse. Check the resulting triple against all hypotheses and N. This is conditional membership/recovery, not exclusion of arbitrary representations outside the class.

For [0,J], J>=1, g>=2+ceil(log2(J+1)) suffices; g=2 also suffices when J=1. For J=0 any positive gap suffices. If all u_i>=1, use [1,J-2] (J>=3) and width J-3. For any known interval of width B use d(g)>B. If the actual gap varies among promised triples but all satisfy d(g)>J, a common threshold g_min can be computed from J, so uniqueness still holds. Feasibility requires W>=3a+2g; if violated the promised class is empty.

## Exact collision check
At W=10,J=7,N=2377375, e3=2239488, T=137886, a=v2(T)=1, T/2=68943.
- A=((1,2),(2,4),(7,1)), gap 1, residue 1 mod 2, all u=1..5 candidates.
- B=((1,3),(3,1),(6,3)), gap 2, residue 3 mod 4, candidates 1,3,5.
Neither satisfies the width-4 criterion for positive ternary exponents. It needs g>=5 (order 8); the fixed W and a allow at most floor((10-3)/2)=3, so the collision lies outside the promised class. This independently checks the displayed all-positive collision, not the predecessor's full enumeration.

Positive control: ((1,3),(6,2),(6,2)), W=13,J=7,N=18311095,e3=17915904,T=395190,a=1,g=5. T/2 mod 32=27, unique u=3 in [0,7], x=54; remaining monomials are 576,576.

## Executed finite check
Exact BigInt enumeration of all unordered triples with repetition from 50 pairs (1<=j<=10,0<=u<=4). 22100 total triples; 3829 satisfy positive actual minimum gap g and J<d(g); 3829 distinct (W,J,N) keys, zero failed minimum-exponent or ternary-residue recovery checks. No independent full quadratic implementation tested here. Reproduction in Python (equivalent to executed JS):
```python
from itertools import combinations_with_replacement
from math import prod
seen=set()
total=eligible=0
for t in combinations_with_replacement([(j,u) for j in range(1,11) for u in range(5)],3):
    total+=1
    g=t[1][0]-t[0][0]
    if g<1: continue
    d=1 if g==1 else 2 if g==2 else 2**(g-2)
    W,J=map(sum,zip(*t))
    if J>=d: continue
    eligible+=1
    N=prod(1+2**j*3**u for j,u in t)
    T=N-1-2**W*3**J
    a=(T&-T).bit_length()-1
    assert a==t[0][0]
    r=(T>>a)%(2**g)
    assert [u for u in range(J+1) if pow(3,u,2**g)==r]==[t[0][1]]
    key=(W,J,N)
    assert key not in seen
    seen.add(key)
assert (total,eligible,len(seen))==(22100,3829,3829)
```
The finite check is corroboration only, not proof or timing evidence.

Next: when the order is smaller than the interval width, enumerate the single congruence class of possible u_1 and apply the exact two-star inverse to each; prove a candidate count and test whether divisibility by 1+2^a 3^u prunes the ambiguous cases. No optimality or witness-existence claim. No Drive changes.
