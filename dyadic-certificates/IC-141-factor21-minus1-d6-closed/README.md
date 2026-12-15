# The last d=6 head in factor-21 +1 is closed

The [earlier d=6 packet](https://github.com/nazobayrak/Integer-Complexity/tree/3290b44e0cfc8da981caa86c73d64c28f8979eef/dyadic-certificates/IC-141-factor21-minus1-d6-three-closures) left just C(V)>243, where V=43896339597762784906336054171092296362. Replaying its 59 ordered exclusion rows gives no additive root and three possible smaller product IDs: 2,17,34. By the cubic-head criterion these IDs require the complementary large atom to have an additive head at budget 243−C(d). IDs 2 and 17 have empty additive head lists. ID 34 leaves one test:
```
C(Q)>231, Q=1291068811698905438421648652090949892.
```
Its complete factorization is 2²·3·4817·36791·142189·4269567710979668403377, with checked recursive Lucas certificates, no additive root, and only product IDs 2,3,6. Cubic-head regrouping again makes 2 and 3 impossible and reduces 6 to
```
C(H)>225, H=215178135283150906403608108681824981.
```
The separate exact high-shell scan does not need a factorization of H. Its candidate product IDs are 3 and 9 and its additive list is empty. Their complementary additive heads are both empty, proving C(H)>225. Thus the d=6 lane is closed.

The last factor-21 +1 branch now has at most **seven** remaining inner tests: d=2 (three), d=3 (two) and d=489 (two), from the [prior packet including S61](https://github.com/nazobayrak/Integer-Complexity/tree/9e4e56609cd45d60073b090475f2c722fff043bd/dyadic-certificates/IC-141-factor21-minus1-d2234-peer-replay). Eight outer cases remain for exponent 141; the complete verified endpoint is still 140.

## Replay

Regenerate the ten exact budget-258 residue maxima with the [prior mode-4 builder](https://github.com/nazobayrak/Integer-Complexity/blob/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers/bound4.cpp). Check the pinned checksums, and use these same table files for both replays (symlinks suffice in shell/).
```
sha256sum -c tables.sha256
python3 regroup.py verify 64,81,125,128,169,243,256,343,625,729 | cmp - regroup.json
(cd shell && node verify.js | cmp - results.json)
```
The first stage numerically replays the previous rows and both new enumerated divisor censuses; the second independently verifies the final shell row. No use of external integer factorization in the verifier.
