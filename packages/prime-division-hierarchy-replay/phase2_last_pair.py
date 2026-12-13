"""Extension from boundary 2 through 2+delta(2), seven unresolved pair cases.
Depends on published AZ Theorem 31 (delta < 12 delta(2)).
"""
from pathlib import Path
# Use definitions without expensive prior calculations; boundary script defines
# log_table, local_classes, allowed above the 'rows=' line, and helper
# allowed_classes in its second part.
s=Path(__file__).with_name('simultaneous_phase2_boundary.py').read_text()
exec(s.split('rows=list')[0]);exec(s[s.index('def local_rhs'):s.index("print('Boundary two nested")])
from math import lcm
import csv
# cutoff 1+epsilon: compare exact 3^(cost-3) * 8 <= n^3.
def small_enough(n,cost):
    e=cost-24
    return 2**36*3**max(e,0)<n**3*3**max(-e,0)
newcore={1:0}
for r in range(1,12):newcore[2**r]=2*r
for p,c,m in [(5,5,6),(7,6,5),(19,9,3),(13,8,2),(55,12,2),(37,11,1),(25,10,0),(17,9,0),(73,13,0)]:
    for r in range(m+1):newcore[p*2**r]=c+2*r
for a in range(3):
    for b in range(3-a):
        for h in range(0,8):
            if b==h==0:continue
            n=2**a*(1+2**b*3**h);c=2*(a+b)+3*h+1
            newcore[n]=min(c,newcore.get(n,c))
newcore={n:c for n,c in newcore.items() if small_enough(n,c)}
ordered=sorted(newcore.items(),key=lambda nc:Fraction(3**nc[1],nc[0]**3))
print('finite new catalogue:',ordered)
print("2,61 admissible finite cores below 12epsilon:",[(c,k) for c,k in ordered if allowed(2,61,c,c)])
