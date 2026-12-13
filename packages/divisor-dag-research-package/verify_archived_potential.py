"""Lightweight graph check; recorded edge lower bounds remain assumptions."""
import json, math, itertools, zipfile, pathlib
p=pathlib.Path(__file__).resolve().parent/'divisor_dag_certificate_140_9.zip'
with zipfile.ZipFile(p) as z:
    root='divisor_dag_certificate/'
    r=json.loads(z.read(root+'final_certificate.json'))
    certs=json.loads(z.read(root+'prime_certificates.json'))
def prime(node):
    p,a,children=node
    if p==2:return a==0 and not children
    if p<=2 or not 1<a<p:return False
    return (all(e>0 and prime(ch) for e,ch in children) and len({ch[0] for e,ch in children})==len(children) and math.prod(ch[0]**e for e,ch in children)==p-1 and pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//ch[0],p)-1,p)==1 for e,ch in children))
assert all(map(prime,certs))
ps=[c[0] for c in certs]; B=2**140-9
assert len(ps)==len(set(ps))==6 and math.prod(ps)==B
D={math.prod(p for p,bit in zip(ps,bits) if bit) for bits in itertools.product((0,1),repeat=6)}
d={int(k):v for k,v in r['potential'].items()}; e={int(k):v for k,v in r['edges'].items()}
assert set(d)==D and set(e)==D-{1,B}
assert d[1]==0 and d[B]==274
count=0
for a in D:
    for b in D:
        if b>a and b%a==0 and b//a in e:
            assert d[b]-d[a]<=e[b//a]; count+=1
assert math.prod(f for f,_ in r['min_path'])==B
assert len(r['min_path'])>=2 and sum(e[f] for f,_ in r['min_path'])==274
assert all(e[f]==w for f,w in r['min_path'])
print(f'Prime certificates and {count} graph inequalities verified; conditional total lower bound = {d[B]+6}. Edge weights not independently proved by this script.')
