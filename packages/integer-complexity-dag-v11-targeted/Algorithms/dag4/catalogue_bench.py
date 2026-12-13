import json,subprocess,time,sys,tempfile
from pathlib import Path
HERE=Path(__file__).resolve().parent;sys.path.insert(0,str(HERE.parent))
from mixed import catalogue

def native(limit,exe):
    raw=subprocess.check_output([exe,str(limit)],text=True);reps={};atoms=[]
    for line in raw.splitlines():
        k,n,c=line.split();n,c=int(n),int(c)
        if k=='R':reps[n]=c
        else:atoms.append((n,c))
    return reps,atoms

def main():
    out=[]
    with tempfile.TemporaryDirectory() as d:
        exe=Path(d)/'cat';t=time.perf_counter();subprocess.run(['g++','-O3','-std=c++17',HERE/'catalogue4.cpp','-o',exe,'-lgmpxx','-lgmp'],check=True);compile_time=time.perf_counter()-t
        for L in map(int,sys.argv[1:] or [60,120,160]):
            t=time.perf_counter();_,p,a=catalogue(L,3,1);py=time.perf_counter()-t
            t=time.perf_counter();q,b=native(L,exe);cpp=time.perf_counter()-t
            assert p==q and a==b,(L,len(p),len(q),len(a),len(b))
            r=dict(limit=L,reps=len(p),atoms=len(a),python_seconds=py,native_seconds=cpp,ratio=py/cpp,compile_seconds=compile_time);print(r,flush=True);out.append(r)
    (HERE/'catalogue-bench.json').write_text(json.dumps(out,indent=2)+'\n')
if __name__=='__main__':main()
