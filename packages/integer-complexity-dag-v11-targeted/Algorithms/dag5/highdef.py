"""Certified relaxation for products containing only atoms of defect > D.
A[n, r] bounds additive-root values with <= n leaves. Bound each atom
by the largest integer of its residue below 3^((c-D)/3). A product
of >=2 such atoms is bounded by a residue-indexed max-times DP.
"""
from functools import cache
from math import isqrt
from pathlib import Path
from bisect import bisect_left
import json,sys,time,tempfile
from bounds4 import Residues
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from tables import root3, maximum

def high_tables(res,D=3):
    K=res.K;out={}
    for m in res.mods:
        H=[[0]*m for _ in range(K+1)];P=[[0]*m for _ in range(K+1)]
        for c in range(D+1,K+1):
            cap=root3(3**(c-D)-1)
            for r in range(m):
                z=min(cap,res.tables[m][1][r][c]);z-=(z-r)%m
                if z>=2:H[c][r]=z
        # Only total cost <= K; at least two high-defect atoms. Q includes one.
        Q=[row[:] for row in H]
        for t in range(2,K+1):
            for i in range(D+1,t-D):
                j=t-i
                for a,x in enumerate(H[i]):
                    if not x:continue
                    for b,y in enumerate(Q[j]):
                        if y:
                            r=a*b%m;P[t][r]=max(P[t][r],x*y)
            for r in range(m):
                Q[t][r]=max(Q[t][r],P[t][r],Q[t-1][r]);P[t][r]=max(P[t][r],P[t-1][r])
        out[m]=P
    return out

def covered(n,t,tab):return any(n>P[t][n%m] for m,P in tab.items())

def main():
    # Reference small test for actual high-defect atoms: use all attainable
    # values with exact cost, not necessarily optimal (a superset).
    K=22;mods=(2,3,4,5,7,8,9)
    with tempfile.TemporaryDirectory() as d:
        res=Residues(K,Path(d),mods=mods);tab=high_tables(res)
    vals=[set() for _ in range(K+1)];vals[1]={1};A=[set() for _ in vals];Q=[set() for _ in vals];P=[set() for _ in vals]
    checks=0
    for c in range(2,K+1):
        for i in range(1,c):
            A[c].update(x+y for x in vals[i] for y in vals[c-i]);vals[c].update(x*y for x in vals[i] for y in vals[c-i] if x>1 and y>1)
        vals[c]|=A[c];Q[c]={x for x in A[c] if c>3 and x**3<3**(c-3)}
        for i in range(1,c):P[c].update(x*y for x in Q[i] for y in Q[c-i])
        Q[c]|=P[c]
        for n in P[c]:
            for m in mods:assert n<=tab[m][c][n%m];checks+=1
    print('high-defect product coverage checks',checks)
if __name__=='__main__':main()
