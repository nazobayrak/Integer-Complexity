"""Build reusable exact tables and (optionally) unpack archive proposals."""
import sys,subprocess,zipfile,shutil
from pathlib import Path
from slice9 import ROOT,K,maximum,root3,catalogue
p=Path(sys.argv[1]).resolve();p.mkdir(parents=True,exist_ok=True)
subprocess.run(['g++','-O3',str(ROOT/'dag5/small4.cpp'),'-o',str(p/'small')],check=True)
with (p/'small.bin').open('wb') as f:subprocess.run([str(p/'small')],stdout=f,check=True)
with (p/'bounds').open('w') as f:
    for i in range(K+1):print(maximum(i),root3(3**i),file=f)
with (p/'catalog.dat').open('w') as f:
    for n,c in catalogue(K).items():print(n,c,file=f)
subprocess.run(['g++','-O3','-std=c++17',str(Path(__file__).with_name('native9.cpp')),'-o',str(p/'native9')],check=True)
if len(sys.argv)>2:
    with (p/'proposals.rows').open('wb') as f:
        for path in sys.argv[2:]:
            with zipfile.ZipFile(path) as z:
                for fn in ('new.txt','new-roots.txt'):
                    with z.open(fn) as src:shutil.copyfileobj(src,f)
