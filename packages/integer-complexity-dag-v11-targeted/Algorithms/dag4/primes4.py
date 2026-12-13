import functools,math
def check(ok,message):
    if not ok:
        raise ValueError(message)


def lucas(source,dest):
    # All primes below 2^32 appearing here are verified by trial division.
    sieve=bytearray([1])*65536
    trial=[]
    for p in range(2,65536):
        if sieve[p]:
            trial.append(p)
            for i in range(p*p,65536,p):
                sieve[i]=0
    known=set()
    @functools.cache
    def prime(n):
        if n<2: return False
        if n>=2**32: return n in known
        for p in trial:
            if p*p>n: break
            if n%p==0: return False
        return True
    with open(source) as inp, open(dest,'w') as out:
        for line in inp:
            p,a,*fs=map(int,line.split())
            check(2**32<=p and 1<a<p and p not in known, 'bad Lucas row')
            check(math.prod(fs)==p-1 and all(prime(q) for q in set(fs)), 'bad p-1')
            check(pow(a,p-1,p)==1 and all(pow(a,(p-1)//q,p)!=1 for q in set(fs)),
                  'wrong order')
            known.add(p)
            if p<2**128: print(p,file=out)
    print(f'{len(known):,} Lucas proofs verified.',flush=True)
    return prime


