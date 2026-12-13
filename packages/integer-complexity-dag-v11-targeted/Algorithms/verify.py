"""Replay a lower-bound archive. Only Python 3 and a GNU C++17 compiler needed."""
import argparse
import functools
import math
from pathlib import Path
import subprocess
import tempfile
from time import monotonic
from tables import write_tables

ROOT=Path(__file__).resolve().parent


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
            check(2**32<=p<2**150 and 1<a<p and p not in known, 'bad Lucas row')
            check(math.prod(fs)==p-1 and all(prime(q) for q in set(fs)), 'bad p-1')
            check(pow(a,p-1,p)==1 and all(pow(a,(p-1)//q,p)!=1 for q in set(fs)),
                  'wrong order')
            known.add(p)
            if p<2**128: print(p,file=out)
    print(f'{len(known):,} Lucas proofs verified.',flush=True)
    return prime


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('k',type=int)
    parser.add_argument('claims',type=Path)
    parser.add_argument('lucas_rows',type=Path)
    parser.add_argument('--assume-through',type=int,default=0)
    parser.add_argument('--roots',type=Path)
    args=parser.parse_args()
    check(21<=args.k<=150 and 0<=args.assume_through<min(128,args.k),'out of range')
    start=monotonic()
    with tempfile.TemporaryDirectory() as tmp:
        d=Path(tmp)
        subprocess.run(['g++','-std=c++17','-O3',ROOT/'replay.cpp','-o',d/'replay'],check=True)
        write_tables(d,2*args.k)
        prime=lucas(args.lucas_rows,d/'large.dat')
        if args.k>129:
            from large import bridge
            bridge(args.k,args.roots,d/'pairs.dat',prime)
        if args.k==129:
            from outer import check_frontier
            check_frontier(args.roots,d/'pairs.dat',prime)
        subprocess.run([d/'replay',str(args.k),str(args.assume_through),args.claims.resolve()],
                       cwd=d,check=True)
    print(f'Total wall time including compilation {monotonic()-start:.2f} seconds.')


if __name__=='__main__':
    main()
