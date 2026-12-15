# The d=3 head is closed; only d=2 +1 remains under T

The [previous packet](https://github.com/nazobayrak/Integer-Complexity/tree/8b2d483f281fdf67285306475a7b3291172dec29/dyadic-certificates/IC-141-factor21-minus1-two-more-tail-closures) reduced T/3−1 at 245 to three certified cubic-head obligations, under factor IDs 5,7,45. All three are now excluded. For factor 45, enlarge the exact small-integer table to 2,000; all 17 product IDs then lie within the range of the cubic-head test. Only its divisor 1116 has an additive descendant, the target 1748161672551285739001834096817693 at 211; the new proof excludes it. The other two obligations use complete factorizations, independently verified by recursive Lucas witnesses, and the exact same ten pinned residue tables.

Fourteen new ordered proof rows close this d=3 +1 inner test. The previously closed d=3 +2 test then implies the entire d=3 additive head is impossible. Under T the only surviving inner test is T/2−1 = 131689018793288354719008162513276889088 at trial 246. Its last certified screen has no additive roots and retains 964 product IDs. This does not yet close T, the outer factor-21 +1 obligation, or exponent 141. Certified endpoint remains k=140.

## Replay
Use all ten exact table files from the previous packet, built and verified against its hashes. That packet provides the two exact import JSONs by joining `parts/i*` and `parts/p*`; call these `i.json` and `p.json`. In this directory run:
```
python3 merge-prior.py i.json p.json
python3 verify.py verify 64,81,125,128,169,243,256,343,625,729
```
`merge-prior.py` only merges the factor and prime dictionaries and concatenates the ordered proof rows. The verifier recomputes every cited root from the certified table and replayed earlier rows. The newly published delta stores only additional factorizations/certificates and rows. No access to a search or factoring command is used in verify mode.
