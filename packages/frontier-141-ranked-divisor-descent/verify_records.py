import json,math,functools
R=json.load(open('rank-results.json'));T=json.load(open('target-results.json'));cert={int(p):v for p,v in (R['certs']|T['certs']).items()}
@functools.lru_cache(None)
def prove(p):
 if p<2:return False
 if p<100000:return all(p%d for d in range(2,math.isqrt(p)+1))
 rows=cert[p];assert len({q for q,e,a in rows})==len(rows)
 f=math.prod(q**e for q,e,a in rows);assert (p-1)%f==0 and f*f>p
 for q,e,a in rows:
  assert e>=1 and prove(q) and pow(a,p-1,p)==1 and math.gcd(pow(a,(p-1)//q,p)-1,p)==1
 return True
for p in cert:assert prove(p)
for row in R['rows']:
 if 'factors' in row:
  f={int(p):e for p,e in row['factors'].items()};assert math.prod(p**e for p,e in f.items())==2**141-row['A'] and all(prove(p) for p in f)
for row in T['proofs']:
 f={int(p):e for p,e in row['factorization'].items()};assert math.prod(p**e for p,e in f.items())==row['residual'] and all(prove(p) for p in f)
print('Independent integer-only check passed for',len(cert),'Pocklington records and',sum('factors' in row for row in R['rows'])+len(T['proofs']),'complete factorizations.')
# Small exact value sets, including nontrivial product roots. Compare both ranked envelopes through 10 leaves.
S=[set() for _ in range(11)];P=[set() for _ in range(11)];S[1]={1}
for c in range(2,11):
 S[c]=S[c-1].copy();P[c]=P[c-1].copy()
 for i in range(1,c):
  S[c]|={a+b for a in S[i] for b in S[c-i]};P[c]|={a*b for a in S[i] for b in S[c-i] if a>1 and b>1}
 S[c]|=P[c]
for m,k in [(1,64),(7,4),(11,4),(16,4),(27,4),(32,4)]:
 for line in open(f'/tmp/141rank{m}.txt'):
  c,r,j,*rest=map(int,line.split())
  if c>10:break
  assert rest[:j]==sorted((x for x in S[c] if x%m==r),reverse=True)[:k]
  assert rest[j+1:]==sorted((x for x in P[c] if x%m==r),reverse=True)[:k]
print('Independent exhaustive value-set check passed through cost 10 for all six rank tables.')
