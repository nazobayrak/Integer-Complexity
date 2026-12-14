# The budget-261 split 3+(R−3) is closed

With Q=(2^141−1)/7, R=(Q−1)/72, X=R−3, H=X/2 and F=H−1, this replay establishes **C(F)≥256, C(H)≥257, and C(R−3)≥259**. Thus the additive root 3+(R−3) is impossible for R at budget 261. **This is not a complete certificate for R or for C(2^141).**

The [last-root census](https://github.com/nazobayrak/Integer-Complexity/blob/5665fc199ec7bb40473f2e688a8377c71989c25e/dyadic-certificates/IC-141-H-minus-one-frontier/last-factor-two/last-root.md) left five proper products at trial 252 for U=1382734697329527724549585706389407335438 and no additive root. Nine additional rows replay and give C(U)≥253, exhausting all five. The complete delta beyond the eleven-pair proof checks 44 descendant bounds, 195 additive cap entries and 28,374 proper-product comparisons, with prime witnesses checked in the imported chain and the embedded S42 seed. The ultimate factor-two quotient F/2 attains a verified lower bound 254 after its only remaining unit-addition root is excluded. The final JSON gives zero surviving proper products of F at trial 255 and zero open additive dependencies. The pinned [R−3-plus checker](https://github.com/nazobayrak/Integer-Complexity/blob/9efcad6f8d1c9730bbd6fec64be1bb3c1b0de63d/dyadic-certificates/IC-141-R3-plus/README.md) already ruled out any additive root of F at that budget.

To lift the result, the same R−3-plus checker leaves only 1+F at H's budget 256 and only 2H at X's budget 258. The newly verified bounds make those two costs at least 257 and 259 respectively. Since C(3)=3, the total for the specified outer root is at least 262. This is a proof about that root, not about other additive or product roots. It uses exactly the existing tables and horizons; three exploratory tables gave byte-identical frontier JSON but are not needed.

Stage the pinned [eleven-pair predecessor](https://github.com/nazobayrak/Integer-Complexity/blob/19ffd441b9ee4f68abaafd45673c41d433789bba/dyadic-certificates/IC-141-H-minus-one-frontier/next-child-closure/README.md), with all of its predecessor inputs and table generation. Add this checker under replay-F.js and add delta-F.json. Run:

    node replay-F.js 125 169
    cmp frontier-F.json /path/to/archived/frontier-F.json

The exact frontier JSON is the last replay output. No discovery timeout or speculative factorization participates in the certificate.
