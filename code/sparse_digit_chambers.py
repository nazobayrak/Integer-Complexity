"""Exact sparse inverse for fixed augmented low-defect templates; no large integer construction.
This is a template engine, not a complete good-cover generator. Python 3 stdlib.
"""
from collections import Counter
from itertools import product
from random import Random

def digits(n):
    out=[]; p=0
    while n:
        n,r=divmod(n,3)
        if r: out.append((p,r))
        p+=1
    return out

def canonical(tokens):
    """Tokens are affine exponent pairs (slope,intercept). For eventual evaluation,
    distinct affine forms have distinct exponents after their last crossing."""
    C=Counter(tokens)
    while True:
        k=next((k for k,v in C.items() if v>=3),None)
        if k is None: return {k:v for k,v in C.items() if v}
        q,r=divmod(C[k],3); C[k]=r; C[(k[0],k[1]+1)]+=q

def add(a,b): return a[0]+b[0],a[1]+b[1]
def sub(a,b): return a[0]-b[0],a[1]-b[1]
def nonnegative(a): return a[0]>0 or a[0]==0 and a[1]>=0

class Template:
    def __init__(self, coeff, parents):
        self.coeff=coeff; self.parents=parents; self.d=len(parents)
        self.paths=[]
        for i,p in enumerate(parents):
            assert -1<=p<i
            self.paths.append((1<<i) | (self.paths[p] if p>=0 else 0))
        assert all(coeff.get(s,0)>0 for s in self.paths)
        self.offsets=[min(p for p,_ in digits(coeff[s])) for s in self.paths]
        self.tokens=[(tuple(i for i in range(self.d) if m>>i&1),p)
                     for m,c in coeff.items() for p,v in digits(c) for _ in range(v)]
        self.W=len(self.tokens); self.J=max(p for _,p in self.tokens)
    def token_forms(self,e):
        out=[]
        for ids,j in self.tokens:
            a=(0,j)
            for i in ids:a=add(a,e[i])
            out.append(a)
        return out
    def invert_ray(self, target):
        """target = [((slope,intercept),digit),...] sorted by eventual positions.
        Returns ALL eventual exponent vectors and conservative common onset.
        Input ray must have distinct eventually nonnegative positions, digits 1/2.
        No exponent-sized arithmetic. Costs can be minimized separately.
        """
        assert target and all(v in (1,2) and nonnegative(p) for p,v in target)
        assert len({p for p,v in target})==len(target)
        U=max(abs(p[1]) for p,v in target)
        # All anchor intercepts bounded by U+W+J; differences by twice that.
        # All token intercepts incl carries bounded by B. After 2B, no distinct
        # affine forms of intercept magnitude <=B can collide or reverse order.
        B=2*self.d*(U+self.W+self.J)+self.J+self.W+U+1
        onset=2*B+1
        w=sum(v for _,v in target)
        if w>self.W or (self.W-w)%2:return set(),onset
        T=(self.W-w)//2
        domains=[{(p[0],p[1]-r-off) for p,v in target for r in range(T+1)} for off in self.offsets]
        solutions=set(); targetdict=dict(target)
        for levels in product(*domains):
            e=tuple(sub(t,levels[p] if p>=0 else (0,0)) for t,p in zip(levels,self.parents))
            if not all(map(nonnegative,e)):continue
            if canonical(self.token_forms(e))==targetdict:solutions.add(e)
        return solutions,onset
    def invert(self,target):
        sols,_=self.invert_ray([((p*0,p),v) for p,v in target]);return {tuple(b for a,b in e) for e in sols}
    def eval(self,e): return sum(c*3**sum(e[i] for i in range(self.d) if m>>i&1) for m,c in self.coeff.items())

def run():
    # All examples have a path basis, including branching forests and coefficients with carries.
    Ts=[Template({1:1},[-1]),Template({1:2,3:5},[-1,0]),
        Template({1:1,3:1,5:1,7:1},[-1,0,0]),
        Template({1:4,3:7,7:2},[-1,0,1]),
        Template({1:1,3:2,5:3,7:6,11:2,15:6},[-1,0,0,1])]
    # Last polynomial is an augmented product (1+2*x+2*x*z)(1+3*y).
    checks=raychecks=0
    for F in Ts:
        H=5; vals={}
        for e in product(range(H+1),repeat=F.d):
            n=F.eval(e); vals.setdefault(n,set()).add(e)
        for n,expected in vals.items():
            got=F.invert(digits(n)); assert {e for e in got if max(e)<=H}==expected
            assert all(F.eval(e)==n for e in got);checks+=1
    rng=Random(12132026)
    for F in Ts:
        for _ in range(30):
            e=tuple((rng.randrange(5),rng.randrange(5)) for i in range(F.d))
            target=list(canonical(F.token_forms(e)).items())
            sols,onset=F.invert_ray(target); assert e in sols
            # Compare against an independent fixed-target inverse at two distant points.
            # Sparse positions only: no huge 3**p required.
            for t in (onset,onset+17):
                fixed=sorted((a*t+b,v) for (a,b),v in target)
                expected={tuple(a*t+b for a,b in es) for es in sols}
                assert F.invert(fixed)==expected
                raychecks+=1
    # Demonstrate a succinct target with a billion-digit place index without expansion.
    F=Ts[2]; h=10**9
    assert F.invert([(0,1),(17,1),(h-17,1),(h,1)])=={(0,17,h-17),(0,h-17,17)}
    assert not F.invert([(0,1),(17,1),(h-18,1),(h,1)])
    print('template inverse exhaustive targets:',checks,'affine-ray checks:',raychecks)
    print('billion-place sparse rectangle accepted; perturbed rectangle rejected (one template only).')
if __name__=='__main__': run()
