from pathlib import Path
import sys, subprocess, time, json, math
sys.path[:0]=[str(Path(__file__).resolve().parents[1]),str(Path(__file__).resolve().parents[1]/'dag5')]
from tables import catalogue,maximum,root3
from mixed import catalogue as atom_catalogue
from primes4 import lucas
K=282
ROOT=Path(__file__).resolve().parents[1]
Q=((1<<141)-1)//7
FACTORS={Q-1:[2,2,2,3,3,47,139,178481,2796203,168749965921,10052678938039],Q-2:[17,1100591,39529547999,538436660154627448799047]}
def factor(n):
    x=subprocess.check_output(['factor',str(n)],text=True,timeout=8).split(); assert x[0]==f'{n}:';f=list(map(int,x[1:])); assert math.prod(f)==n;return f

def witnesses(ps):
    known={}
    def visit(p):
        if p<2**32 or p in known:return
        fs=factor(p-1)
        for q in set(fs):visit(q)
        a=next(a for a in range(2,10000) if pow(a,p-1,p)==1 and all(pow(a,(p-1)//q,p)!=1 for q in set(fs)))
        known[p]=[p,a,*fs]
    for p in ps:visit(p)
    return [known[p] for p in sorted(known)]
if __name__=='__main__':
    t=time.monotonic();w=witnesses(set(sum(FACTORS.values(),[])));Path('residual.lucas').write_text(''.join(' '.join(map(str,row))+'\n' for row in w));prime=lucas('residual.lucas','prime.tmp');assert all(math.prod(fs)==n and all(prime(p) for p in fs) for n,fs in FACTORS.items());Path('factors.json').write_text(json.dumps(FACTORS,indent=2));print('factorization certified',len(w),'witnesses',time.monotonic()-t,flush=True)
    subprocess.run(['g++','-O3','-std=c++17',str(ROOT/'dag5/small4.cpp'),'-o','small'],check=True);subprocess.run(['./small'],stdout=open('small.bin','wb'),check=True);print('small done',time.monotonic()-t,flush=True)
    # Keep the archived standalone package usable outside a full checkout.
    shared = ROOT.parents[2] / 'dyadic-certificates/IC-residue-delta-and-multiplication-fibers/envelopes.cpp'
    source = shared if shared.is_file() else ROOT / 'dag5/residues4.cpp'
    libraries = ['-lgmpxx', '-lgmp'] if source == shared else []
    mode = ['roots'] if source == shared else []
    subprocess.run(['g++', '-O3', '-std=c++17', str(source), *libraries, '-o', 'residues'], check=True)
    with open('residues.tmp', 'w') as output:
        subprocess.run(['./residues', *mode, str(K), '5', '7', '11', '13', '17', '19', '31', '64', '81'],
                       stdout=output, check=True)
    Path('residues.tmp').replace('residues.dat')
    print('residues done', time.monotonic()-t, flush=True)
    cat=catalogue(K);Path('catalog.dat').write_text(''.join(f'{n} {c}\n' for n,c in cat.items()));print('catalogue done',len(cat),time.monotonic()-t,flush=True)

    _,_,a=atom_catalogue(K,3,1);Path('atoms.dat').write_text(''.join(f'{n} {c}\n' for n,c in a));print('atom catalogue done',len(a),time.monotonic()-t,flush=True)
