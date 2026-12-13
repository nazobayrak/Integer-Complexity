"""Check the two corollaries on finite cases using independent definitions."""
from fractions import Fraction
from functools import cache
from itertools import product

def check_prices():
    prices = [(x,y,z) for x,y,z in product(range(3), range(12), range(13))
              if x+y <= 12 and x+z <= 13 and y+z <= 22]
    half = (Fraction(3,2), Fraction(21,2), Fraction(23,2))
    for u,v,w in product(range(9), repeat=3):
        integral = max(x*u+y*v+z*w for x,y,z in prices)
        fractional = max(integral, half[0]*u+half[1]*v+half[2]*w)
        assert fractional-integral == Fraction(max(0,min(v+w-u,u+w-v,u+v-w)),2)

@cache
def graphs(n):
    """Enumerate actual graph edges independently of the face-size recursion."""
    if n == 1:
        return {(1,0,())}
    rows = set()
    for i in range(1,n):
        for a,g,ea in graphs(i):
            for b,h,eb in graphs(n-i):
                edges = ea + tuple((x+i,y+i) for x,y in eb)
                cross = tuple((x,y) for x in range(i) for y in range(i,n))
                rows.add((a+b,g+h,tuple(sorted(edges+cross))))
                rows.add((a*b,g+h+1,tuple(sorted(edges))))
    return rows

def sizes(n,edges):
    independent = {mask for mask in range(1<<n)
                   if all(mask & (1<<a) == 0 or mask & (1<<b) == 0 for a,b in edges)}
    return {s.bit_count() for s in independent
            if all(s & (1<<i) or (s | (1<<i)) not in independent for i in range(n))}

def check_envelopes(modulus,limit=6):
    rows = [{}, {(0,1,1%modulus):1}]
    for n in range(2,limit+1):
        row = {}
        for i in range(1,n):
            for (g,s,_),a in rows[i].items():
                for (h,t,_),b in rows[n-i].items():
                    for count,size,value in ((g+h,s,a+b),(g+h,t,a+b),(g+h+1,s+t,a*b)):
                        key=(count,size,value%modulus)
                        row[key]=max(row.get(key,0),value)
        actual={}
        for value,count,edges in graphs(n):
            for size in sizes(n,edges):
                key=(count,size,value%modulus)
                actual[key]=max(actual.get(key,0),value)
        assert row==actual,(modulus,n)
        rows.append(row)
    if modulus==2:
        assert rows[4][1,2,1]==3 and rows[4][1,2,0]==4

if __name__=='__main__':
    check_prices()
    for modulus in (1,2,3,5):
        check_envelopes(modulus)
    print('729 depth profiles and all graph profiles through six leaves verified.')
