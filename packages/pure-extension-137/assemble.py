"""Merge extension shards, keeping the largest demand on each input."""
import sys
from pathlib import Path
from proof.make_primes import generate
out=Path(sys.argv[1]);out.mkdir(exist_ok=True)
table={}
with (out/'new-roots.txt').open('w') as f:
    for k,entry in enumerate(sys.argv[2:],135):
        loss,file=entry.split(':')
        with open('old/high'+str(k)) as r:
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
generate(out/'new.txt',out/'new.lucas',out/'root.lucas',*([Path('first/new.lucas')] if out.name!='first' and Path('first/new.lucas').exists() else []))
