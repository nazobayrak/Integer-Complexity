import numpy as np
from collections import Counter

def wh(a):
 a=np.array(a,dtype=np.int64).copy(); n=len(a); s=1
 while s<n:
  for i in range(0,n,2*s):
   x=a[i:i+s].copy();y=a[i+s:i+2*s].copy(); a[i:i+s]=x+y;a[i+s:i+2*s]=x-y
  s*=2
 return a
# Intrinsic phase coordinates: sum adds a relative phase; product concatenates.
def plus(a,b): return np.concatenate([np.add.outer(b,a).ravel(),np.subtract.outer(a,b).T.ravel()])
def prod(a,b): return np.multiply.outer(b,a).ravel()
one=np.array([1]); two=plus(one,one); three=plus(two,one); five=plus(prod(two,two),one); seven=plus(prod(two,three),one)
def v2(x): return (int(x)&-int(x)).bit_length()-1 if x else 999

def smith(signed, bits=24, get_basis=False):
 n=len(signed); mod=1<<bits; mask=mod-1
 coeff=wh(signed)//n; assert np.array_equal(wh(coeff),signed)
 indices=np.bitwise_xor.outer(np.arange(n),np.arange(n)); A=coeff[indices]&mask
 # track inverse of row operations modulo 2^bits, allowing image lattice basis extraction
 V=np.eye(n,dtype=np.int64) if get_basis else None
 vals=[]
 for i in range(n):
  B=A[i:,i:]; nz=B[B!=0]
  if not len(nz): break
  low=nz&-nz; p=int(low.min()); r,c=np.argwhere((B!=0)&((B&-B)==p))[0]+i
  A[[i,r],:]=A[[r,i],:]; A[:,[i,c]]=A[:,[c,i]]
  if get_basis: V[:,[i,r]]=V[:,[r,i]]
  inv=pow(int(A[i,i])//p,-1,mod)
  A[i,:]=(A[i,:]*inv)&mask
  if get_basis: V[:,i]=(V[:,i]*pow(inv,-1,mod))&mask
  q=A[i+1:,i]//p
  A[i+1:,i:]=(A[i+1:,i:]-q[:,None]*A[i,i:])&mask
  if get_basis: V[:,i]=(V[:,i]+V[:,i+1:]@q)&mask
  # column clears do not affect subsequent lower-right block
  A[i,i+1:]=0
  vals.append(v2(p))
 assert len(vals)==np.count_nonzero(signed),(len(vals),np.count_nonzero(signed))
 return Counter(vals), V[:,:len(vals)] if get_basis else None

def rank2(M):
 M=np.array(M,dtype=np.uint8).copy()&1; r=0
 for j in range(M.shape[1]):
  inds=np.flatnonzero(M[r:,j]);
  if not len(inds): continue
  k=r+inds[0];M[[r,k]]=M[[k,r]]
  for i in np.flatnonzero(M[:,j]):
   if i!=r:M[i]^=M[r]
  r+=1
  if r==M.shape[0]:break
 return r
for name,b in [('3',three),('5',five),('7',seven),('3*5',prod(three,five)),('3*3*7',prod(prod(three,three),seven))]:
 f=b*b-1; d=len(b).bit_length()-1; cnt,V=smith(f,get_basis=True); assert cnt == smith(f,bits=26)[0]
 F=np.column_stack([wh(V[:,i]) for i in range(V.shape[1])]);assert not np.any(F%4)
 j=min(v2(x) for x in F[0]); Q=(F//4)%2
 print(name,'d',d,'B',b[0],'zeros',sum(f==0),'smith',sorted(cnt.items()),'j',j,'Qdim',rank2(Q),'spectral signed magnitudes',Counter(abs(b)),flush=True)
 if len(b)<=16:
  print('local Q row types by magnitude', {int(v): sorted(set(tuple(row) for row in Q[abs(b)==v])) for v in sorted(set(abs(b)))},flush=True)
