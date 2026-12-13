"""Batched screening of candidate divisors. Python integers or optional gmpy2."""
try:
    from gmpy2 import mpz as Big
except ImportError:
    Big = int


def product(xs):
    """Balanced product."""
    while len(xs)>1:
        ys=[xs[i]*xs[i+1] for i in range(0,len(xs)-1,2)]
        if len(xs)%2: ys.append(xs[-1])
        xs=ys
    return xs[0] if xs else Big(1)


def screen(numbers, candidates):
    """Keep all f dividing any n in numbers. False positives are allowed."""
    total=product([Big(n) for n in numbers])
    print(f'Batch of {len(numbers):,} numbers, {total.bit_length():,} bits.',flush=True)
    size=8192
    valid=[]
    for left in range(0,len(candidates),size):
        block=candidates[left:left+size]
        layers=[[Big(f) for f,c in block]]
        while len(layers[-1])>1:
            xs=layers[-1]
            ys=[xs[i]*xs[i+1] for i in range(0,len(xs)-1,2)]
            if len(xs)%2: ys.append(xs[-1])
            layers.append(ys)
        rem=[total%layers[-1][0]]
        for xs in reversed(layers[:-1]):
            rem=[rem[i//2]%x for i,x in enumerate(xs)]
        valid.extend(pair for pair,z in zip(block,rem) if z==0)
    return valid
