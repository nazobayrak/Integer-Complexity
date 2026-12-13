"""Matched R2/R3 supplemental ladder. K282 prebuilt tables, exact same targets and R2 replay.
Uses distinct result IDs; no inherited bounds. 3 repetitions by default.
"""
import argparse,os,subprocess,sys,json,statistics
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('first_rep',type=int);p.add_argument('--ks',type=int,nargs='+',default=[24,40,60,80,96,100]);p.add_argument('--reps',type=int,default=3);a=p.parse_args()
for k in a.ks:
    seconds=4 if k<=80 else 20;states=30000 if k<=80 else 300000
    records=[]
    # At high k compare both R2 default and the R2 cover heuristic, not only R2's slowest path.
    versions=['fast','r3heavy'] if k<=80 else ['fast','cover','r3heavy']
    for rep in range(a.first_rep,a.first_rep+a.reps):
        for v in (versions if rep%2 else list(reversed(versions))):
            env={**os.environ,'IC_R3_INDEX':'defect','IC_SEARCH_BACKEND':'defect' if v=='cover' else 'strata'}
            subprocess.run([sys.executable,'bench_r3.py',v,str(k),str(rep),'--seconds',str(seconds),'--states',str(states),'--replay','defect'],env=env,check=True)
            records.append(json.loads(Path(f'bench/{v}-{k}-{rep}.result.json').read_text()))
    for v in versions:
        r=[x for x in records if x['version']==v];ok=[x for x in r if x['status']=='VERIFIED'];out={'k':k,'version':v,'verified':len(ok),'attempts':len(r)}
        if ok:out.update(search_median=statistics.median(x['search_s'] for x in ok),load_search_replay_median=statistics.median(x['load_s']+x['search_s']+x['replay_s'] for x in ok))
        print(json.dumps(out),flush=True)
