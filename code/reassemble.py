archives = {'pure-proof-data.zip': (2, 'ffba41eadc0f9601c754c1966eeb75774b81e7668a35f94bfcab92731897f382'), 'research-checkpoints.zip': (3, '334d2d607d7d123045996c4d218b7254f2da35e3af6af85a11626e7af256a362'), 'pure-proof-132.zip': (2, 'bf64ac48756b7fd24e60d5d76f04b730fb640e624b9742dc8a71ccaf252c54c7'), 'Integer-Complexity-Both.zip': (3, 'a8d4ce28b77fcb18b1eab88dd1e303ae6ea34ca88da302f139dd5a901f500b21')}
from pathlib import Path
from hashlib import sha256
for name,(count,digest) in archives.items():
    parts=[Path(f'{name}.part{i:02}') for i in range(1,count+1)]
    if not any(p.exists() for p in parts):
        continue
    if not all(p.exists() for p in parts):
        print('Missing parts for',name)
        continue
    h=sha256()
    for p in parts:
        with p.open('rb') as src:
            for chunk in iter(lambda:src.read(1048576),b''):
                h.update(chunk)
    if h.hexdigest()!=digest:
        raise ValueError('Checksum mismatch for '+name)
    if not Path(name).exists():
        with open(name,'xb') as dst:
            for p in parts:
                with p.open('rb') as src:
                    for chunk in iter(lambda:src.read(1048576),b''):
                        dst.write(chunk)
    if sha256(Path(name).read_bytes()).hexdigest()!=digest:
        raise ValueError('Check existing file '+name)
    print('Verified',name)

