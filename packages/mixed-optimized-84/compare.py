"""Isolate the effects of the two digit bounds at the root."""
from height import Height,ds
h=Height()
print('a,unpaired_requests,unpaired_max_b,paired_requests,paired_max_b')
for a in range(80,85):
    D,rows=h.bounds(a)
    vs=[]
    for x,bs in rows.items():
        z=D-100*h.dp[x]
        B=max((1<<q)*h.cap(z-99*q) for q in range(z//99+1))
        end=max(3,(B-ds(2**a-1)+ds(x-1))//2)
        values=[b for b in range(1,end+1) if ds((2**a)*3**b-x)<=B]
        assert set(bs).issubset(values)
        vs+=values
    print(a,len(vs),max(vs),sum(map(len,rows.values())),max(map(max,filter(bool,rows.values()))),sep=',')
