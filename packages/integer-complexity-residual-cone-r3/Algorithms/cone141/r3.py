"""R3 exact-prefix smooth index and bounded persistent factor proposal backend.
Discovery only: no R3 caches or factor proposals are trusted by reference replay.
"""
import bisect, hashlib, json, math, mmap, os, subprocess, tempfile, time
from pathlib import Path
from functools import cache
from digit_bounds import digit_thresholds, strengthen
from fastsearch import FastSearch, FastTables
from nativeatoms import NativeAtoms, DefectAtoms
from atoms import eligible, cover
ROOT=Path(__file__).resolve().parent
RECORD=22  # 20-byte unsigned big endian core, 2-byte cost

def sha(path):
    with open(path,'rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()

def build_core():
    start=time.monotonic();src=Path('catalog.dat');dst=Path('core-r3.bin');tmp=dst.with_suffix('.tmp');rows=sorted(tuple(map(int,l.split())) for l in src.open());prev=0
    with tmp.open('wb') as f:
        for n,c in rows:
            if n<=prev or not 0<=c<=282:raise ValueError('bad core catalogue')
            f.write(n.to_bytes(20,'big')+c.to_bytes(2,'big'));prev=n
    tmp.replace(dst);Path('core-r3.json').write_text(json.dumps({'source':sha(src),'cache':sha(dst),'count':len(rows),'record':RECORD}));print('R3 binary cache',len(rows),'rows',time.monotonic()-start,'s',flush=True)

class MappedCore:
    def __init__(self):
        meta=json.loads(Path('core-r3.json').read_text());self.file=open('core-r3.bin','rb');self.mm=mmap.mmap(self.file.fileno(),0,access=mmap.ACCESS_READ);self.count=meta['count']
        if meta['record']!=RECORD or len(self.mm)!=self.count*RECORD or meta['source']!=sha('catalog.dat') or meta['cache']!=sha('core-r3.bin'):raise ValueError('core cache mismatch; rebuild')
        # First key of each sorted block. Only the final search touches mmap.
        self.block_size=64
        self.starts=[self[i] for i in range(0,self.count,self.block_size)]
    def __len__(self):return self.count
    def __getitem__(self,i):return self.mm[i*RECORD:i*RECORD+20]
    @cache
    def get(self,n,default):
        if n<0 or n.bit_length()>160:return default
        key=n.to_bytes(20,'big')
        block=bisect.bisect_right(self.starts,key)-1
        if block<0:return default
        lo=block*self.block_size
        i=bisect.bisect_left(self,key,lo,min(lo+self.block_size,self.count))
        return int.from_bytes(self.mm[i*RECORD+20:(i+1)*RECORD],'big') if i<len(self) and self[i]==key else default

class R3Tables(FastTables):
    def __init__(self):
        super().__init__(catalog=False);self.core=MappedCore();self.cat=True
    def sums(self,n,h,low):
        w=self.width(n,h-1)
        if w>=len(self.C):return None
        out=[]
        for a in range(1,w+1):
            b=n-a;c=self.C[a];budget=h-1-c
            if budget<0 or self.M[budget]<b:continue
            l=c+low(b)
            if l<h:out.append((a,b,l))
        return out

class DigitTables(R3Tables):
    """Add the cutoff-90 digit test to unrestricted lower bounds."""
    def __init__(self):
        super().__init__()
        self.thresholds = digit_thresholds()

    def refine(self, n, bound):
        return strengthen(n, bound, self.p3, self.thresholds)


class SmoothAtoms(DefectAtoms):
    def __init__(self,atoms=None,path='atoms.dat',defect=True,primes=None):
        self.a=atoms if atoms is not None else [tuple(map(int,l.split())) for l in open(path)];self.defect=defect
        primes=primes if primes is not None else (4 if defect else 8)
        self.p=subprocess.Popen([str(ROOT/'atomscan-smooth'),str(path),'128' if defect else '256',str(primes),'defect' if defect else 'raw'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1,stderr=subprocess.DEVNULL)
        if self.p.stdout.readline().strip()!=f'READY {len(self.a)}':raise RuntimeError('smooth index init failed')
    @cache
    def raw(self,n,t):
        if self.defect:raise NotImplementedError('eligible-only scanner')
        return NativeAtoms.raw(self,n,t)
    @cache
    def hits(self,n,t,heavy=False):
        if self.defect:return DefectAtoms.hits(self,n,t,heavy)
        return NativeAtoms.hits(self,n,t,heavy)

class PrefixAtoms:
    def __init__(self,root):
        self.root=root;self.a=[];self.vals=[];self.native=None;self.tmp=None
        with open('atoms.dat') as f:
            for l in f:
                n,c=map(int,l.split())
                if n>root//2:break
                self.a.append((n,c));self.vals.append(n)
    @cache
    def hits(self,n,t,heavy=False):
        if not cover(n,t) and not heavy:raise ValueError('outside atom coverage')
        if n>self.root:raise ValueError('prefix root exceeded')
        end=bisect.bisect_right(self.vals,n//2)
        if end<=2048:return tuple((f,c) for f,c in self.a[:end] if c<=t-2 and n%f==0 and eligible(n,t,f,c))
        if self.native is None:
            self.tmp=tempfile.TemporaryDirectory(prefix='ic-r3-');path=Path(self.tmp.name)/'atoms.dat';path.write_text(''.join(f'{f} {c}\n' for f,c in self.a))
            # Raw cache is reusable across budgets. Defect mode is useful for high-volume replay.
            self.native=SmoothAtoms(self.a,path,defect=os.getenv('IC_R3_INDEX','raw')=='defect')
        if self.native.defect:return self.native.hits(n,t,heavy)
        return tuple((f,c) for f,c in self.native.raw(n,282) if c<=t-2 and eligible(n,t,f,c))
    def close(self):
        if self.native:self.native.close()
        if self.tmp:self.tmp.cleanup()

class LazyPrefix:
    def __init__(self,root):self.root=root;self.inner=None
    def hits(self,*args):
        if self.inner is None:self.inner=PrefixAtoms(self.root)
        return self.inner.hits(*args)
    def close(self):
        if self.inner:self.inner.close()

class FactorService:
    def __init__(self):
        self.p=subprocess.Popen([str(ROOT/'factor-r3')],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1)
        if self.p.stdout.readline().strip()!='READY':raise RuntimeError('factor service init')
    def ask(self,n,work):
        self.p.stdin.write(f'{n} {work}\n');self.p.stdin.flush();s=self.p.stdout.readline().split()
        if s==['UNKNOWN']:return None
        if not s:raise RuntimeError('factor service terminated')
        k,*fs=map(int,s)
        if k!=len(fs) or any(p<2 for p in fs) or math.prod(fs)!=n:raise ValueError('factor service proposal')
        return fs
    def close(self):
        self.p.stdin.close()
        if self.p.wait()!=0:raise RuntimeError('factor service exit')

class R3Search(FastSearch):
    def __init__(self,*a,**kw):
        super().__init__(*a,**kw);self.service=None;self.sorted_pool=[];self.pool_size=-1;self.root=0
    def prove(self,n,h):
        if n>self.root:
            if self.atom:self.atom.close()
            self.root=n;self.atom=LazyPrefix(n)
        return super().prove(n,h)
    def factor(self,n,long=False):
        if n in self.fs:self.stats['factor_cache']+=1;return self.fs[n]
        if n>1 and n&(n-1)==0:
            self.fs[n]=[2]*(n.bit_length()-1);self.prime_pool.add(2);self.stats['dyadic_factor']+=1;return self.fs[n]
        if n in self.failed_factor and not long:return None
        r=n;fs=[]
        if self.pool_size!=len(self.prime_pool):self.sorted_pool=sorted(self.prime_pool);self.pool_size=len(self.prime_pool)
        for p in self.sorted_pool:
            if p>r:break
            while r%p==0:fs.append(p);r//=p
            if r==1:break
        if r!=1:
            if r in self.failed_cofactor and not long:return None
            if time.monotonic()>=self.deadline:return None
            if self.service is None:self.service=FactorService()
            self.stats['native_factor_calls']+=1;tail=self.service.ask(r,10000 if long else 3000)
            if tail is None:
                if time.monotonic()>=self.deadline:return None
                self.stats['factor_calls']+=1
                try:
                    raw=subprocess.check_output(['factor',str(r)],text=True,timeout=max(3,self.ft) if long else self.ft).split();tail=list(map(int,raw[1:]))
                    if raw[0]!=f'{r}:' or not tail or min(tail)<2 or math.prod(tail)!=r:raise ValueError('bad factor proposal')
                except (subprocess.TimeoutExpired,subprocess.CalledProcessError,ValueError):
                    self.stats['factor_unknown']+=1;self.failed_factor.add(n);self.failed_cofactor.add(r);return None
            fs+=tail;self.prime_pool.update(tail)
        self.fs[n]=fs;return fs
    def close(self):
        if self.atom:self.atom.close();self.atom=None
        if self.service:self.service.close();self.service=None

if __name__=='__main__':build_core()

class R3Cover(R3Search):
    def factor_goal(self,n,h):
        if cover(n,h-1) and n not in self.fs and n&(n-1):
            self.stats['factor_skipped']+=1;return None
        return super().factor_goal(n,h)

from pivotsearch import PivotSearch
class R3Pivot(PivotSearch,R3Search):
    def prove(self,n,h):
        if n>self.root:
            if self.atom:self.atom.close()
            self.root=n;self.atom=LazyPrefix(n)
        return PivotSearch.prove(self,n,h)
