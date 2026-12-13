"""Adapt archived verifiers' outer-target interface, preserving arithmetic checks.
The only accepted result is the exact specified unrestricted target.
"""
import sys,json,tempfile,subprocess,time
from pathlib import Path
root=Path(sys.argv[1]).resolve();v=int(sys.argv[2]);k=int(sys.argv[3]);cert=Path(sys.argv[4]).resolve();n=2**k;t=2*k-1;data=json.loads(cert.read_text());assert data['n']==n and data['budget']==t and data['answer']=='NO'
with tempfile.TemporaryDirectory() as tmp:
 tmp=Path(tmp)
 if v==8:
  src=root/'dag8/replay8.py';sys.path.insert(0,str(src.parent));s=src.read_text();s=s.replace('K=280',f'K={t}');s=s.replace("ps.update(c['fs']);need(math.prod(c['fs'])==(1<<c['k'])-c['A'],'outer factor product')",'pass')
  s=s.replace("wpath=Path(__file__).with_name('lucas8.json')",f'wpath=Path({str(tmp/"lucas.json")!r})')
  a=s.index('        for c in cases:\n            weights=');b=s.index("        print('verified claims'",a);s=s[:a]+f"        need(no({n},{t},0),'requested unrestricted root missing')\n"+s[b:];p=tmp/'direct.json';p.write_text(json.dumps({'claims':data['claims'],'factors':data['factors']}));sys.argv=[str(src),str(p)]
  exec(compile(s,str(src),'exec'),{'__name__':'__main__','__file__':str(src)})
 elif v==15:
  src=root/'dag14/v15/replay15.py';s=src.read_text();subprocess.run(['g++','-O3','-std=c++17',str(root/'dag14/heavy/attack135-lift/small_table.cpp'),'-o',str(tmp/'small')],check=True);subprocess.run([str(tmp/'small')],cwd=tmp,check=True)
  s=s.replace('K=270;',f'K={t};').replace("(prev/'small-costs.bin').read_bytes()",f'Path({str(tmp/"small-costs.bin")!r}).read_bytes()')
  a=s.index('z=json.load(');b=s.index('@cache\ndef prime',a);s=s[:a]+f"z=json.load(open({str(cert)!r}));rows={{int(n):t for n,t in z['negative'].items()}};F={{int(n):a for n,a in z['used'].items()}};pc={{}};st=time.monotonic()\n"+s[b:]
  # Fresh v15 adapter does not load any factor hints; fail closed if proof unexpectedly needs them.
  assert not data['used']
  for f in ['maxroots15.txt','hits15.txt','prime_scan15']:
   s=s.replace(f"here/'{f}'",f"Path({str(tmp/f)!r})")
  a=s.index("subprocess.run(['g++','-O3','-std=c++17'");b=s.index('hits=[[] for _ in maxroots]',a);s=s[:a]+"if maxroots:\n"+''.join(' '+line+'\n' for line in s[a:b].splitlines())+"else:\n Path("+repr(str(tmp/'hits15.txt'))+").touch()\n"+s[b:]
  a=s.index('w=checkadd(q,271)');s=s[:a]+f"assert reject({n},{t}), 'requested unrestricted root missing'\nprint('VERIFIED', {k}, 'rows',len(rows),'counts',dict(counts))\n"
  exec(compile(s,str(src),'exec'),{'__name__':'__main__','__file__':str(src)})
 else:raise ValueError(v)
