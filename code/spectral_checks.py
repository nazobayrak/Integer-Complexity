"""Reproducible finite checks for the integer-complexity spectral note.
Python 3 + NumPy. No external data required. This is not a proof of either conjecture.
"""
import itertools, math, numpy as np
from functools import lru_cache

def v2(x):
    x=abs(int(x)); return (x&-x).bit_length()-1 if x else math.inf

def walsh(x):
    x=np.array(x,dtype=np.int64).copy(); n=len(x); h=1
    while h<n:
        y=x.reshape(-1,2*h); a=y[:,:h].copy(); b=y[:,h:].copy(); y[:,:h]=a+b; y[:,h:]=a-b; h*=2
    return x

def eliminate(A, bits, rhs=None):
    """Smith pivot elimination modulo 2**bits; optional image-membership RHS."""
    mod=1<<bits; mask=mod-1; A=np.array(A,dtype=np.int64).copy()&mask
    if rhs is not None: rhs=np.array(rhs,dtype=np.int64).copy()&mask
    rows,cols=A.shape; k=0; vals=[]
    while k<min(rows,cols):
        sub=A[k:,k:]; nz=sub[sub!=0]
        if not len(nz): break
        # Find smallest valuation (lowbit).
        low=nz&-nz; piv=int(low.min()); s=v2(piv)
        ii,jj=np.argwhere((sub&-sub)==piv)[0]; i=k+int(ii); j=k+int(jj)
        A[[k,i]]=A[[i,k]]; A[:,[k,j]]=A[:,[j,k]]
        if rhs is not None: rhs[[k,i]]=rhs[[i,k]]
        inv=pow(int(A[k,k])//piv,-1,mod)
        A[k,k:]=(A[k,k:]*inv)&mask
        if rhs is not None: rhs[k]=(int(rhs[k])*inv)&mask
        if rhs is not None and int(rhs[k])%piv: return False
        factors=A[k+1:,k]//piv
        if k+1<rows:
            A[k+1:,k:]=(A[k+1:,k:]-factors[:,None]*A[k,k:])&mask
            if rhs is not None: rhs[k+1:]=(rhs[k+1:]-factors*rhs[k])&mask
        vals.append(s); k+=1
    if rhs is not None: return not np.any(rhs[k:])
    return vals

def smith_signed(values,bits=24):
    n=len(values); w=walsh(values); assert np.all(w%n==0)
    c=w//n; i=np.arange(n); A=c[i[:,None]^i[None,:]]
    vals=eliminate(A,bits); assert len(vals)==np.count_nonzero(values), 'precision insufficient'
    return vals

def witness_degree(values, mode, m=None):
    """Exact minimal q via finite congruence image membership.
    mode='zero': impose exact zero on zero coordinates; conductor corrects residual.
    mode='precision': impose divisibility 2**max(0,m-v2(value)) at nonzero coordinates.
    """
    n=len(values); d=n.bit_length()-1; indices=np.arange(n); degrees=np.array([i.bit_count() for i in range(n)])
    for q in range(d+1):
        if mode=='zero': exps=np.array([max(1,d-q) if z==0 else 0 for z in values])
        else: exps=np.array([max(0,m-int(v2(z))) if z else 0 for z in values])
        assert exps[0]==0
        selected=indices[exps>0]
        if not len(selected): return q
        b=int(max(exps)); mat=((selected[:,None]&indices[None,1:])==indices[None,1:]).astype(np.int64)
        mat*=2**np.maximum(degrees[1:]-q,0)[None,:]
        scale=2**(b-exps[selected]); mat*=scale[:,None]
        if eliminate(mat,b,-scale): return q
    raise AssertionError('delta witness must exist')

@lru_cache(None)
def trees(n):
    if n==1: return ('1',)
    out=[]
    for k in range(1,n):
        for a,b in itertools.product(trees(k),trees(n-k)):
            if (k,repr(a))>(n-k,repr(b)): continue
            out.append(('+' ,a,b))
            if k>1 and n-k>1: out.append(('*',a,b))
    return tuple(out)
@lru_cache(None)
def signed(t):
    if t=='1': return (1,)
    op,a,b=t; x=np.array(signed(a)); y=np.array(signed(b));
    if op=='*': return tuple((x[:,None]*y[None,:]).ravel())
    return tuple(np.r_[(x[:,None]+y[None,:]).ravel(),(x[:,None]-y[None,:]).ravel()])

def run(limit=13,maxd=8):
    records=[]; seen=set()
    for n in range(2,limit+1):
        for t in trees(n):
            if t=='1' or t[0]!='+': continue
            _,A,B=t; P=np.array(signed(A)); Q=np.array(signed(B)); N=int(P[0]+Q[0]);
            if P[0]%2==0 or Q[0]%2==0 or N<4 or N&(N-1): continue
            h=((P[:,None]**2-Q[None,:]**2)//2).ravel(); d=len(h).bit_length()-1
            if d>maxd: continue
            key=tuple(h)
            if key in seen: continue
            seen.add(key); a=v2(N); k=witness_degree(h,'zero'); mu=witness_degree(h,'precision',a); lam=max(smith_signed(h),default=0)
            records.append((n,N,d,k,mu,lam,a+d-2*k,repr(t)))
    return records

def active(t,delta=0,bits=24):
    n=1<<t; A=np.zeros((n,n),dtype=np.int64)
    for i in range(n):
        A[i,i]=delta+4*i.bit_count()
        for j in range(t):
            if i&(1<<j): A[i,i^(1<<j)]=1
    s=eliminate(A,bits); assert len(s)==n-(delta==0); return max(s,default=0)

if __name__=='__main__':
    import csv
    rows=run(); print('distinct normalized squared spectra:',len(rows),'max d:',max(r[2] for r in rows),'max N:',max(r[1] for r in rows))
    print('depth failures:',sum(r[5]!=r[6] for r in rows),'complement failures:',sum(r[3]+r[4]!=r[2] for r in rows))
    with open('spectral_checks.csv','w',newline='') as f:
        w=csv.writer(f); w.writerow(['leaves','endpoint','d','kappa','mu','lambda','prediction','tree']); w.writerows(rows)
    print('active unshifted:',[active(t) for t in range(1,9)])
    print('active shifted (delta=256):',[active(t,256,bits=28) for t in range(1,9)])
    for r in rows:
        if r[5]!=r[6] or r[3]+r[4]!=r[2]: print('FAIL:',r)

    h=np.zeros(32,dtype=np.int64); h[0]=64; h[1::2]=32
    print("artificial depth:",witness_degree(h,"zero"),witness_degree(h,"precision",6),max(smith_signed(h)))
    h=np.zeros(64,dtype=np.int64)
    T=[i for i in range(64) if sum(((i>>(2*j))&3)==3 for j in range(3))%2==0]
    h[T]=64; h[0]=128
    print("artificial lift:",witness_degree(h,"zero"),witness_degree(h,"precision",7),max(smith_signed(h)))
