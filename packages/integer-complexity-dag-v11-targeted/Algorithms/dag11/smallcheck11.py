"""Exact small-factor checks using maximum-value pruning and all products."""
from pathlib import Path
import subprocess,tempfile
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as d:
 exe=Path(d)/'small'
 subprocess.run(['g++','-O3',str(root/'dag4/small4.cpp'),'-o',str(exe)],check=True)
 C=subprocess.check_output([str(exe)])
 for a,b,L in [(722641,60273556255291525561533250606132687,226),(348031,125150181925978212640000315349110657,229)]:
  assert a*b==2**135-1
  add=min(C[j]+C[a-j] for j in range(1,a//2+1))
  print(a,'C',C[a],'C_plus',add,'other C_plus lower',L,'path lower',add+L)
  assert (C[a],add)==((42,42) if a==722641 else (40,40))
