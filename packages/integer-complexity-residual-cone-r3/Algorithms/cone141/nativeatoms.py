"""Exact native incidence scanner. Python performs eligibility independently."""
import subprocess,os
from pathlib import Path
from functools import cache
from atoms import cover, eligible
class NativeAtoms:
    def __init__(self, atoms=None):
        self.a=atoms if atoms is not None else [tuple(map(int,l.split())) for l in open('atoms.dat')]
        backend=os.environ.get('IC_ATOM_BACKEND','strata');assert backend in ('strata','block');exe='atomscan-strata' if backend=='strata' else 'atomscan'
        self.p=subprocess.Popen([str(Path(__file__).resolve().with_name(exe)),'atoms.dat','256' if backend=='strata' else '128'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1)
        if self.p.stdout.readline().strip()!=f'READY {len(self.a)}':raise RuntimeError('native scanner initialization failed')
    @cache
    def raw(self,n,t):
        self.p.stdin.write(f'{n} {t}\n');self.p.stdin.flush();line=self.p.stdout.readline().split()
        if not line:raise RuntimeError('scanner terminated')
        count,*ids=map(int,line)
        if count!=len(ids) or ids!=sorted(set(ids)) or any(i<0 or i>=len(self.a) for i in ids):raise RuntimeError('invalid native response')
        out=tuple(self.a[i] for i in ids)
        if any(f>n//2 or n%f or c>t for f,c in out):raise RuntimeError('invalid native incidence')
        return out
    @cache
    def hits(self,n,t,heavy=False):
        if not cover(n,t) and not heavy:raise ValueError('outside atom coverage')
        return tuple((f,c) for f,c in self.raw(n,t-2) if eligible(n,t,f,c))
    def close(self):
        self.p.stdin.close()
        if self.p.wait()!=0:raise RuntimeError('native scanner exit error')

class DefectAtoms(NativeAtoms):
    """Eligible-only native scanner. It intentionally does not implement raw incidence."""
    def __init__(self,atoms=None):
        self.a=atoms if atoms is not None else [tuple(map(int,l.split())) for l in open('atoms.dat')]
        self.p=subprocess.Popen([str(Path(__file__).resolve().with_name('atomscan-defect')),'atoms.dat','128'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1)
        if self.p.stdout.readline().strip()!=f'READY {len(self.a)}':raise RuntimeError('defect scanner initialization failed')
    def raw(self,n,t):raise NotImplementedError('eligible-only index')
    @cache
    def hits(self,n,t,heavy=False):
        if not cover(n,t) and not heavy:raise ValueError('outside atom coverage')
        self.p.stdin.write(f'{n} {t}\n');self.p.stdin.flush();line=self.p.stdout.readline().split()
        if not line:raise RuntimeError('defect scanner terminated')
        count,*ids=map(int,line)
        if count!=len(ids) or ids!=sorted(set(ids)) or any(i<0 or i>=len(self.a) for i in ids):raise RuntimeError('invalid defect response')
        out=tuple(self.a[i] for i in ids)
        if any(f>n//2 or n%f or c>t-2 or not eligible(n,t,f,c) for f,c in out):raise RuntimeError('invalid defect incidence')
        return out
