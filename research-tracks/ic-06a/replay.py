# Numerical superset check; no tree realizability assumed.
def v(n,p):
    k=0
    while n%p==0:
        n//=p
        k+=1
    return k

count=0
for a in range(1,14):
    for b in range(1,9):
        N=2**a*3**b
        if N>10000: continue
        for x in range(6,N,6):
            y=N-x
            if y%6: continue
            u,w=[v(x,p) for p in (2,3)],[v(y,p) for p in (2,3)]
            for i in range(u[0]+1):
                for j in range(w[0]+1):
                    for k in range(u[1]+1):
                        for l in range(w[1]+1):
                            g=(abs(i-j),abs(k-l))
                            H=(a-min(i,j),b-min(k,l))
                            assert any(H[t]>=g[t]+1 for t in (0,1))
                            count+=1
print(count)
