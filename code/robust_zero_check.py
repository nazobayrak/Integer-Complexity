from time import perf_counter
P=(2,3,5,7); W=(2,3,5,6); cap=2*sum(W)
rows=[set() for _ in range(cap+1)]; rows[1].add((1,(0,)*len(P))); seen=set(rows[1]); zero=set()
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
                if sum(x*y for x,y in zip(W,r))==l:zero.add((l,s,r))
                add.add(state)
                if a>1 and b>1:cur.add((a*b,tuple(x+y for x,y in zip(ra,rb))))
    cur.update(add);cur.difference_update(seen);rows[l]=cur;seen.update(cur)
print('zero-slack additive root states',sorted(zero));print('minimum-cost state count',len(seen))
# direct cost recurrence verifies prime costs and obstruction C(41)
C=[0]*83;C[1]=1
for n in range(2,83):
    C[n]=min(C[a]+C[n-a] for a in range(1,n//2+1))
    for a in range(2,int(n**0.5)+1):
        if n%a==0:C[n]=min(C[n],C[a]+C[n//a])
print('prime costs and 82',[(n,C[n]) for n in (2,3,5,7,41,82)])
