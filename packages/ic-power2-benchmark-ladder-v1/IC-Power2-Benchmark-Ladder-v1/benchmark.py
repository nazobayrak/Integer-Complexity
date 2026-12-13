#!/usr/bin/env python3
"""Fixed dyadic workloads. Run sequentially; no certificate seeds in fresh track."""
import argparse,csv,hashlib,json,os,platform,re,resource,signal,subprocess,sys,time
from pathlib import Path
H=Path(__file__).resolve().parent
S=json.loads((H/'ladder.json').read_text())
def digest(p):
 with Path(p).open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def run(cmd,stem,seconds,inp=None,cwd=None):
 stem=Path(stem);stem.parent.mkdir(parents=True,exist_ok=True);stdout=stem.with_suffix('.out');stderr=stem.with_suffix('.log');timing=stem.with_suffix('.time')
 def limits():
  cap=S['memory_limit_mib']*1024**2;resource.setrlimit(resource.RLIMIT_AS,(cap,cap))
 start=time.monotonic();timeout=False
 with stdout.open('wb') as o,stderr.open('wb') as e:
  p=subprocess.Popen(['/usr/bin/time','-f','%M %U %S','-o',str(timing),*map(str,cmd)],stdin=subprocess.PIPE if inp is not None else subprocess.DEVNULL,stdout=o,stderr=e,cwd=cwd,start_new_session=True,preexec_fn=limits,env={**os.environ,'PYTHONHASHSEED':'0','OMP_NUM_THREADS':'1','OPENBLAS_NUM_THREADS':'1','MKL_NUM_THREADS':'1'})
  try:p.communicate(input=inp,timeout=seconds)
  except subprocess.TimeoutExpired:timeout=True;os.killpg(p.pid,signal.SIGKILL);p.communicate()
 wall=time.monotonic()-start;rss=None;cpu=None
 if timing.exists():
  m=re.search(r'(?m)^(\d+) ([\d.]+) ([\d.]+)$',timing.read_text())
  if m:rss=int(m[1]);cpu=float(m[2])+float(m[3])
 return {'wall_s':round(wall,5),'rss_kib':rss,'cpu_s':cpu,'rc':p.returncode,'timeout':timeout,'stdout':str(stdout),'stderr':str(stderr),'command':list(map(str,cmd))}
def good(r):return not r['timeout'] and r['rc']==0
def prepare(root,out,versions,profile,extra):
 a=root/'Algorithms';base=a/'dag14/v18';builds={};paths={20:base/'opt20/engine-new',26:root/'opt26/engine26',**extra}
 for v in versions:
  if v in paths:
   p=paths[v];builds[str(v)]=run(['make','-B','-C',p.parent,p.name],out/f'build{v}',profile['setup_seconds'])
   if not good(builds[str(v)]):raise RuntimeError(f'build v{v} failed')
 if any(v in paths for v in versions):
  b=run(['make','-C',root/'opt26','catalog25'],out/'build-catalog',profile['setup_seconds']);assert good(b);builds['catalog']=b
 if 1 in versions:
  for name,src in [('search1',a/'dag/search.cpp'),('replay1',a/'replay.cpp')]:
   b=run(['g++','-O3','-std=c++17',src,'-o',out/name],out/('build-'+name),profile['setup_seconds']);assert good(b);builds[name]=b
 if 15 in versions:
  b=run(['g++','-O3','-std=c++17',a/'dag14/heavy/attack135-lift/small_table.cpp','-o',out/'small15'],out/'build-small15',profile['setup_seconds']);assert good(b);builds['small15']=b
  b=run([out/'small15'],out/'setup-small15',profile['setup_seconds'],cwd=out);assert good(b);builds['small15_table']=b
 return paths,builds

