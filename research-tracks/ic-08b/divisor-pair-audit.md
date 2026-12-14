# IC-08B: isolated divisor pair audit

Read main residual-cone-r3-research-and-benchmark-update.md (blob 7aae4e3f87976f0f01cc5ddb06385981ef779951). Algorithms/cone141/replay_opt.py returned 404; source search returned no results. Production integration and speedup unverified.

## Theorem
Given a certified complete factorization n=product p_i^e_i and a deterministic symmetric predicate B(d,q), checking all proper ordered factor pairs is equivalent to checking exponent vectors a with 0<=a<=e, a nonzero, a<=lex e-a. Unique factorization gives a bijection; complement is an involution and B is constant on each orbit. Fixed points occur exactly for square n. Thus the number of checks is (tau(n)-2+indicator(square))/2. This is not an improvement over a baseline already using unordered pairs. Normalize numerical orientation if required. Do not cache proof acceptance by value alone when bound or rule differs.

## Executed finite audit
For n=2..10000, compare generated pairs against trial division and check all-pass and each single-pair rejection. 46883 cases: 9999 accepts, 36884 rejects, zero mismatches. No production certificate replay or timing claim.

```python
from itertools import product
from math import prod,isqrt

def pairs(fs):
    es=tuple(e for p,e in fs)
    for a in product(*(range(e+1) for e in es)):
        b=tuple(e-x for e,x in zip(es,a))
        if not any(a) or a>b: continue
        d=prod(p**x for (p,e),x in zip(fs,a))
        q=prod(p**x for (p,e),x in zip(fs,b))
        yield tuple(sorted((d,q)))

def factor(n):
    fs=[]; p=2
    while p*p<=n:
        e=0
        while n%p==0: n//=p; e+=1
        if e: fs.append((p,e))
        p+=1
    if n>1: fs.append((n,1))
    return fs

cases=accept=reject=0
for n in range(2,10001):
    ref=[(d,n//d) for d in range(2,isqrt(n)+1) if n%d==0]
    opt=list(pairs(factor(n)))
    assert sorted(opt)==ref
    for bad in [None,*ref]:
        a=all(x!=bad for x in ref); b=all(x!=bad for x in opt)
        assert a==b
        cases+=1; accept+=a; reject+=not a
print(cases,accept,reject)
```

Next: locate actual replay source and determine whether pair symmetry is already exploited before benchmarking a replacement on fixed residual and k100 certificates.
