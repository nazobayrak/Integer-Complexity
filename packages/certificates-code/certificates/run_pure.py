"""Replay all archived pure proofs in dependency order with no external theorem."""
import hashlib
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile
from run_pair import replay, names
from verify import check

here=Path(__file__).resolve().parent

def unpack(base,archive,folder,files):
    folder.mkdir()
    with zipfile.ZipFile(base/archive) as z:
        for name in files|{'SHA256SUMS'}:
            z.extract(name,folder)
    entries=(folder/'SHA256SUMS').read_text().splitlines()
    expected={n:h for h,n in (line.split() for line in entries)}
    check(set(expected)==files and len(entries)==len(files),'archive contents')
    for n in sorted(files):
        with (folder/n).open('rb') as f:
            check(hashlib.file_digest(f,'sha256').hexdigest()==expected[n],'bad digest '+n)
    print('Intact archive',archive,flush=True)

def run(base,check_only=False):
    with tempfile.TemporaryDirectory() as work:
        d=Path(work)
        ext={'new.txt','new-roots.txt','new.lucas'}
        unpack(base,'pure-proof-132.zip',d/'prior',names)
        unpack(base,'pure-extension-134.zip',d/'exact',ext)
        unpack(base,'pure-bounds-140.zip',d/'bounds',ext|{'losses.txt'})
        if check_only:
            print('Files and digests only. No mathematical claims checked.')
            return
        replay(d/'prior')
        subprocess.run([sys.executable,here/'addendum.py','--end','134',
                        '--prior',d/'prior','--folder',d/'exact'],check=True)
        subprocess.run([sys.executable,here/'addendum.py','--end','140',
                        '--continuation','--folder',d/'bounds'],check=True)
        print('All pure stages passed. Read the final loss vector for the remaining gaps.')

if __name__=='__main__':
    import argparse
    cli=argparse.ArgumentParser()
    cli.add_argument('folder',nargs='?',type=Path,default=here.parent)
    cli.add_argument('--digests-only',action='store_true')
    args=cli.parse_args()
    run(args.folder.resolve(),args.digests_only)
