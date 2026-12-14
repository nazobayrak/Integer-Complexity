from itertools import product
def join(A,B):
    return {a|b for a in A for b in B}
def blocks(sizes,start=0):
    K={frozenset()}
    for m in sizes:
        K=join(K,{frozenset()}|{frozenset([i]) for i in range(start,start+m)})
        start+=m
    return K
def facets(K):
    return [f for f in K if not any(f<g for g in K)]
count=0
for h,j,J in product(range(3),range(1,4),range(1,3)):
    A=blocks([2]*j+[3]*J,2*h+1)
    K=join(blocks([2]*h),A|{frozenset([2*h])})
    witnesses=[]; retained=[]
    for F in K:
        L={G for G in K if not F&G and F|G in K}
        fs=facets(L)
        r=h-sum(v<2*h for v in F)
        core={v for v in F if v>=2*h}
        if not core:
            expected={r+1,r+j+J}
            n=2**r*(1+2**j*3**J)
        elif 2*h in core:
            expected={r}; n=2**r
        else:
            b=sum(v<2*h+1+2*j for v in core)
            d=len(core)-b
            expected={r+j-b+J-d}
            n=2**(r+j-b)*3**(J-d)
        assert {len(f) for f in fs}==expected and len(fs)==n
        t=n
        while t%3==0: t//=3
        if t==1:
            witnesses.append(len(F))
            if n>1: retained.append(len(F))
        count+=1
    assert min(witnesses)==h+1
    assert min(retained)==h+j and retained.count(h+j)==2**(h+j)
print("checked faces",count)
