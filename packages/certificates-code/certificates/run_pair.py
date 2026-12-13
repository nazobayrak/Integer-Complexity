"""Check both pure-power certificates, starting from no previously assumed bound."""
import hashlib
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile
from verify import check

here=Path(__file__).resolve().parent
names={'base.txt','base.lucas','upper.txt','upper.lucas','upper-roots.txt'}

def replay(folder):
    lines=(folder/'SHA256SUMS').read_text().splitlines()
    expected={n:h for h,n in (line.split() for line in lines)}
    check(set(expected)==names and len(lines)==len(names),'unexpected proof files')
    for n in sorted(names):
        with (folder/n).open('rb') as src:
            check(hashlib.file_digest(src,'sha256').hexdigest()==expected[n],'bad digest '+n)
    print('All five file digests match. Starting the self-contained replay.',flush=True)
    program=[sys.executable,here/'verify.py']
    subprocess.run(program+['127',folder/'base.txt',folder/'base.lucas'],check=True)
    # The previous call gives 1..127 by padding, of which we use only 1..126.
    subprocess.run(program+['132',folder/'upper.txt',folder/'upper.lucas',
                   '--assume-through','126','--roots',folder/'upper-roots.txt'],check=True)
    print('VERIFIED C(2^k) = 2k for 1 <= k <= 132 by both stages and padding.')

if __name__=='__main__':
    arg=Path(sys.argv[1]) if len(sys.argv)>1 else here.parent/'pure-proof-132.zip'
    if arg.is_dir():
        replay(arg.resolve())
    else:
        with tempfile.TemporaryDirectory() as tmp:
            with zipfile.ZipFile(arg) as z:
                for name in names|{'SHA256SUMS'}:z.extract(name,tmp)
            replay(Path(tmp))
