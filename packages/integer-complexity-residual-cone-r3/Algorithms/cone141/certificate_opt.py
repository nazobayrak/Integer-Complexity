"""Collect full factor prime proof closure for the proposed demand DAG."""
import json,time,math,sys
from pathlib import Path
from prepare import witnesses,FACTORS
r=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'search.json'))
ps=set(sum(FACTORS.values(),[]))
for n,h,m,fs in r['rows']:
    if m in ('factor','heavy','pivot'):
        if math.prod(fs)!=n:raise ValueError('bad factors')
        ps.update(fs)
start=time.monotonic();w=witnesses(ps);Path(sys.argv[2] if len(sys.argv)>2 else 'all.lucas').write_text(''.join(' '.join(map(str,row))+'\n' for row in w));print('prime proposal closure',len(ps),len(w),'seconds',time.monotonic()-start,flush=True)
