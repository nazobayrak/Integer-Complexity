import ctypes as ct,subprocess
from pathlib import Path
from bisect import bisect_right
from math import isqrt
class FastTree:
    def __init__(self,atoms,work):
        S=max(c for f,c in atoms);self.S=S;self.p3=[3**i for i in range(2*S+1)]
        # 3^c/f^3 increasing iff J=f^3*3^(S-c) decreasing.
        rows=sorted((-(f**3*self.p3[S-c]),i) for i,(f,c) in enumerate(atoms))
        self.keys=[key for key,i in rows];self.atoms=[atoms[i] for key,i in rows];del rows
        path=work/'index.so';subprocess.run(['g++','-O3','-std=c++17','-shared','-fPIC',Path(__file__).resolve().parents[1]/'dag5'/'index4.cpp','-o',path,'-lgmpxx','-lgmp'],check=True);self.lib=lib=ct.CDLL(str(path));P=ct.c_void_p;Z=ct.c_size_t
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
        # J^2 >= n^3*3^(2S-t). If the exponent is negative use
        # ceil division first; then take the exact ceiling square root.
        e=2*self.S-t;z=n**3
        if e>=0:z*=self.p3[e] if e<len(self.p3) else 3**e
        else:
            v=3**(-e);z=(z+v-1)//v
        q=isqrt(z);q+=q*q<z;lo=bisect_right(self.keys,-q)
        counters=(ct.c_uint64*3)();num=self.lib.query(self.ptr,str(n).encode(),lo,self.out,counters)
        if not 0<=num<=lo:raise ValueError('GMP query')
        for key,v in zip(('defect_block_prunes','gcd_tests','atom_mods'),counters):stats[key]+=v
        return tuple(self.atoms[self.out[i]] for i in range(num))
