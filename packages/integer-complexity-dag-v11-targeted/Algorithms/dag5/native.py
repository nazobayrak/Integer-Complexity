import ctypes as ct,subprocess
from pathlib import Path
from fractions import Fraction
class NativeTree:
    def __init__(self,atoms,work):
        self.atoms=sorted(atoms,key=lambda fc:Fraction(3**fc[1],fc[0]**3));self.keys=[(f**6,2*c) for f,c in self.atoms];self.p3=[3**i for i in range(2*max(c for f,c in atoms)+1)]
        path=work/'index.so';subprocess.run(['g++','-O3','-std=c++17','-shared','-fPIC',Path(__file__).with_name('index4.cpp'),'-o',path,'-lgmpxx','-lgmp'],check=True);self.lib=lib=ct.CDLL(str(path));P=ct.c_void_p;Z=ct.c_size_t
        lib.create.argtypes=[Z];lib.create.restype=P;lib.append.argtypes=[P,ct.c_char_p];lib.append.restype=ct.c_int;lib.build.argtypes=[P];lib.build.restype=ct.c_int;lib.query.argtypes=[P,ct.c_char_p,Z,ct.POINTER(Z),ct.POINTER(ct.c_uint64)];lib.query.restype=ct.c_long;lib.destroy.argtypes=[P];lib.destroy.restype=None
        self.ptr=lib.create(24)
        if not self.ptr:raise MemoryError()
        for f,c in self.atoms:
            if not lib.append(self.ptr,str(f).encode()):raise ValueError('GMP atom')
        if not lib.build(self.ptr):raise ValueError('GMP build')
        self.out=(Z*len(atoms))()
    def __del__(self):
        if getattr(self,'ptr',None):self.lib.destroy(self.ptr);self.ptr=None
    def hits(self,n,stats,t):
        lo,hi=0,len(self.atoms);cube=n**3
        while lo<hi:
            mid=(lo+hi)//2;s,e=self.keys[mid];e-=t
            good=cube*self.p3[e]<=s if e>=0 else cube<=s*(self.p3[-e] if -e<len(self.p3) else 3**(-e))
            if good:lo=mid+1
            else:hi=mid
        counters=(ct.c_uint64*3)();num=self.lib.query(self.ptr,str(n).encode(),lo,self.out,counters)
        if not 0<=num<=lo:raise ValueError('GMP query')
        for key,v in zip(('defect_block_prunes','gcd_tests','atom_mods'),counters):stats[key]+=v
        return tuple(self.atoms[self.out[i]] for i in range(num))
