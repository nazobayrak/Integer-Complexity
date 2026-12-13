"""Independent verification of the saved trial/Pocklington prime witnesses."""
import json, math, sys
from functools import cache
proofs=json.load(open(sys.argv[1]))
@cache
def prime(p):
    assert p>=2
    row=proofs[str(p)]
    if row.get('trial'):
        assert all(p%d for d in range(2,math.isqrt(p)+1));return True
    F=1;seen=set()
    for q,e,a in row['pocklington']:
        assert q<p and q not in seen and e>=1 and prime(q)
        seen.add(q);F*=q**e
        assert pow(a,p-1,p)==1
        assert math.gcd(pow(a,(p-1)//q,p)-1,p)==1
    assert (p-1)%F==0 and F*F>p
    return True
for p in proofs:assert prime(int(p))
print('verified',len(proofs),'prime proofs')
