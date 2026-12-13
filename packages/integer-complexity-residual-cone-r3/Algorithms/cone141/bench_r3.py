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
from r3 import R3Search,R3Tables,R3Cover,R3Pivot
from r3_heavy import R3Heavy
p=argparse.ArgumentParser();p.add_argument('version',choices=['cone','fast','cover','pivot','r3','r3cover','r3pivot','r3heavy']);p.add_argument('k',type=int);p.add_argument('rep',type=int);p.add_argument('--seconds',type=float,default=4);p.add_argument('--states',type=int,default=30000);p.add_argument('--replay',choices=['linear','legacy','native','defect'],default='linear');p.add_argument('--no-replay',action='store_true');p.add_argument('--ft',type=float,default=.05);a=p.parse_args()
assert 1<=a.k<=140
out=Path('bench');out.mkdir(exist_ok=True);stem=f'{a.version}-{a.k}-{a.rep}';path=out/(stem+'.json');
if (out/(stem+'.result.json')).exists():raise SystemExit('benchmark result already exists; choose a new repetition ID')
t0=time.monotonic();T=(R3Tables if a.version.startswith('r3') else FastTables if a.version!='cone' else Tables)();load=time.monotonic()-t0;s=({'fast':FastSearch,'cover':CoverFirstSearch,'cone':Search,'pivot':PivotSearch,'r3':R3Search,'r3cover':R3Cover,'r3pivot':R3Pivot,'r3heavy':R3Heavy}[a.version])(T,[],a.ft,a.seconds,a.states);n=2**a.k;h=2*a.k;t=time.monotonic();ok=s.prove(n,h);elapsed=time.monotonic()-t
if a.version.startswith('r3'):s.close()
elif a.version!='cone' and s.atom:s.atom.close()
rows=[[x,v,s.methods[x],s.fs.get(x,[]) if s.methods[x] in ('factor','heavy','pivot') else []] for x,v in sorted(s.rows.items())];data={'seedless':True,'rows':rows,'addrows':sorted(s.addrows.items())};path.write_text(json.dumps(data));result={'version':a.version,'k':a.k,'rep':a.rep,'load_s':load,'search_s':elapsed,'discovery':bool(ok),'stats':dict(s.stats),'rows':len(rows),'rss_kib':resource.getrusage(resource.RUSAGE_SELF).ru_maxrss,'seconds_limit':a.seconds,'state_limit':a.states,'factor_timeout':a.ft,'backend':os.environ.get('IC_R3_INDEX','raw') if a.version.startswith('r3') else os.environ.get('IC_SEARCH_BACKEND','strata'),'replay_mode':a.replay,'catalogue_K':282,'status':'UNKNOWN'}
if ok:
    wp=out/(stem+'.lucas');w=witnesses(set(q for _,_,_,fs in rows for q in fs));wp.write_text(''.join(' '.join(map(str,row))+'\n' for row in w));start=time.monotonic()
    result['status']='DISCOVERY'
    if a.no_replay:
        (out/(stem+'.result.json')).write_text(json.dumps(result));print(json.dumps(result),flush=True);sys.exit(0)
    # Use the original linear scan semantics as the independent replay, not the search scanner.
    try:
        with (out/(stem+'.replay.log')).open('w') as log:
            proc=subprocess.run([sys.executable,'replay_opt.py',str(path),str(wp),str(n),str(h)],env={**os.environ,'IC_SCANNER':a.replay},stdout=log,stderr=subprocess.STDOUT,timeout=25)
        result['status']='VERIFIED' if proc.returncode==0 else 'REPLAY_ERROR'
    except subprocess.TimeoutExpired:result['status']='REPLAY_TIMEOUT'
    result['replay_s']=time.monotonic()-start
(out/(stem+'.result.json')).write_text(json.dumps(result));print(json.dumps(result),flush=True)
