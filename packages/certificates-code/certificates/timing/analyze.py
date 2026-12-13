"""Confirm identical outputs for all exponents and sum the observed CPU times."""
from pathlib import Path
import re
d=Path(__file__).resolve().parent
def log(f):
    body=(d/f).read_text()
    end=re.search(r'exit 0 CPU ([.0-9]+) wall ([.0-9]+) maxrss (\d+)',body)
    if not end:raise ValueError(f)
    if f not in ('timereplay','timeprimes'):
        pattern=r'k=(\d+) L=(\d+)' if f=='ourlog' else r'i=(\d+) ans=(\d+)'
        data=[(int(a),int(b)) for a,b in re.findall(pattern,body)]
        if data!=[(a,2*a) for a in range(1,101)]:raise ValueError('bad sequence in '+f)
    elif f=='timereplay' and 'VERIFIED C(2^100) = 200' not in body:
        raise ValueError('missing endpoint')
    cpu,wall,rss=map(float,end.groups())
    print(f'{f:12s} CPU {cpu:7.3f} s, elapsed {wall:7.3f} s, peak RSS {rss/1024:6.1f} MiB')
    return cpu
a,b,c,p,r=map(log,['benchlog','defaultlog','ourlog','timeprimes','timereplay'])
print(f'Total CPU with prime proofs and replay {c+p+r:.3f} s')
print(f'He / search {a/c:.3f} and {b/c:.3f}')
print(f'He / full run {a/(c+p+r):.3f} and {b/(c+p+r):.3f}')
