"""Check the R-2 regrouping arithmetic, assuming the published exclusion lists."""
import json
from itertools import combinations_with_replacement
from pathlib import Path

here = Path(__file__).resolve().parent
N = ((2**141 - 1)//7 - 1)//72 - 2
parents = json.loads((here / "results.json").read_text())["obligations"]
merged = [json.loads(line) for line in (here / "additive-results.jsonl").read_text().splitlines()]
assert [(int(p["factor"]), p["target"], p["cap"]) for p in parents] == [
    (r["factor"], r["target"], r["cap"]) for r in merged
]
assert [r["factor"] for r in merged] == [3, 7, 21, 1733, 12131]
cost = [0, 1]
for n in range(2, 7):
    cost.append(min([cost[a]+cost[n-a] for a in range(1,n)] +
                    [cost[a]+cost[n//a] for a in range(2,n) if n%a == 0]))
assert cost[6] < 1 + cost[5]
for row in merged:
    assert row["factor"] * int(row["target"]) == N
    assert row["merged"] and row["merged"][0][0] == 1
    for j, limit in row["merged"]:
        assert cost[j] == 1 + cost[j-1] and cost[j] + limit == row["cap"]
assert [row["cap"]-1 for row in merged[:3]] == [255,252,249]
T = N//21 - 1
packet = here.parent / "IC-141-factor21-d2-plus1-forty-roots"
head = json.loads((packet / "checked.log").read_text().splitlines()[0])
U = int(head["remaining"])
assert head["remainingTrial"] == 246 and T == 2*(1+U) and 246+cost[1]+cost[2] == 249
rows = [tuple(map(int, line.split())) for line in (packet / "latest.tsv").read_text().splitlines()]
S = {d for d, lo, hi in rows if 2 <= d and d*d <= U and U%d == 0 and 1 <= lo <= hi < 246}
assert len(S) == len(rows) == 40
products = [a*b for a,b in combinations_with_replacement(S, 2) if U % (a*b) == 0]
D, M = max(S), max(products)
assert (len(products), D, M) == (581, 1489471041525416, 4015613927952521536)
assert D*M < U <= D**3
print(f"U={U}, D={D}, M={M}, {len(products)} compatible divisor pairs")
