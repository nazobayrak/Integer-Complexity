import json
from pathlib import Path
P,R={},{}
for file in ('base-cert.json','tail.json'):
    packet=json.loads(Path(file).read_text())
    for p,row in packet['primes']:
        P[p]=row
    for row in packet['rows']:
        n,b,_=row
        if n not in R or R[n][1]<b:
            R[n]=row
for p,row in json.loads(Path('s36-primes.json').read_text()):
    P.setdefault(p,row)
Path('cert.json').write_text(json.dumps(dict(
    primes=sorted(P.items(),key=lambda x:int(x[0])),
    rows=sorted(R.values(),key=lambda x:int(x[0]))
),separators=(',',':')))
