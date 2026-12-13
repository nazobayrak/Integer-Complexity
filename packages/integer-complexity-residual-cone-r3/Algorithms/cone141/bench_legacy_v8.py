"""Actual historical v8 FastTree (unmodified) versus exact native strata.
Compare eligible, proper atom-divisor incidences, not the raw scan output.
"""
import sys,os,time,json,tempfile
from collections import Counter
from pathlib import Path
from atoms import eligible
from nativeatoms import NativeAtoms,DefectAtoms
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'dag8'))
from fastindex8 import FastTree
mode=sys.argv[1];rep=sys.argv[2];a=[tuple(map(int,l.split())) for l in open('atoms.dat')];queries=[tuple(map(int,l.split())) for l in open('native-scan.in')];t0=time.monotonic()
with tempfile.TemporaryDirectory() as wd:
 if mode=='v8':
    scanner=FastTree(a,Path(wd));counter=Counter()
    def hits(n,t):return tuple(sorted((f,c) for f,c in scanner.hits(n,counter,t) if c<=t-2 and eligible(n,t,f,c)))
 elif mode in ('strata','defect'):
    scanner=DefectAtoms(a) if mode=='defect' else NativeAtoms(a)
    def hits(n,t):return scanner.hits(n,t,True)
 else:raise ValueError(mode)
 setup=time.monotonic()-t0;t=time.monotonic();result=[hits(n,b+2) for n,b in queries];query=time.monotonic()-t
 if mode in ('strata','defect'):scanner.close()
 print(json.dumps({'mode':mode,'rep':int(rep),'setup_s':setup,'query_s':query,'total_s':setup+query,'hits':sum(map(len,result))}));Path(f'eligible-{mode}-{rep}.json').write_text(json.dumps(result))
