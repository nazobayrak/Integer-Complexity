from pathlib import Path
from bisect import bisect_left
from functools import cache
import subprocess
MODS=(2,3,4,5,7,8,9,12,16,27,32)
class Residues:
    def __init__(self,K,work,reference=False,mods=MODS):
        self.K=K;self.mods=tuple(mods);self.tables={m:[[[] for _ in range(m)] for _ in range(3)] for m in mods}
        src=Path(__file__).with_name('residues_ref4.cpp' if reference else 'residues4.cpp');exe=work/'residues'
        subprocess.run(['g++','-O3','-std=c++17',src,'-o',exe],check=True)
        raw=subprocess.check_output([exe,str(K),*map(str,mods)],text=True)
        for line in raw.splitlines():
            m,l,r,*vs=map(int,line.split())
            for t,v in enumerate(vs):
                arr=self.tables[m][t][r];assert len(arr)==l;arr.append(v)
        assert all(len(a)==K+1 for tb in self.tables.values() for row in tb for a in row)
    @cache
    def lower(self,n,t=0):
        # If absent at all budgets, K+1 is still a valid lower bound.
        return max(bisect_left(self.tables[m][t][n%m],n) for m in self.mods)
