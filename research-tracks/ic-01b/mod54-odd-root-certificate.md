# IC-01B — modulus-54 certificate, independently replayed

Base: exact-odd-child-budget.md, current main blob 1a5e4c2b06176279222a4d597a72edb2e09592be. This archives the previous conversation's pure-power finite test, replayed on 2026-12-13 with Python arbitrary-precision integers.

Hypotheses: N=2^a is a least failure of C(N)=2a; optimal root N=A+B, 1<A<=B both odd; no optimal even-even root exists. Write C(N)=2a-e, e>=1. Then A has a compulsory nontrivial product root (an additive root would regroup into even-even), so t=C(A)>=6; if t=6 both odd factors have cost 3 and are 3, hence A=9. For t>=7, C(B)<=2a-8 and B>2^a-2^ceil(a/2) by the earlier square-root bound. For t=6, B=2^a-9 is odd and prime to 3, and C(B)<=2a-7.

Exact recurrence: F[m,r] is the largest positive value of an exactly m-leaf +/* tree congruent to r mod 54 (absent if unattainable). F[1,1]=1. For every i+j=m and attainable child states u,v, maximize F[i,u]+F[j,v] in state u+v and F[i,u]*F[j,v] in state uv (mod 54). Inductively each candidate has a witness by joining child witnesses; every tree is dominated by the candidate from its child residues since both operations are monotone and preserve congruences. Padding with multiplication by 1 identifies exactly m with at most m. Thus odd and v3=0 maxima extracted below are exact. Residues also distinguish v3=1,2 and v3>=3, not exact valuations beyond 2.

Replay:
```python
M=54
L=145
F=[{} for _ in range(L+1)]
F[1]={1:1}
for m in range(2,L+1):
    D={}
    for i in range(1,m//2+1):
        for x in F[i].values():
            for y in F[m-i].values():
                for z in (x+y,x*y):
                    r=z%M
                    D[r]=max(D.get(r,0),z)
    F[m]=D
def odd(m):
    return max(v for r,v in F[m].items() if r%2)
def unit3(m):
    return max(v for r,v in F[m].items() if r%2 and r%3)
for a in range(68,76):
    x,y=unit3(2*a-7),odd(2*a-8)
    print(a,x,y)
    assert x<2**a-9
    assert y<=2**a-2**((a+1)//2)
assert unit3(3)==1 and unit3(6)==7
```
Replay output (a, odd v3=0 max, odd max):
```
68 218837978263024718419 182364981885853932015
69 437675956526049436837 328256967394537077627
70 875351913052098873673 984770902183611232881
71 1969541804367222465763 1641284836972685388135
72 3939083608734444931525 2954312706550833698643
73 7878167217468889863049 8862938119652501095929
74 17725876239305002191859 14771563532754168493215
75 35451752478610004383717 26588814358957503287787
```
Combined with prior 10..67 check, pure nonunit odd-root class requires a>=76. Not an exclusion of unit or even roots, or mixed powers. No claim about first surviving exponent.

Scaling: fixed valuation equality fails already at c=0, m=3 (1 to 7). Shifted valuation gives only >= by multiplying by 3^b, provided both exact states lie below the valuation cutoff. For a residue state containing the ordinary maximum E(m), m>=2, equality at the shifted residue follows from E(m+3b)=3^b E(m) and the witnessed lower bound. No general shifted equality claimed or checked here. The previous conversational claim that the ordinary envelope alone excluded 69 and 70 was incorrect; see separate sharp odd nonmaximizer proof for valid uniform bounds.
