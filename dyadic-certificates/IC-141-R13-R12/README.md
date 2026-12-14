# IC-141-R13-R12 — Two exact descendant closures
Integer Complexity Verification | 2026-12-13 17:30 Central

Let C(n) count literal ones in a read-once +,× expression for n. Put Q=(2^141−1)/7, R=(Q−1)/72=5530938789318110898198342825557629341761, U=(R−13)/4, V=(R−13)/2 and B=(R−14)/3.

**Verified in a standalone replay:** C(U)≥250, C(V)≥252, C(R−13)≥254, and C(R−12)≥255. The verifier also replays the previously proved C(B)≥250 and C(R−14)≥253, so no other packet is required.

## Replay

Download [IC-141-R13-R12-replay.js](./IC-141-R13-R12-replay.js) and run `node IC-141-R13-R12-replay.js`. No packages or integer-complexity catalogue required. SHA-256: `b66a696b962826900f81d91db83e81e8f7458230a19b22ea5b917e83af7a1da8`. The final line is `Verified C(R-13) >= 254 and C(R-12) >= 255.`

## Why the proof works

- Exact maxima E(t) at each budget bound the smaller term of a sum: if it uses i of at most t leaves, then the larger term is at least n/2, so 2E(t−i)≥n and a≤E(i). Check every such smaller value with its exact small C(a). This is an exhaustive screen, not a heuristic.
- For each modulus m and residue r, store the largest value attainable with at most t ones and that residue. A gate's output residue is determined by the children's residues, and the operations are increasing on positive values, so combining their maxima gives an exact recurrence. A target greater than the maximum for its residue is unattainable at that budget. One modulus per bound suffices; different bounds can use different moduli. Discovery found that modulus 81 alone, together with exact small costs, ordinary growth and the earlier R−14 bound, closes all four new checks below. Node replays the union {11,17,48,81}, including the older bounds.
- For each target, the replay checks its exact prime factorization and recursive Pocklington certificates with full p−1 factorizations before enumerating every proper unordered factor pair. In particular R−13=2²·17·59·61·106367·401993·528545879765189314194469, and R−12=6271·12452441·70828420779119308051149422659. GNU factor only proposed factors; none are assumed prime in the replay.
- Each row below uses only unrestricted lower bounds already certified in earlier rows. Multiplication by one is not a possibility in a minimum formula because it wastes a leaf.

| Value | Excluded budget | Additive candidates after ordinary growth | All proper unordered product pairs | Last splits after residue screening, before earlier rows |
|---|---:|---:|---:|---|
| B | 249 | 1 | 7 | none |
| R−14 | 252 | 1 | 11 | 3·B |
| U | 249 | 2 | 31 | none |
| V | 251 | 2 | 63 | 2·U |
| R−13 | 253 | 2 | 95 | 1+(R−14), 2·V, 4·U |
| R−12 | 254 | 3 | 3 | 1+(R−13), 2+(R−14) |

Two separate discovery implementations (GMP and exact fixed-width C++) agreed on the four new rows before earlier-row improvements. The standalone Node checker derives and closes the obligations without using their outputs. The analogous stronger test C(R−14)≥254 did not close: the screen at budget 253 leaves five product pairs before earlier bounds, including 3·B even after C(B)≥250. That branch alone would require C(B)≥251 or another argument.

## Scope and next step

For the outer target C_+(R)≥262, the splits 12+(R−12) and 13+(R−13) are now excluded at budget 261 because C(12)=7 and C(13)=8. This does not exclude 14+(R−14), prove C_+(R)≥262, resolve the product branch of Q−1, or change the reported pure-power endpoint k=140. Next target: try the cost-250 boundary for B and certify the remaining product pairs of R−14 at budget 253. The [R−14 packet](https://drive.google.com/open?id=1P--W5AJAx2Q_tDASxLJoy4Y6NN8UGTEl) and [v30 audit](https://drive.google.com/open?id=1GJ9cJo-PUTdx7kKefQa4p7uApFfxUv6_) give project context, not required replay dependencies.

