import tempfile
from pathlib import Path
from heavy7 import HeavyDAG as InverseDAG
from extension5 import small_dp
from math import isqrt
from collections import Counter
N=1200;C=small_dp(N);count=Counter()
with tempfile.TemporaryDirectory() as d:
    s=InverseDAG(35,Path(d),small=32)
    for n in range(2,N+1):
        add=min(C[a]+C[n-a] for a in range(1,n//2+1));mul=min([10**9]+[C[a]+C[n//a] for a in range(2,isqrt(n)+1) if n%a==0]);true=[C[n],add,mul]
        for kind in range(3):
            for t in range(max(1,C[n]-1),min(35,C[n]+3)+1):
                ans=s.check(n,t,kind);count['tests']+=1
                if ans is None:count['unknown']+=1
                else:
                    assert ans==(true[kind]<=t),(n,t,kind,ans,true);count['decided']+=1
print(dict(count))
