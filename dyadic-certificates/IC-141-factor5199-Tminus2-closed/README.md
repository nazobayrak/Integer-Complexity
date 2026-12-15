# Factor 5199: independently certify T−2 at trial 231

Use T=(R−2)/5199=1063846660765168474360135184758151441 and N=T−2. The [previous exact reduction](https://github.com/nazobayrak/Integer-Complexity/blob/694eec5d7eb624cff3b3b607491b3fce1db2bee6/dyadic-certificates/IC-141-factor5199-Tminus2-two-roots/README.md) left only products 3 and 9, both blocked by K=N/9−1=118205184529463163817792798306461270 at trial 224. This pass eliminates that common child and certifies **C(T−2)>=232**. The exact seven K product roots at trial 224 before new work are 2,3,5,6,10,15,30. The lowest shared divisor complement K/30 has just its +1 case, with child 3940172817648772127259759943548708 at trial 213. That child needed its own five factor-root eliminations, now included and fully replayed.

The replay checks 18 new budget exclusions (15 below/at K, three up to N). All exact proper-factor censuses are supported by complete factor lists and recursive Lucas prime certificates. There is no use of probable-prime output in verification. The only inherited numerical lower bound is C(T−3)>=231 from the earlier +3 proof, and its valid consequence C(N/3−1)>=228. The independent 225 and 729 magnitude/residue tables are used only up to their generated horizons.

Consequences: the +2 case of T's trial 233 is gone; the earlier +3 case was already closed and its proper-product list was already empty. So **only T's unit sum 1+(T−1) survives** at 233. Since C(T−2)>=232, that remaining T−1 node has no unit sum at trial 232 either. Its inherited proper-product obligations still require testing. The factor-5199 root of R−2 is not closed, still 26 R−2 roots; k=141 remains open.

## Replay

Reproduce the predecessor's imported +3 certificate. From the linked previous folder copy replay.py as previous.py and take only its definitions, dropping its executed summary beginning at the literal line `def install_factorization(n):`. Save the retained prefix as old.py. Copy its seed.json and generate m225 and m729 by the previous commands at horizon 231. Then copy replay-next.py, solved.json and results.json from this folder and run:

    python replay-next.py | cmp - results.json

The previous four exact rows are replayed again before incorporating all new rows. The search/factorizer is not needed for verification.