def main():
 p=argparse.ArgumentParser();p.add_argument('--root',type=Path,required=True,help='parent containing Algorithms and opt26');p.add_argument('--out',type=Path,required=True);p.add_argument('--versions',default='1,5,8,15,20,26');p.add_argument('--exponents',default=','.join(map(str,S['exponents'])));p.add_argument('--profile',choices=S['profiles'],default='standard');p.add_argument('--track',choices=['fresh','oracle60'],default='fresh');p.add_argument('--replay',action='store_true');p.add_argument('--kind',choices=['power','additive','mersenne'],default='power');p.add_argument('--repeats',type=int);p.add_argument('--timing',choices=['cold-budget','phase-limits'],default='cold-budget',help='cold-budget charges measured setup to one common wall limit; phase-limits reproduces archived pilot');p.add_argument('--extra-native',action='append',default=[],help='VERSION=relative/path/to/native-executable; Makefile target must match');args=p.parse_args()
 root=args.root.resolve();out=args.out.resolve();out.mkdir(parents=True,exist_ok=True);assert not (out/'results.json').exists(), 'use a new output directory to preserve historical runs';a=root/'Algorithms';versions=list(map(int,args.versions.split(',')));ks=list(map(int,args.exponents.split(',')));prof=dict(S['profiles'][args.profile]);reps=args.repeats or prof['repeats'];extra={int(v):(root/pth).resolve() for v,pth in (item.split('=',1) for item in args.extra_native)};assert not set(extra)&{1,5,8,15,20,26};assert all(k in S['exponents'] for k in ks) and all(v in [1,5,8,15,20,26] or v in extra for v in versions) and reps>0
 if args.track=='oracle60':assert ks==[60] and args.kind=='power'
 paths,builds=prepare(root,out,versions,prof,extra);index_setup={};rows=[]
 for v,pth in paths.items():
  if v in versions:builds[str(v)]['binary_sha256']=digest(pth);builds[str(v)]['source_sha256']=digest(pth.parent/'engine.cpp')
 def write():
  (out/'results.json').write_text(json.dumps({'spec_sha256':digest(H/'ladder.json'),'profile':args.profile,'timing':args.timing,'settings':prof,'track':args.track,'kind':args.kind,'repeats':reps,'host':platform.platform(),'python':sys.version,'cpu':Path('/proc/cpuinfo').read_text().split('model name')[1].split('\n')[0] if 'model name' in Path('/proc/cpuinfo').read_text() else '', 'cpu_quota':Path('/sys/fs/cgroup/cpu.max').read_text().strip() if Path('/sys/fs/cgroup/cpu.max').exists() else None,'memory_cgroup':Path('/sys/fs/cgroup/memory.max').read_text().strip() if Path('/sys/fs/cgroup/memory.max').exists() else None,'builds':builds,'index_setup':index_setup,'rows':rows},indent=2))
  keys=['k','version','rep','status','verify_status','wall_s','logical_cold_s','setup_s','search_s','replay_s','rss_kib','index_depth','certificate_bytes','certificate_sha256','detail'];
  with (out/'results.csv').open('w') as f:
   w=csv.DictWriter(f,keys,extrasaction='ignore');w.writeheader();w.writerows(rows)
 if args.track=='oracle60':
  # One input file, same original factors; no archived lower-bound values in native hint file.
  b=run([sys.executable,H/'oracle60.py',a,out],out/'oracle-build',prof['setup_seconds']);assert good(b);builds['oracle']=b
 for k in ks:
  n=2**k-(args.kind=='mersenne');t=2*k-1-(args.kind=='mersenne');mode='A' if args.kind=='additive' else 'C';depth=min(t,S['native_catalogue_cap']);idx=out/f'K{depth}.idx';query=f'{mode} {n} {t}\n'.encode();qfile=out/f'{args.kind}-{k}.in';qfile.write_bytes(query)
  if any(v in paths for v in versions) and depth not in index_setup:
   b=run([root/'opt26/catalog25',depth,idx,out/f'K{depth}.atoms'],out/f'setup-K{depth}',prof['setup_seconds']);index_setup[depth]=b
   if good(b):b['sha256']=digest(idx);b['bytes']=idx.stat().st_size
  # Alternate order by repetition; no seed or reuse flags.
  for rep in range(reps):
   for v in (versions if rep%2==0 else versions[::-1]):
    cold_limit=prof['setup_seconds']+prof['search_seconds']+5
    r={'k':k,'mode':mode,'n':str(n),'budget':t,'version':v,'rep':rep+1,'status':'UNSUPPORTED','verify_status':'NOT_RUN','index_depth':depth if v in paths else None};stem=out/f'k{k}-v{v}-r{rep+1}';cert=stem.with_suffix('.cert');runres=None
    if v==1 and args.track=='oracle60':
     runres=run([out/'search1',k,a/'examples/k60.txt',cert,'adaptive'],stem,max(.01,cold_limit-builds['oracle']['wall_s']) if args.timing=='cold-budget' else prof['search_seconds'],cwd=out/'oracle60')
    elif v==1:r['detail']='requires supplied complete factor oracle; only k60 fixture available'
    elif args.track=='oracle60' and v not in paths:r['detail']='no frozen oracle adapter for historical release'
    elif v in paths:
     if not good(index_setup[depth]):r['status']='SETUP_TIMEOUT' if index_setup[depth]['timeout'] else 'SETUP_ERROR'
     else:
      allowance=max(.01,cold_limit-index_setup[depth]['wall_s']-(builds.get('oracle',{}).get('wall_s',0) if args.track=='oracle60' else 0)) if args.timing=='cold-budget' else prof['search_seconds']+5
      engine_seconds=max(.01,allowance-5) if args.timing=='cold-budget' else prof['search_seconds']
      cmd=[paths[v],'--index',idx,'--threads',1,'--small',S['small_native'],'--rho',prof['rho'] if args.track=='fresh' else 0,'--seconds',engine_seconds,'--nodes',prof['nodes'],'--rounds',prof['rounds']]
      if v>=26:cmd+=['--scan-threads',prof['scan_threads']]
      if args.track=='oracle60':cmd+=['--hints',out/'oracle60.hints']
      runres=run(cmd,stem,allowance,query);r['setup_s']=index_setup[depth]['wall_s'];cert=Path(runres['stdout'])
    elif args.kind!='power':r['detail']='legacy adapter exposes unrestricted powers only'
    elif v==5 and t>275:r['detail']='historical adapter capped at depth 275'
    elif v==5:
     runres=run([sys.executable,a/'dag5/engine5.py',k,'--inverse','--out',cert],stem,cold_limit if args.timing=='cold-budget' else prof['setup_seconds']+prof['search_seconds'])
    elif v in (8,15):
     if t>275:r['detail']='historical adapter capped at archived depth 275'
     else:runres=run([sys.executable,H/'legacy_adapter.py',a,v,k,cert,prof['nodes'],cold_limit if args.timing=='cold-budget' else prof['search_seconds'],out/'small-costs.bin'],stem,max(.01,cold_limit-(builds.get('small15_table',{}).get('wall_s',0) if v==15 else 0)) if args.timing=='cold-budget' else prof['setup_seconds']+prof['search_seconds'])
    if runres:
     r.update(runres);r['logical_cold_s']=round(r['wall_s']+(r.get('setup_s') or 0)+(builds.get('oracle',{}).get('wall_s',0) if args.track=='oracle60' else 0),5) if v in paths else round(r['wall_s']+(builds.get('small15_table',{}).get('wall_s',0) if v==15 else builds.get('oracle',{}).get('wall_s',0) if v==1 else 0),5);text=Path(runres['stdout']).read_text(errors='replace') if v not in paths else Path(runres['stderr']).read_text(errors='replace');r['status']='TIMEOUT' if runres['timeout'] else 'ERROR' if runres['rc'] not in (0,2) else 'UNKNOWN'
     if not runres['timeout']:
      if v in paths:
       matches=re.findall(r'^RESULT ([AC]) (\d+) (\d+) (NO|YES|UNKNOWN)',text,re.M)
       if matches==[(mode,str(n),str(t),'NO')] and runres['rc']==0:r['status']='DISCOVERY_NO'
       elif matches==[(mode,str(n),str(t),'YES')]:r['status']='DISCOVERY_YES'
       elif matches!=[(mode,str(n),str(t),'UNKNOWN')] and runres['rc'] in (0,2):r['status']='ERROR'
       m=re.search(r'\bseconds=([\d.]+)',text);r['search_s']=float(m[1]) if m else None
      elif v==1 and runres['rc']==0 and re.search(r'\blower='+str(2*k)+r'\b',text):r['status']='DISCOVERY_NO'
      elif cert.exists() and v in (5,8,15):
       d=json.loads(cert.read_text());r['status']='DISCOVERY_NO' if (v==5 and d['lower']>=2*k and d['n']==n and runres['rc']==0) or (v!=5 and d['answer']=='NO' and d['n']==n and d['budget']==t and runres['rc']==0) else 'DISCOVERY_YES' if d.get('answer')=='YES' else 'UNKNOWN';r['search_s']=d.get('search_seconds',d.get('stats',{}).get('search_seconds'));r['setup_s']=d.get('setup_seconds',d.get('stats',{}).get('setup_seconds'))
     if cert.exists():r['certificate_bytes']=cert.stat().st_size;r['certificate_sha256']=digest(cert)
     if args.replay and r['status']=='DISCOVERY_NO':
      vc=None;cwd=None
      if v==1:vc=[out/'replay1',k,0,cert];cwd=out/'oracle60'
      elif v==5:vc=[sys.executable,a/'dag5/replay5.py',cert]
      elif v in paths:vc=[sys.executable,a/'dag14/v18/replay.py',qfile,cert]
      elif v in (8,15):vc=[sys.executable,H/'legacy_replay.py',a,v,k,cert]
      if vc:
       b=run(vc,out/f'{stem.name}-replay',prof['replay_seconds'],cwd=cwd);r['replay_s']=b['wall_s'];r['verify_status']='PASS' if good(b) else 'TIMEOUT' if b['timeout'] else 'FAIL';r['replay']=b
       if good(b):r['status']='VERIFIED_NO'
      else:r['verify_status']='NO_GENERIC_HISTORICAL_REPLAYER'
    rows.append(r);write();print(k,v,rep+1,r['status'],r.get('wall_s'),r.get('verify_status'),flush=True)
 write()
if __name__=='__main__':main()
