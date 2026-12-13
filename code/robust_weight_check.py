from time import perf_counter
from itertools import product

def check(P,W):
    cap=2*sum(W)-1
    # minimal leaf cost states (n, tuple of robust valuations); product by 1 is redundant for valuations
    rows=[set() for _ in range(cap+1)]; rows[1].add((1,(0,)*len(P)))
    seen=set(rows[1]); count=0
    for l in range(2,cap+1):
        cur=set(); add=set()
        for i in range(1,l//2+1):
            j=l-i
            for a,ra in rows[i]:
                for b,rb in rows[j]:
                    if i==j and (a,ra)>(b,rb):continue
                    s=a+b
                    r=tuple(0 if s%p else (1 if a%p else min(x,y)) for p,x,y in zip(P,ra,rb))
                    state=(s,r)
                    if sum(x*y for x,y in zip(W,r))>l:
                        print('FAIL',P,W,'L',l,'children',i,a,ra,j,b,rb,'output',state,flush=True);return
                    add.add(state)
                    if a>1 and b>1:cur.add((a*b,tuple(x+y for x,y in zip(ra,rb))))
        cur.update(add); cur.difference_update(seen); rows[l]=cur;seen.update(cur);count+=len(add)
        print('row',P,l,len(cur),len(add),flush=True)
    print('PASS',P,W,'cap',cap,'states',len(seen),'additive row states',count,flush=True)

if __name__=='__main__':
    start=perf_counter()
    check((2,3,5),(2,3,5))
    check((2,3,5,7),(2,3,5,6))
    print('seconds',perf_counter()-start)
