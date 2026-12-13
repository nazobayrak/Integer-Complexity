"""Merge extension shards, keeping the largest demand on each input."""
import sys
from pathlib import Path
from proof.make_primes import generate
out=Path(sys.argv[1]);out.mkdir(exist_ok=True)
table={}
with (out/'new-roots.txt').open('w') as f:
    for k,entry in enumerate(sys.argv[2:],135):
        loss,file=entry.split(':')
        with open('high140' if k==140 and Path('high140').exists() else 'old/high'+str(k)) as r:
            for line in r:
                n,h,fs=line.split(' ',2)
                print(n,int(h)-int(loss),fs,end='',file=f)
        for shard in file.split(','):
          with open(shard) as r:
            for line in r:
                n,h,fs=line.split(' ',2)
                if n not in table or int(h)>table[n][0]:
                    table[n]=(int(h),fs)
with (out/'new.txt').open('w') as f:
    for n,(h,fs) in table.items(): print(n,h,fs,end='',file=f)
print('merged',len(table),flush=True)
del table
generate(out/'new-roots.txt',out/'root.lucas')
seeds=[out/'root.lucas']
for earlier in ('five','three','first'):
    path=Path(earlier)/'new.lucas'
    if out.name!=earlier and path.exists():
        seeds.append(path)
        break
generate(out/'new.txt',out/'new.lucas',*seeds)
