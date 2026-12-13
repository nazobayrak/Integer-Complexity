"""Run the tests and recompute each row in a clean temporary folder."""
import hashlib
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess,sys
here=Path(__file__).resolve().parent
if sys.flags.optimize:raise SystemExit("Assertions must be enabled")
def run(script,*args,folder=here):
    return subprocess.run([sys.executable,here/script,*args],cwd=folder,check=True,
                          capture_output=False)
if __name__=='__main__':
    for row in (here/'SHA256SUMS').read_text().splitlines():
        digest,path=row.split('  ',1)
        if hashlib.sha256((here/path).read_bytes()).hexdigest()!=digest:
            raise SystemExit(f"Digest mismatch for {path}")
    print('Archive checks passed',flush=True)
    if sys.argv[1:]==['--digests-only']:sys.exit()
    run('test_bounds.py')
    for a in range(80,85):
        with TemporaryDirectory() as wd:
            run('check.py',str(a),folder=wd)
            for name in ['requests.txt','active.txt','special.tsv','regular.tsv','direct.tsv']:
                if (Path(wd)/name).read_bytes()!=(here/'results'/str(a)/name).read_bytes():
                    raise SystemExit(f'Row {a} differs in {name}')
        print('Matched row',a,flush=True)
    print('All rows passed relative to the earlier mixed and pure inputs.')
