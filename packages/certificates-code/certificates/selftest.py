"""Regression tests for the two exclusion methods."""
from pathlib import Path
from subprocess import run, PIPE
from tempfile import TemporaryDirectory
from verify import lucas, check
from tables import write_tables, maximum
from mixed import catalogue

def test_small():
    limit=24
    costs=[1000]*(maximum(limit)+1)
    costs[1]=1
    for n in range(2,len(costs)):
        costs[n]=min(costs[i]+costs[n-i] for i in range(1,n//2+1))
        for i in range(2,int(n**.5)+1):
            if n%i==0:
                costs[n]=min(costs[n],costs[i]+costs[n//i])
    for p,r in [(9,4),(14,5),(3,1)]:
        cuts,prices,atoms=catalogue(limit,p,r)
        for n in range(2,len(costs)):
            m=costs[n]
            if m>limit or n<cuts[m]:
                continue
            j=n
            c=m
            while prices.get(j,limit+1)>c and j%3==0:
                j//=3
                c-=3
            check(prices.get(j,limit+1)==c,('catalogue miss',n,m))
    print('Small catalogues agree with full dynamic programming through 24 leaves.')

def test_bad():
    here=Path(__file__).resolve().parent
    with TemporaryDirectory() as d:
        d=Path(d)
        write_tables(d,80)
        run(['g++','-O3','-std=c++17',here/'replay.cpp','-o',d/'check'],check=True)
        (d/'large.dat').write_text('')
        clean=''.join(f'{1<<k} {2*k}'+(' 2'*k)+'\n' for k in range(38,41))
        tests=[(clean,True),(clean.replace(' 2 2',' 4',1),False),
               (clean.replace(' 76 ',' 77 '),False),(clean.splitlines()[0]+'\n',False)]
        for data,expected in tests:
            (d/'proof').write_text(data)
            result=run([d/'check','40','0','proof'],cwd=d,stdout=PIPE,stderr=PIPE)
            check((result.returncode==0)==expected,(result.stdout,result.stderr))
        bad=d/'bad'
        bad.write_text('4294967297 2'+' 2'*32+'\n')
        try: lucas(bad,d/'large.dat')
        except ValueError: pass
        else: raise ValueError('accepted a composite')
    print('Valid replay passed. Composite, inflated bound, omission and false Lucas row rejected.')

if __name__=='__main__':
    test_small()
    test_bad()
