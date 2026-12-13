"""Exact prime-pivot product exclusion; all dependencies are proper divisors."""
from collections import Counter

def pivot(fs):
    return min(Counter(fs), key=lambda p:(Counter(fs)[p],-p))

def upper(n,C):
    if n<len(C):return int(C[n])
    k=n.bit_length()-1
    if n&(n-1)==0:return 2*k
    return 2*k+n.bit_count()
