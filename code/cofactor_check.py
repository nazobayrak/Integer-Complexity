from math import isqrt
N=6561
C=[0]*(N+1); C[1]=1
for n in range(2,N+1):
    best=n
    for a in range(1,n//2+1):
        best=min(best,C[a]+C[n-a])
    for a in range(2,isqrt(n)+1):
        if n%a==0: best=min(best,C[a]+C[n//a])
    C[n]=best
# Maximum value with at most L leaves, exhaustive budget recurrence.
M=[0]*26; M[1]=1
for L in range(2,26):
    M[L]=max(max(M[i]+M[L-i],M[i]*M[L-i]) for i in range(1,L))
p=1499
assert all(p%d for d in range(2,isqrt(p)+1))
assert C[p]==25 and C[2*p]==24
assert M[23]==4374 and M[24]==6561
assert all(C[p*m]>=24 for m in range(1,M[24]//p+1))
print(f'C({p})={C[p]}; maximum value with 23 leaves={M[23]}; with 24 leaves={M[24]}')
for m in range(1,M[24]//p+1): print(f'm={m}, n={p*m}, C={C[p*m]}')
print('All multiples with fewer than 24 leaves excluded; m(p)=24.')
# Verify the integer allocation identity for exponents and finite budgets.
count=0
for a in range(1,13):
    for budget in range(1,513):
        expected=25*a-min(a,budget.bit_length()-1)
        feasible=[25*a-k for k in range(a+1) if 2**k<=budget]
        assert min(feasible)==expected
        count+=1
print(f'{count} allocation checks passed.')
