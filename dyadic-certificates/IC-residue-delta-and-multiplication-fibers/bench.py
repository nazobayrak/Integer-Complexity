import json,pathlib,subprocess,statistics
mods=[64,81,125,128,169,243,256,343,432,512,625,729]
root=pathlib.Path('.')
def run(m,n,kind,path=None):
 name=path or 'check.tmp'
 with open(name,'wb') as f:
  proc=subprocess.run(['./bound4',str(m),str(n),str(kind)],check=True,stdout=f,stderr=subprocess.PIPE)
 return json.loads(proc.stderr)
recs=[]
for m in mods:
 a=root/f'b{m}';b=root/f'n{m}'
 assert a.read_bytes()==b.read_bytes()==(root/f'q{m}').read_bytes()
 assert len(a.read_bytes().splitlines())==259
 run(m,30,0)
 assert a.read_bytes().splitlines()[:31]==root.joinpath('check.tmp').read_bytes().splitlines()
 r0=json.loads(root.joinpath(f'base{m}.json').read_bytes())
 r1=json.loads(root.joinpath(f'new{m}.json').read_bytes())
 rq=json.loads(root.joinpath(f'quo{m}.json').read_bytes())
 recs.append(dict(m=m,rows=259,entries=259*m,old={k:r0[k] for k in ['adds','products','preProduct','orderedStops']},delta={k:r1[k] for k in ['adds','products','preProduct','orderedStops']},quotient={k:rq[k] for k in ['adds','products','preProduct','orderedStops']}))
print(json.dumps(dict(moduli=mods,entries=sum(r['entries'] for r in recs),control='mode0 through budget 30',horizon=258,files=recs),indent=2),flush=True)
with open('timing.json','w') as fh:
 ob={}
 for m in (729,625,432):
  run(m,90,2);run(m,90,4)
  rows={2:[],4:[]}
  for i in range(2):
   for k in ((2,4) if i==0 else (4,2)):
    rows[k].append(run(m,258,k,f'btime{m}m{k}'))
  assert (root/f'btime{m}m2').read_bytes()==(root/f'btime{m}m4').read_bytes()==(root/f'b{m}').read_bytes()
  ob[m]=rows
  print('TIMED',m,{k:[r['compute'] for r in v] for k,v in rows.items()},flush=True,file=__import__('sys').stderr)
 json.dump(ob,fh,indent=2)
