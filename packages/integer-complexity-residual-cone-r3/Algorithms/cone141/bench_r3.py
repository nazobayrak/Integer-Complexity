"""Supplemental fresh-target ladder; prebuilt K282 tables, same per-target limits.
Do not conflate with the original K=min(2k-1,275) frozen profile.
"""
import argparse, json,time,subprocess,os,sys,resource
from pathlib import Path
from cone import Tables
from search import Search
from fastsearch import FastTables,FastSearch,CoverFirstSearch
from prepare import witnesses
from pivotsearch import PivotSearch
from r3 import DigitTables,R3Search,R3Tables,R3Cover,R3Pivot
from r3_heavy import R3Heavy
engines = {
    'cone': Search, 'fast': FastSearch, 'cover': CoverFirstSearch, 'pivot': PivotSearch,
    'r3': R3Search, 'r3cover': R3Cover, 'r3pivot': R3Pivot,
    'r3heavy': R3Heavy, 'r3digits': R3Heavy,
}
p = argparse.ArgumentParser()
p.add_argument('version', choices=engines)
p.add_argument('k', type=int)
p.add_argument('rep', type=int)
p.add_argument('--seconds', type=float)
p.add_argument('--states', type=int)
p.add_argument('--replay', choices=['linear', 'legacy', 'native', 'defect'])
p.add_argument('--no-replay', action='store_true')
p.add_argument('--ft', type=float, default=.05)
a = p.parse_args()
if not 1 <= a.k <= 140:
    p.error('the R3 certificate domain requires 1 <= k <= 140')
use_digits = a.version == 'r3digits'
if a.seconds is None:
    a.seconds = 60 if use_digits else 4
if a.states is None:
    a.states = 300000 if use_digits else 30000
if a.replay is None:
    a.replay = 'defect' if use_digits else 'linear'
out=Path('bench');out.mkdir(exist_ok=True);stem=f'{a.version}-{a.k}-{a.rep}';path=out/(stem+'.json');
if (out/(stem+'.result.json')).exists():raise SystemExit('benchmark result already exists; choose a new repetition ID')
tables = Tables if a.version == 'cone' else FastTables
if a.version.startswith('r3'):
    tables = DigitTables if use_digits else R3Tables
t0 = time.monotonic()
T = tables()
load = time.monotonic() - t0
s = engines[a.version](T, [], a.ft, a.seconds, a.states)
n, h = 2**a.k, 2*a.k
t = time.monotonic()
ok = s.prove(n, h)
elapsed = time.monotonic() - t
if a.version.startswith('r3'):s.close()
elif a.version!='cone' and s.atom:s.atom.close()
rows=[[x,v,s.methods[x],s.fs.get(x,[]) if s.methods[x] in ('factor','heavy','pivot') else []] for x,v in sorted(s.rows.items())];data={'seedless':True,'rows':rows,'addrows':sorted(s.addrows.items())}
if use_digits:
    data['digit_cutoff'] = 90
path.write_text(json.dumps(data))
result={'version':a.version,'k':a.k,'rep':a.rep,'load_s':load,'search_s':elapsed,'discovery':bool(ok),'stats':dict(s.stats),'rows':len(rows),'rss_kib':resource.getrusage(resource.RUSAGE_SELF).ru_maxrss,'seconds_limit':a.seconds,'state_limit':a.states,'factor_timeout':a.ft,'backend':os.environ.get('IC_R3_INDEX','raw') if a.version.startswith('r3') else os.environ.get('IC_SEARCH_BACKEND','strata'),'replay_mode':a.replay,'catalogue_K':282,'status':'UNKNOWN'}
if ok:
    wp=out/(stem+'.lucas');w=witnesses(set(q for _,_,_,fs in rows for q in fs));wp.write_text(''.join(' '.join(map(str,row))+'\n' for row in w));start=time.monotonic()
    result['status']='DISCOVERY'
    if a.no_replay:
        (out/(stem+'.result.json')).write_text(json.dumps(result));print(json.dumps(result),flush=True);sys.exit(0)
    # The original R2 checker does not have the digit-bound rule.
    verifier = 'replay_r3.py' if use_digits else 'replay_opt.py'
    result['verifier'] = verifier
    try:
        with (out/(stem+'.replay.log')).open('w') as log:
            proc=subprocess.run([sys.executable,verifier,str(path),str(wp),str(n),str(h)],env={**os.environ,'IC_SCANNER':a.replay},stdout=log,stderr=subprocess.STDOUT,timeout=max(25, a.seconds))
        result['status']='VERIFIED' if proc.returncode==0 else 'REPLAY_ERROR'
    except subprocess.TimeoutExpired:result['status']='REPLAY_TIMEOUT'
    result['replay_s']=time.monotonic()-start
(out/(stem+'.result.json')).write_text(json.dumps(result));print(json.dumps(result),flush=True)
