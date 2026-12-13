"""Separate processes, same catalogue and exact frontier query workload."""
import time,sys,json,tempfile,resource,hashlib
from pathlib import Path
from collections import Counter
from dag8 import ROOT
from mixed import catalogue
from native import NativeTree
from fastindex8 import FastTree
mode=sys.argv[1];start=time.monotonic();K=280
_,p,atoms=catalogue(K,3,1);cat=time.monotonic()-start
c=json.load(open('batch8-cases.json'));queries=sorted({(n,t) for n,kind,t,m in c[0]['claims'] if kind!=1});print('queries',len(queries),flush=True)
with tempfile.TemporaryDirectory() as d:
    t0=time.monotonic();tree=(NativeTree if mode=='old' else FastTree)(atoms,Path(d));build=time.monotonic()-t0
    t0=time.monotonic();s=Counter();h=hashlib.sha256()
    for n,t in queries:
        z=sorted(tree.hits(n,s,t));h.update(repr(z).encode())
    elapsed=time.monotonic()-t0
    print(json.dumps(dict(mode=mode,catalogue_seconds=cat,index_seconds=build,query_seconds=elapsed,peak_mib=resource.getrusage(resource.RUSAGE_SELF).ru_maxrss/1024,queries=len(queries),digest=h.hexdigest(),stats=dict(s)),indent=2),flush=True)
