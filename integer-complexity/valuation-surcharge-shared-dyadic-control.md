# Marginal effect of the valuation surcharge on the factor-5199 shared-child replay

The [S63 locally subadditive surcharge](https://github.com/nazobayrak/Integer-Complexity/blob/a39475b27f5a20ed8d21541dd23c0a59849bec54/research-tracks/ic-s63/valuation-price-optimal.md) has a rational form. For m=v2(n), W=(9/8)^m if m<=9 and W=3(1-2^-m)^3 otherwise. Hence the number b of ones is impossible whenever n^3 W>3^b. All comparisons below are integer arithmetic. The charge is smaller than one leaf and is compared against the exact 225 and 729 magnitude/residue tables, not only against scalar growth.

Fixed corpus: every proper-product split of each of the 15 shared-child proof nodes in [the pinned factor-5199 packet](https://github.com/nazobayrak/Integer-Complexity/tree/3fe09c04a99287562b71cb221360d115bd19ed74/dyadic-certificates/IC-141-factor5199-Tminus2-closed), before importing any additional certified proof rows. Factor lists are complete and prime certificates are replayed. There are 315 splits, 192 distinct values across parents and operands, and 31 possible leaf allocations before the surcharge (positive split, total budget equal to parent trial). The surcharge improves none of the 192 exact lower-bound states and removes zero of the 31 allocations. This is a zero result for marginal gain beyond these tables and not a disproof of the universal theorem. No ancestry or exponent claim follows from the benchmark.

## Replay

Use old.py, seed.json and the two residue tables prepared under the pinned factor-5199 packet, along with its solved.json. Run:

```py
import old as d,json,itertools,math
from pathlib import Path
p=json.loads(Path('solved.json').read_text())
d.fact.update({int(n):F for n,F in p['factors'].items()})
d.cert.update(p['cert'])
def val(n):
    m=(n&-n).bit_length()-1
    a,b=(9**m,8**m) if m<=9 else (3*((1<<m)-1)**3,1<<(3*m))
    i=0;u=b
    while u<n**3*a:u*=3;i+=1
    return i
s=set();a0=a1=prod=0
for k,b in p['proof']:
    n=int(k);s.add(n);F=d.fact[n]
    assert math.prod(F)==n and all(d.prime(a) for a in set(F))
    ss=sorted(set(F))
    for v in itertools.product(*(range(F.count(a)+1) for a in ss)):
        a=math.prod(x**j for x,j in zip(ss,v))
        if not 1<a<=math.isqrt(n):continue
        x=n//a;s.update((a,x));L=d.res(a);R=d.res(x)
        LL=max(val(a),L);RR=max(val(x),R)
        prod+=1;a0+=max(0,b-L-R+1);a1+=max(0,b-LL-RR+1)
assert (len(s),sum(val(n)>d.res(n) for n in s),prod,a0,a1)==(192,0,315,31,31)
print('192 values; 315 splits; 31 before and after')
```
