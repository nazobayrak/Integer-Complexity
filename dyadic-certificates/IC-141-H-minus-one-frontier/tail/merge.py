import json
from pathlib import Path

primes, rows = {}, {}
for path in ("base-cert.json", "tail.json"):
    packet = json.loads(Path(path).read_text())
    for row in packet["primes"]:
        primes[row[0]] = row
    for row in packet["rows"]:
        n, bound, _ = row
        if n not in rows or bound > rows[n][1]:
            rows[n] = row
Path("cert.json").write_text(json.dumps({
    "primes": [primes[k] for k in sorted(primes, key=int)],
    "rows": [rows[k] for k in sorted(rows, key=int)],
}, separators=(",", ":")))
