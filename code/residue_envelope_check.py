from math import gcd

def period(m):
    while m%3==0: m//=3
    if m==1: return 1
    a,h=3%m,1
    while a!=1: a,h=a*3%m,h+1
    return h

def tables(m,L):
    M=[[0]*m for _ in range(L+1)]
    A=[[0]*m for _ in range(L+1)]
    P=[[0]*m for _ in range(L+1)]
    M[1][1%m]=1
    for l in range(2,L+1):
        a,p=A[l-1].copy(),P[l-1].copy()
        for i in range(1,l//2+1):
            j=l-i
            for x in M[i]:
                if not x: continue
                for y in M[j]:
                    if not y: continue
                    z=x+y; r=z%m
                    if z>a[r]: a[r]=z
                    if x>=2 and y>=2:
                        z=x*y; r=z%m
                        if z>p[r]: p[r]=z
        A[l],P[l]=a,p
        M[l]=[max(x,y,z) for x,y,z in zip(M[l-1],a,p)]
    return M,A,P

if __name__=='__main__':
    total=0
    for m in range(2,16):
        h=period(m); d=3*h; q=3**h; L=max(100,4*d+20)
        tab=tables(m,L); failures=[]
        for T in tab:
            last=0
            for l in range(1,L-2*d+1):
                if any(T[l+2*d][r]-(q+1)*T[l+d][r]+q*T[l][r] for r in range(m)): last=l
                total+=m
            failures.append(last)
        print(m,h,L,*failures)
    print('scalar recurrence checks:',total)
