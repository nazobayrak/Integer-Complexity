from fractions import Fraction
seeds=[(1,0)]+[(2**a,2*a) for a in range(1,10)]+[(5*2**a,5+2*a) for a in range(4)]+[(7*2**a,6+2*a) for a in range(3)]+[(19,9),(13,8)]
allowed=[]
for u,c in seeds:
    for j in range(-10,1):
        if u*Fraction(3)**j>=1 and c+3*j<=1:allowed.append((u,j))
if set(allowed)!={(1,0),(4,-1),(32,-3),(256,-5),(10,-2),(28,-3)}:raise RuntimeError(allowed)
# j<-10 impossible because every seed <=512<3^10; j>0 fails cost.
for k in range(5,101):
    n=3**k
    from_class={u*3**(k+j) for u,j in allowed if k+j>=0}|{n+3**j for j in range(k)}
    proposed={n,n+3**0,32*3**(k-3),256*3**(k-5)}|{n+3**j for j in range(k)}
    ordered=[n+3**(k-1),32*3**(k-3),n+3**(k-2),256*3**(k-5)]+[n+3**j for j in range(k-3,-1,-1)]+[n]
    if from_class!=proposed or len(proposed)!=k+3 or ordered!=sorted(proposed,reverse=True):raise RuntimeError(k)
print('finite seed arithmetic and full ordering checks: 96')
