# Exponent 141: one proper product remains for H−1

**Only the split 2·(F/2) remains for F=H−1 at the trial budget 255.** At F/2 itself, budget 253 has no surviving proper products and only the sum

    1 + 1382734697329527724549585706389407335438.

To finish F it therefore suffices to exclude **trial budget 252 on that additive child**. Exponent 141 is not yet proved. Other outer branches are not certified by finishing F alone.

Relative to the [prior eleven-pair replay](https://github.com/nazobayrak/Integer-Complexity/blob/19ffd441b9ee4f68abaafd45673c41d433789bba/dyadic-certificates/IC-141-H-minus-one-frontier/next-child-closure/README.md), this full delta checks 35 descendant bounds, 158 additive cap entries and 20,479 unordered proper-product checks. It includes and supersedes the intermediate [five-pair reduction](https://github.com/nazobayrak/Integer-Complexity/blob/00ec311ff9974c5366adf233161004fa95f183a6/dyadic-certificates/IC-141-H-minus-one-frontier/five-pair-frontier/README.md). In addition to the F/486 and F/9 children it excludes trial 249 for 460911565776509241516528568796469111812 (the F/6 additive child) and trial 246 for 153637188592169747172176189598823037270 (the independent F/18 child). Processing quotient dependency screens in increasing numerical order closes ten quotient pairs. All prime factors in the final replay are certified by the predecessor or the embedded S42 Lucas seed. The final pass uses the existing checked residue tables and cutoff bounds, not exploratory modulus tables or presumed prime factors.

## Replay

Stage the complete chain and tables as in the linked eleven-pair proof. In that same directory, name this checker replay-one-pair.js, and stage delta-second.json.

    node replay-one-pair.js 125 169
    cmp frontier-second.json /path/to/archived/frontier-second.json

The JSON records each closed quotient and the lone remaining budget. This is a scoped computational certificate, not an exact complexity value for any of these children, and no proof priority is claimed.
