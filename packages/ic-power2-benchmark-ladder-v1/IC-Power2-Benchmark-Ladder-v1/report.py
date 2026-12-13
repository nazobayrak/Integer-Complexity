#!/usr/bin/env python3
"""Aggregate like-for-like measurements; never turn unknown into a speedup."""
import argparse,json,statistics as st
from collections import defaultdict
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('results',nargs='+',type=Path);p.add_argument('--baseline',type=int,default=20);p.add_argument('--candidate',type=int,default=26);a=p.parse_args()
groups=defaultdict(list)
for f in a.results:
 d=json.loads(f.read_text())
 # Native search measurements share identical catalogue depth and profile. Machine info is part of the key.
 for r in d['rows']:
  key=(d['spec_sha256'],d['profile']+'/'+d.get('timing','phase-limits'),json.dumps(d['settings'],sort_keys=True),d['track'],d['kind'],r['k'],d['host'],d.get('cpu'),d.get('cpu_quota'),d.get('memory_cgroup'))
  groups[key].append(r)
for key,rows in sorted(groups.items(),key=lambda i:(i[0][3],i[0][4],i[0][5],str(i[0]))):
 _,prof,_,track,kind,k,*_=key;by=defaultdict(list)
 for r in rows:by[r['version']].append(r)
 print(f'{track}/{kind}/{prof} k={k}')
 for v,rs in sorted(by.items()):
  status=','.join(r['status'] for r in rs);good=[r for r in rs if r['status']=='VERIFIED_NO'];tm=[r['wall_s'] for r in good]
  # Include all trials in success fraction; conditional median only.
  print(f'  v{v}: {len(good)}/{len(rs)} verified; {status}'+(f'; median verified wall {st.median(tm):.5f}s' if tm else ''))
 x,y=by.get(a.baseline,[]),by.get(a.candidate,[])
 if x and y and len(x)==len(y) and all(r['status']=='VERIFIED_NO' for r in x+y):
  # Warm native timing only if both share the same fixed mathematical table depth.
  if len({r.get('index_depth') for r in x+y})==1 and x[0].get('index_depth') is not None:
   v=st.median(r['wall_s'] for r in x)/st.median(r['wall_s'] for r in y)
   print(f'  matched native process speed ratio v{a.baseline}/v{a.candidate}: {v:.3f}x (n={len(x)} each)')
  else:print('  no warm speed ratio: different setup or historical adapter')
