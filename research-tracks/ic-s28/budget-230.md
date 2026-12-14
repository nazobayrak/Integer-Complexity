# S28 — budget-230 descendant
Base: 0259ad20822ad546ea8837f61fb9d1363f8acb31, dyadic-certificates/IC-141-R3/README.md.
N=1904593247010368766597225490894500461. GNU factor returned 13 * 11718984802682107 * 12501694926118562771. The following standalone Python verifier uses exact integer arithmetic and recursive Lucas certificates (each predecessor completely factored). No probabilistic primality assumption is required.
```python
from math import gcd,prod
D={13:(2,{2:2,3:1}),3:(2,{2:1}),11718984802682107:(2,{2:1,3:2,19:1,1307:1,26217320149:1}),19:(2,{2:1,3:2}),1307:(2,{2:1,653:1}),653:(2,{2:2,163:1}),163:(2,{2:1,3:4}),26217320149:(6,{2:2,3:2,79:1,929:1,9923:1}),79:(3,{2:1,3:1,13:1}),929:(3,{2:5,29:1}),29:(2,{2:2,7:1}),7:(3,{2:1,3:1}),9923:(2,{2:1,11:2,41:1}),11:(2,{2:1,5:1}),5:(2,{2:2}),41:(6,{2:3,5:1}),12501694926118562771:(6,{2:1,5:1,6703:1,186508950113659:1}),6703:(5,{2:1,3:1,1117:1}),1117:(2,{2:2,3:2,31:1}),31:(3,{2:1,3:1,5:1}),186508950113659:(3,{2:1,3:1,31657:1,981925799:1}),31657:(5,{2:3,3:1,1319:1}),1319:(13,{2:1,659:1}),659:(2,{2:1,7:1,47:1}),47:(5,{2:1,23:1}),23:(5,{2:1,11:1}),981925799:(7,{2:1,7:2,23:1,435637:1}),435637:(2,{2:2,3:2,12101:1}),12101:(3,{2:2,5:2,11:2})}
def prime(p):
    if p==2:return
    a,f=D[p]
    assert prod(q**e for q,e in f.items())==p-1
    for q in f:
        assert 2<=q<p
        prime(q)
        assert gcd(pow(a,(p-1)//q,p)-1,p)==1
    assert pow(a,p-1,p)==1
N=1904593247010368766597225490894500461
F=[13,11718984802682107,12501694926118562771]
assert prod(F)==N
for p in F:prime(p)
def E(k):
    return 1 if k==1 else 3**(k//3) if k%3==0 else 4*3**((k-4)//3) if k%3==1 else 2*3**((k-2)//3)
def L(n):return next(k for k in range(1,231) if E(k)>=n)
assert [(L(p),L(N//p)) for p in F]==[(8,222),(102,128),(121,109)]
assert [i for i in range(1,116) if E(i)+E(230-i)>=N]==[1]
for p,k in zip(F[1:],[102,121]):
    assert max(E(i)+E(k-i) for i in range(1,k//2+1))<p
```
Lucas criterion: the witness has order p-1 modulo every prime divisor of p, forcing that divisor to be at least p. The magnitude formula is the standard integer-complexity maximum. Padding by multiplication by 1 permits screening at exact budgets. For the two large primes, no nontrivial product root exists and every additive root is below the target at its magnitude budget. Thus their complexities are at least 103 and 122 respectively, excluding two of N's three product roots. The remaining roots are 13*(146507172846951443584401960838038497) with complement budget 222 (C(13)=8 via 3*4+1), and 1+(N-1) with child budget 229. No claim of closure for N, P, R-3 or exponent 141. Witness generation and magnitude computations executed locally; the consolidated verifier is supplied for independent replay, not claimed separately executed. No other paths changed by this write.