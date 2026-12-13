"""Independent full-layer catalogue of optimal formulas of defect <=7/4.
No stabilization, stripped cores, floating point or assumed anchors."""
import math

def require(ok,msg):
 if not ok:raise ValueError(msg)
def ceilroot(z,k):
 if z<=1:return 1
 lo,hi=0,1<<((z.bit_length()+k-1)//k)
 while hi-lo>1:
  m=(hi+lo)//2
  if m**k>=z:hi=m
  else:lo=m
 return hi

def catalogue(limit):
 # 4*m-7 <= 12 log_3 n.
 cut=[ceilroot(3**max(0,4*m-7),12) for m in range(limit+1)]
 layers=[[] for _ in range(limit+1)];layers[1]=[1]
 for m in range(2,limit+1):
  S=set();c=cut[m]
  for a in range(1,min(3,m//2)+1):
   for b in layers[m-a]:
    if a+b<c:break
    if b>=a:S.add(a+b)
  for i in range(2,m//2+1):
   X,Y=layers[i],layers[m-i]
   if not Y:continue
   for a in X:
    if a*Y[0]<c:break
    for b in Y:
     if a*b<c:break
     S.add(a*b)
  layers[m]=sorted(S,reverse=True)
 return cut,layers

if __name__=='__main__':
 n=27875931498163278926919647840810451882474;t=256
 cut,ls=catalogue(t)
 require(n>=cut[t],'target not in cutoff')
 require(all(n not in ls[i] for i in range(1,t+1)),'target reached')
 print('Full layers',len(ls)-1,'entries',sum(map(len,ls)),'largest layer',max(map(len,ls)))
 print('Excluded',n,'at budget',t,'using defect <= 7/4')
