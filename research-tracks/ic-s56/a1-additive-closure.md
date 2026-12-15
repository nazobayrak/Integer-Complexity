# S56 A:1 — additive-root closure only

Target T=158026822551946025662809795015932266906, budget B=245.
Pinned source: 75eafebb3e3bbc028ec1e47cf27db6789d740f09, dyadic-certificates/IC-141-S56-A2-factorization-free/{README.md,proof.json,results.json,verify.js}.
That packet certifies T-1 at trial 244 and T-2 at trial 243 (imported, not re-run here). Thus current A:1 and A:2 are excluded by exact target/budget matching. No S54 work.

Independent replay below checks exact E by exhaustive root budget recurrence, smaller-addend cap 4, and fresh residue maxima through 244 (at-most budgets). For each residue, positive maxima suffice by monotonicity of + and *. Zero is an unreachable sentinel. The costs of 3 and 4 are exactly 3 and 4 by E and sums of ones. Therefore all additive roots of T are excluded conditional only on the pinned two imported proof rows. Product roots are not closed or censused by this packet. No claim of T or X-2 closure.

Run with Node.js: node a1-additive-closure.js
Expected new exclusions:
A:4 child 158026822551946025662809795015932266902 at 241, mod 8 residue 6, maximum 142334428324925703934006054272813545838.
A:3 child 158026822551946025662809795015932266903 at 242, mod 27 residue 25, maximum 138414486804106287586345868542603107328.
Both checked independently using Python and JS recurrence. Earlier 17-to-7 benchmark untouched.
