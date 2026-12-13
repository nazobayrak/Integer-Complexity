#!/usr/bin/env python3
"""Exhaust exponent range 0<=a<10**50 for ternary digit sum <=4.
Matveev bound for every power of two of ternary digit sum at most four is in the note.
Exact modular computation only. No large powers 2**a are constructed.
"""
BOUND=10**50

def digit_sum(n,cap=4):
    s=0
    while n:
        n,d=divmod(n,3);s+=d
        if s>cap:return s
    return s

def lift(bound,cap=4):
    # 2 has order 2*3**(m-1) modulo 3**m (LTE), so each residue seed
    # has exactly 3 exponent lifts, and every nonnegative exponent is covered.
    m=1; mod=3; order=2
    while order<bound:
        m+=1;mod*=3;order*=3
    M=m; finalmod=mod
    # Store residues modulo finalmod at every level, avoiding repeated pow.
    states=[(0,1,1),(1,2,2)] # exponent seed, value mod finalmod, weight of lowest trit
    mod=3; order=2
    for level in range(1,M):
        step=pow(2,order,finalmod)
        step2=step*step%finalmod
        new=[]
        for a,z,w in states:
            for j,h in enumerate((1,step,step2)):
                aa=a+j*order
                if aa>=bound:continue
                zz=z*h%finalmod
                ww=w+(zz//mod)%3
                if ww<=cap:new.append((aa,zz,ww))
        states=new;mod*=3;order*=3
        if level+1 in (10,20,30,40,50,60,70,M):
            print('suffix length',level+1,'states',len(states))
    assert order>=bound and mod==finalmod
    return M,[a for a,z,w in states]

def main():
    M,seeds=lift(BOUND)
    print('final seed modulus order:',2*3**(M-1),'seed count:',len(seeds))
    # At this stage each exponent is determined exactly (not just mod order).
    # Further low digits give a necessary condition, regardless of size of a.
    more=3**(2*M)
    survivors=[a for a in seeds if digit_sum(pow(2,a,more))<=4]
    print('after suffix length',2*M,'survivors:',sorted(survivors))
    assert max(survivors)<100
    exact=sorted(a for a in survivors if digit_sum(1<<a)<=4)
    print('exact possible exponents 0<=a<10^50:',exact)
    # Independent small scan and full exact lift for small range.
    _,small=lift(1000)
    small=sorted(a for a in small if digit_sum(1<<a)<=4)
    assert small==[a for a in range(1000) if digit_sum(1<<a)<=4]==exact
    print('Independent small direct check agrees.')

if __name__=='__main__':main()
