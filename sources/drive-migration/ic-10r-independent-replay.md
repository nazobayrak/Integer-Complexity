# IC-10R independent replay

2026-12-13. Independent JavaScript implementation of `code/ranked_residue_audit.py` (blob ac8bef6ddd6afae112b3852f75103e12e79e1db0), executed in the tool runtime. No external data required; all inputs are generated. Full attainable sets at budgets 1..16, all ordered positive budget splits, both root flags (multiplicative root requires both operands >1); compare to distinct descending top-K cells for m=1,2,3,4,5,7,8,11,12 and K=1,2,4,8. Also project even moduli to 2 and compare. Exterior experiment uses a=6..22, 1<=A<=min(60,2^(a-1)), t=2a-1-C(A), B=2^a-A, m=2,3,4,5,7,8,11,12,16, K=8, budget table through 43. All integer arithmetic exact in JS Number (all expression values <=3^15). Compare rank 1 versus rank 8; assert rank 1 exclusion implies rank 8 exclusion.

Observed output (exact text match with archived replay log):

```
Exact exhaustive ranked cells: 10176 CRT projection cells: 1536
Exterior candidates, rank-1 excluded, rank-8 excluded: [985, 985, 985]
Extra exclusions: 0 first 20 (exponent,A,B,budget,modulus): []
```

This is an independent reimplementation and finite replay, not execution of the original Python binary or proof of the symbolic window-counting results. Window-counting companion count.cpp, verify.py and first_band.py have not been replayed in this pass; retain that Drive original. The replay-log original has one visible revision 0B-X2veHTvC4uU09naEw0VVNlYlFpWm85bjB4ODgxSUJPcjZrPQ (2026-12-13T02:11:22.381Z), exact archived blob 4184337bbaad66384584b4300f285be4f5356300. Window-counting original has one visible revision 0B-X2veHTvC4udGZadVV6ekpRSDRtNUpiZVpSWHVLZHJRQlhFPQ (2026-12-13T20:04:56.995Z), exact archived blob 1432b8b7ea4df15b918179b1df49deea418edafa.
