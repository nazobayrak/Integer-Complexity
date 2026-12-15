# S60 follow-up: budget-independent mod-8 obstruction and slice synthesis

Pinned S60 results: 7937db111ed1edfba2ce037805d978bb6c36a6e0, research-tracks/ic-s60/results.json. Both envelope hits have exterior multiplier 1, spent 0, partition (4,2), and polynomial
F=(1+c*3^x*(1+3^u)*(1+3^v)*(1+3^w))*(1+3^y*(1+3^z)).
The coefficients are 2176 and 6272 and budgets 193 and 192. In fact the budget is irrelevant to exclusion: 8 divides c, so the first factor is 1 mod 8. Powers of 3 are 1 or 3 mod 8; the second factor is 3, 5 or 7 mod 8. N=3^200-2^200 is 1 mod 8. Contradiction. Modulo 4 the support contains 1, so 8 is the smallest power of two that excludes without budget constraints. This replaces the previous mod-64 computation for these exact IDs, not a new label exclusion.

General local rule: any product of blocks all identically 1 mod 8 except one block of the form 1+d*3^y*(1+3^z), with d odd, cannot equal a target 1 mod 8, since 1+3^z is 2 or 4 mod 8 and multiplication by an odd number cannot make it zero mod 8. More generally the same applies whenever the exceptional block is 1+A with v2(A)<3 and all remaining blocks are 1 mod 8. This is an exponent-independent support screen, to be applied before budget-aware residue or residue-conditioned magnitude enumeration.

Cross-reference:
- arithmetic-trees/608-six-two-exact-spare-exponent-envelope/ at 81903f0084becbf5044e8105f340c4f57fdcd419: 30 labels, 417204 placements, 1138 final placements all excluded by magnitude.
- research-tracks/ic-s60/ at 7937db111ed1edfba2ce037805d978bb6c36a6e0: 39 labels, 498836 placements, 2681 final placements, 2679 magnitude exclusions and two local residue exclusions.
- arithmetic-trees/608-eight-two-envelope/README.md: 38 labels, 555963 placements, 11 final placements all excluded by magnitude.
- arithmetic-trees/residue-conditioned-vertex-envelope/README.md: exact joint fiber method; its S60 mod-64 tests are redundant for these IDs. Preserve them as controls, not new exclusions.

Disjoint six-, seven-, eight-two subtotal: 107 labels, 1472003 placed configurations, 3830 final placements, 3828 magnitude exclusions and two residue exclusions. Conditional on inherited classification, h=0, at most eight unit additions and at most two other nonternary atoms. No claim outside these slices. Eight-two counts read from repository README, not independently replayed here. No shared index modified.

Replay: node mod8-replay.js
