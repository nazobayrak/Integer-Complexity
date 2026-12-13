"""Run the two extractors on the bundled k60 archive and independently replay each."""
from pathlib import Path
import subprocess, sys, tempfile, time, json
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from tables import write_tables
from verify import lucas

def run(cmd, cwd):
    start=time.perf_counter()
    p=subprocess.run(list(map(str,cmd)),cwd=cwd,check=True,text=True,capture_output=True)
    print(p.stdout,end='',flush=True)
    return {'seconds':round(time.perf_counter()-start,4),'stdout':p.stdout.strip()}

def main():
    k=60; src=ROOT/'examples/k60.txt'; records={}
    with tempfile.TemporaryDirectory() as tmp:
        d=Path(tmp)
        write_tables(d,2*k);lucas(ROOT/'examples/k60.lucas',d/'large.dat')
        for name,source in [('replay',ROOT/'replay.cpp'),('slice',ROOT/'dag/slice.cpp'),('search',ROOT/'dag/search.cpp'),('frontier',ROOT/'dag/frontier.cpp')]:
            subprocess.run(['g++','-O3','-std=c++17',str(source),'-o',str(d/name)],check=True)
        records['original']={'bytes':src.stat().st_size,'replay':run([d/'replay',k,0,src],d)}
        for mode in ['full','demand']:
            dst=d/(mode+'.txt')
            extract=run([d/'slice',k,src,dst,mode],d)
            records[mode]={'bytes':dst.stat().st_size,'extract':extract,'replay':run([d/'replay',k,0,dst],d)}
            (ROOT/'dag'/('k60-'+mode+'.txt')).write_bytes(dst.read_bytes())
        for mode in ['baseline','adaptive']:
            dst=d/(mode+'.txt')
            start=time.perf_counter()
            p=subprocess.run(list(map(str,[d/'search',k,src,dst,mode])),cwd=d,text=True,capture_output=True)
            print(p.stdout,end='',flush=True)
            records['search-'+mode]={'seconds':round(time.perf_counter()-start,4),'returncode':p.returncode,'stdout':p.stdout.strip()}
            if p.returncode==0:
                records['search-'+mode]['replay']=run([d/'replay',k,0,dst],d)
                (ROOT/'dag'/('k60-search-'+mode+'.txt')).write_bytes(dst.read_bytes())
            elif p.returncode!=2: raise RuntimeError(p.stderr)
        p=subprocess.run(list(map(str,[d/'frontier',k,src])),cwd=d,text=True,capture_output=True)
        print(p.stdout,end='',flush=True)
        if p.returncode not in (0,2): raise RuntimeError(p.stderr)
        records['conditional-frontier']={'returncode':p.returncode,'stdout':p.stdout.strip()}
        # Fail-closed sanity test: remove target row from the extracted proof.
        bad=d/'bad.txt'; bad.write_text('\n'.join(line for line in (d/'demand.txt').read_text().splitlines() if int(line.split()[0])!=2**k)+'\n')
        p=subprocess.run(list(map(str,[d/'replay',k,0,bad])),cwd=d,text=True,capture_output=True)
        if p.returncode==0: raise RuntimeError('missing endpoint accepted')
        records['negative-test']={'returncode':p.returncode,'stderr':p.stderr.strip()}
    print(json.dumps(records,indent=2));(ROOT/'dag/benchmark.json').write_text(json.dumps(records,indent=2)+'\n')
if __name__=='__main__':main()
