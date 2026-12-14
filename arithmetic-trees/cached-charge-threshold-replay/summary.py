import json,statistics as S
v=[json.loads(x) for x in open('metrics.jsonl')]
modes=['baseline','threshold','threshold-hoist']
out={}
for b in (607,608):
    w=[x for x in v if x['B']==b]
    assert len(w)==9 and len({json.dumps(x['matched'],sort_keys=True) for x in w})==1
    out[b]={}
    for m in modes:
        x=[t for t in w if t['mode']==m]
        out[b][m]={'times_ms_median':{k:round(S.median([t['times'][k] for t in x]),2) for k in x[0]['times']},'rssKiB_median':S.median(t['rssKiB'] for t in x),'ops':x[0]['op'],'matched':x[0]['matched']}
        assert len({json.dumps(t['op'],sort_keys=True) for t in x})==1
print(json.dumps(out,sort_keys=True,indent=2))
