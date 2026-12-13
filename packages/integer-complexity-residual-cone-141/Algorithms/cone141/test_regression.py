"""Regression of exact small bases and optimized incidence against linear scan."""
import random,json,math,time
from cone import Tables,Q
from atoms import Atoms,cover,eligible
from search import Search
from pathlib import Path
from functools import cache

def need(x,msg):
    if not x:raise ValueError(msg)
T=Tables();S=Search(T,[],seconds=5,max_states=100);need(S.prove(1,1),'C(1)=1');need(not S.prove(1,2),'invalid C(1) bound');need(not S.prove(2,3),'invalid C(2) bound');need(not S.prove(2048,23),'invalid exact-small bound');need(not S.rows,'exact small bases must not create proof rows')
c=[0,1]+[0]*511
for n in range(2,len(c)):
    c[n]=min([c[a]+c[n-a] for a in range(1,n//2+1)]+[c[a]+c[n//a] for a in range(2,math.isqrt(n)+1) if n%a==0]);need(T.C[n]==c[n],('small table mismatch',n))
A=Atoms();r=random.Random(141);rows=json.load(open('slice.json'))['rows'];targets=[(n,h-1,m=='heavy') for n,h,m,fs in rows if m in ('atom','heavy')];r.shuffle(targets);targets=targets[:24]+[(n,h-1,True) for n,h,m,fs in rows if m=='heavy'];
for n,t,heavy in targets:
    got=A.hits(n,t,heavy);want=tuple((f,c) for f,c in A.a if f<=n//2 and c<=t-2 and n%f==0 and n**3*3**(2*c)<=f**6*3**t);need(got==want,('atom incidence mismatch',n,t))
print('PASS exact small base tests, 511 brute-force small DP comparisons,',len(targets),'full linear incidence comparisons',flush=True)
