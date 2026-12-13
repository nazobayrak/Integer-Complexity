"""Independent exact small-n check of the complete divisor graph branch."""
import tempfile
from pathlib import Path
from collections import Counter
from dag8 import DAG8
from extension5 import small_dp
from heavy7 import divisors
C=small_dp(1200);count=Counter()
def fac(n):
    a=[];p=2
    while p*p<=n:
        while n%p==0:a.append(p);n//=p
        p+=1
    if n>1:a.append(n)
    return tuple(a)
with tempfile.TemporaryDirectory() as d:
    x=DAG8(35,Path(d),small=32)
    for n in range(33,1201,7):
        fs=fac(n)
        if len(fs)<2:continue
        x.pool.add(n,fs)
        exact=min(C[f]+C[n//f] for f in divisors(fs)[1:-1])
        for t in (exact-1,exact,exact+1):
            got=x.factored_product(n,t,fs);count['queries']+=1
            if got is None:count['unknown']+=1
            else:
                assert got==(t>=exact),(n,t,got,exact)
                count['decided']+=1
    print('full graph',dict(count))
