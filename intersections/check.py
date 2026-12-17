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
def graphs(n, alphabet, fees):
    """Enumerate actual graph edges independently of the face-size recursion."""
    if n == 1:
        return {(a,c,0,()) for a,c in alphabet}
    rows = set()
    for i in range(1,n):
        for a,c,g,ea in graphs(i, alphabet, fees):
            for b,d,h,eb in graphs(n-i, alphabet, fees):
                edges = ea + tuple((x+i,y+i) for x,y in eb)
                cross = tuple((x,y) for x in range(i) for y in range(i,n))
                rows.add((a+b,c+d+fees[0],g+h,tuple(sorted(edges+cross))))
                rows.add((a*b,c+d+fees[1],g+h+1,tuple(sorted(edges))))
    return rows

def sizes(n,edges):
    independent = {mask for mask in range(1<<n)
                   if all(mask & (1<<a) == 0 or mask & (1<<b) == 0 for a,b in edges)}
    return {s.bit_count() for s in independent
            if all(s & (1<<i) or (s | (1<<i)) not in independent for i in range(n))}

def ends(values, rank):
    ordered = sorted(values)
    return set(ordered[:rank] + ordered[-rank:])


def check_envelopes(modulus, limit, alphabet, fees, rank):
    rows = [{}]
    for n in range(1, limit+1):
        row = {}

        def insert(cost, gates, size, value):
            key = cost, gates, size, value % modulus
            row.setdefault(key, set()).add(value)

        if n == 1:
            for value, cost in alphabet:
                insert(cost, 0, 1, value)
        for i in range(1, n):
            for (c,g,s,_), left in rows[i].items():
                for (d,h,t,_), right in rows[n-i].items():
                    for a,b in product(left, right):
                        insert(c+d+fees[0], g+h, s, a+b)
                        insert(c+d+fees[0], g+h, t, a+b)
                        insert(c+d+fees[1], g+h+1, s+t, a*b)
        row = {key: ends(values, rank) for key, values in row.items()}
        actual = {}
        for value, cost, gates, edges in graphs(n, alphabet, fees):
            for size in sizes(n, edges):
                key = cost, gates, size, value % modulus
                actual.setdefault(key, set()).add(value)
        assert row == {key: ends(v, rank) for key,v in actual.items()}, (modulus,n)
        for key, values in actual.items():
            if max(values)-min(values) < 2*rank*modulus:
                assert row[key] == values
        rows.append(row)
    if modulus == 2 and alphabet == ((1,1),):
        assert max(rows[4][4,1,2,1]) == 3 and max(rows[4][4,1,2,0]) == 4


if __name__ == "__main__":
    check_prices()
    for modulus, rank in product((1,2,3,5), (1,2,3)):
        check_envelopes(modulus, 6, ((1,1),), (0,0), rank)
        check_envelopes(modulus, 4, ((1,0),(2,0),(4,2)), (1,3), rank)
        full = {1+j*modulus for j in range(2*rank+1)}
        assert ends(full, rank) == full - {1+rank*modulus}
    print("729 prices and ranks 1–3 through six literal or four weighted leaves verified.")
