from test import run
for m in [5,7,10,11,13,14,15]:
    m0=m
    while m0%3==0:m0//=3
    h=1
    while pow(3,h,m0)!=1:h+=1
    d=3*h; L=300; D=run(m,L,8); last=[0]*3; count=0; failed=0
    for b in range(1,L-2*d+1):
        for r in range(m):
            for t in range(3):
                vs=[D[b+j*d,r,t] for j in range(3)]
                if min(map(len,vs))<8:continue
                for a,c,e in zip(*vs):
                    count+=1
                    if e-(3**h+1)*c+3**h*a:last[t]=b;failed+=1
    print(m,d,last,count,failed,flush=True)
