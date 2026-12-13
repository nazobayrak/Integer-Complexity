"""Multi-scale proportional quotient DP and exterior absorption; standard library.
Uses tree, oracle, and exhaustive small-table helpers from phase_rounding_audit.py.
All candidates are actual positive formulas, with zero as a virtual empty term.
"""
from math import isqrt
from random import Random
from phase_rounding_audit import T, ONE, ZERO, add, mul, oracle, table, draw, geom, normalized, raw, prior, check_formula

def divisors(q):
    # For smooth q the divisor list is polynomial in the exponents, not in q.
    t=q;out=[1]
    for p in (2,3):
        e=0
        while t%p==0:e+=1;t//=p
        out=[a*p**j for a in out for j in range(e+1)]
    if t==1:return sorted(out)
    # General control values: trial division (not a polynomial bit-time claim).
    a=[i for i in range(1,isqrt(q)+1) if q%i==0]
    return sorted(set(a+[q//i for i in a]))

def band(n,d,R):
    lo,r=divmod(n,d)
    return range(max(0,lo-R),lo+bool(r)+R+1)

def put(out,t):
    if t.n not in out or t.l<out[t.n].l:out[t.n]=t

def best(t,x):return t if t.l<=x.l else x

def repair(p,t):
    assert p.n<=t
    return add(p,oracle(t-p.n))

def quotient(T,q,R=0,absorb=True,split=True):
    ds=divisors(q);pairs={d:[(e,d//e) for e in ds if d%e==0 and (split or e==1 or e==d)] for d in ds}
    def rec(t):
        A,AB=rec(t.a) if t.a else ({},{})
        B,BB=rec(t.b) if t.b else ({},{})
        D={};banks={}
        for d in ds:
            opts={};bank={}
            if t.op=='+':
                for a in A[d].values():
                    for b in B[d].values():put(opts,add(a,b))
                if absorb:
                    for z in list(AB[d].values())+list(BB[d].values()):put(bank,z)
            elif t.op=='*':
                for e,f in pairs[d]:
                    for a in A[e].values():
                        for b in B[f].values():put(bank,mul(a,b))
                opts.update(bank)
            if absorb:
                for z in bank.values():put(opts,z)
            ans={}
            for x in band(t.n,d,R):
                z=oracle(x)
                if x==t.n:z=best(z,t)
                for v in opts.values():
                    if v.n<=x:z=best(z,repair(v,x))
                # Optional append from lower states in the same band; acyclic.
                for v in ans.values():z=best(z,repair(v,x))
                assert z.n==x
                ans[x]=z
            D[d]=ans;banks[d]=bank
        return D,banks
    return rec(T)[0][q]

def exterior(A,a,b,q):
    """Exact ceil-factor division with exterior absorption; A+ab divisible by q."""
    assert A>0 and a>0 and b>0 and (A+a*b)%q==0
    u=(a+q-1)//q; delta=q*u-a
    d=max(0,(delta*b-A+q*u-1)//(q*u))
    v=b-d; r=(A-delta*b+q*u*d)//q
    assert v>=0 and r>=0 and u*v+r==(A+a*b)//q
    assert d<=(delta*b+q*u-1)//(q*u)
    if d:assert r<u
    return u,v,r,d

def main():
    c,choices=table(260);rng=Random(20261213)
    cases=states=improve_oracle=improve_phase=improve_combined=improve_absorb=improve_split=improve_radius=0
    phase_better=0;best_example=None;examples={}
    for n in range(4,261):
        qs=[q for q in divisors(n) if 1<q<n]
        if not qs:continue
        for _ in range(2):
            t=draw(n,choices,rng);g=geom(t)
            for q in qs:
                H=n//q;cases+=1
                z0=quotient(t,q,0)[H];z1=quotient(t,q,1)[H];z2=quotient(t,q,2)[H]
                noabs=quotient(t,q,2,absorb=False)[H];nosplit=quotient(t,q,2,split=False)[H]
                for z in (z0,z1,z2,noabs,nosplit):
                    assert check_formula(z)==(H,z.l) and z.l>=c[H];states+=1
                assert z2.l<=z1.l<=z0.l<=oracle(H).l and z2.l<=noabs.l and z2.l<=nosplit.l
                p=min(min(normalized(g,s,H,n)[H].l,raw(g,s,H,n)) for s in range(n))
                improve_oracle+=z2.l<oracle(H).l;improve_phase+=z2.l<p;phase_better+=p<z2.l
                improve_combined+=min(p,z2.l)<p;improve_absorb+=z2.l<noabs.l;improve_split+=z2.l<nosplit.l;improve_radius+=z2.l<z0.l
                record=(n,q,H,t.l,c[H],oracle(H).l,p,z0.l,z2.l,noabs.l,nosplit.l,repr(t))
                for key,flag in [('phase',z2.l<p),('absorb',z2.l<noabs.l),('split',z2.l<nosplit.l),('radius',z2.l<z0.l)]:
                    if flag and key not in examples:examples[key]=record
    # Test closed form and exact minimal decrement across small parameters.
    ex=0
    for a in range(1,45):
      for b in range(1,45):
       for q in range(2,13):
        for A in (1+(-1-a*b)%q,1+(-1-a*b)%q+q):
         u,v,r,d=exterior(A,a,b,q);H=(A+a*b)//q
         assert d==max(0,b-H//u)
         if a>= (q-1)*b:assert d<=1
         ex+=1
    print('configurations',cases,'reconstructed_formulas',states,'exterior_identities',ex)
    print('strict_improvement_over_oracle',improve_oracle,'over_cyclic_phase_baseline',improve_phase,'cyclic_phase_better',phase_better,'radius2_vs_0',improve_radius,'absorption',improve_absorb,'split',improve_split)
    for k,v in examples.items():print(k,'(n,q,H,L,C,oracle,phase,band0,band2,noabs,nosplit,tree)',v)
def controls():
    c,_=table(1140)
    t=mul(mul(oracle(2),oracle(15)),mul(oracle(2),oracle(19)))
    H=285
    assert t.l==c[t.n]==21 and c[H]==17
    print('explicit control',t.n,H,t.l,c[H],oracle(H).l)
    for R in (0,1,2):
        a=quotient(t,4,R)[H];b=quotient(t,4,R,split=False)[H]
        assert check_formula(a)==(H,a.l) and check_formula(b)==(H,b.l)
        assert (a.l,b.l)==(17,19)
        print('radius',R,'split',a.l,'single-active',b.l)
    assert divisors(2**141)==[2**i for i in range(142)]
if __name__=='__main__':main();controls()

