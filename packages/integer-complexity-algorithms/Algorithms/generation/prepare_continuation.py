"""Bundle the high rows for the continuation. Must be followed by replay.
Use the per-stage high files generated at loss two through 140.
A loss of four uses two fewer required leaves on every applicable row.
The verifier recomputes the full interface from these claims.
"""
from pathlib import Path
import argparse, shutil
cli=argparse.ArgumentParser()
cli.add_argument('source',type=Path)
cli.add_argument('claims',type=Path)
cli.add_argument('out',type=Path)
cli.add_argument('losses',nargs=6,type=int)
args=cli.parse_args()
if min(args.losses)<2 or args.losses!=sorted(args.losses):
    raise ValueError('need six nondecreasing losses of at least two')
args.out.mkdir(parents=True,exist_ok=True)
with (args.out/'new-roots.txt').open('w') as out:
    for j in range(134,141):
        adj=0 if j==134 else args.losses[j-135]-2
        with (args.source/f'high{j}').open() as rows:
            for line in rows:
                n,h,*p=line.split()
                print(n,int(h)-adj,*p,file=out)
(args.out/'losses.txt').write_text(' '.join(str(n) for n in args.losses)+'\n')
shutil.copyfile(args.claims,args.out/'new.txt')
