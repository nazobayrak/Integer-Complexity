# IC S33 — exact ternary-family product compression

Sources: [fast envelope](../../dyadic-certificates/IC-K200-fast-envelope/README.md) at da0a69f24987c82f2c20bab2eb5be035d6475fc9; R3-plus at 9efcad6f8d1c9730bbd6fec64be1bb3c1b0de63d. Both pinned READMEs read. No replay or new residue screen performed.

N=2765469394659055449099171412778814670878, budget 255. Exact BigInt multiplication verifies supplied factorization 2*3^7*199*28447*55373*2016984102829313540027113. Primality is not needed for this restricted divisor family.

For d=2^e*3^j>1, e=0,1 and j=0,...,7, C(d)=2e+3j: explicit product upper bound and C(d)>=ceil(3 log_3 d), since 1<3 log_3 2<2. Thus split d*(N/d) is excluded iff C(N/d)>=256-2e-3j. All 15 splits are distinct proper unordered splits (d<=4374 and d^2<N).

General lemma: if d|d'|N and C(d')=C(d)+C(d'/d) for d'>d, then C(N/d)>=B+1-C(d) implies C(N/d')>=B+1-C(d'). Proof: C(N/d)<=C(d'/d)+C(N/d'), rearrange. For this family the equality holds for every strict divisibility relation. No stability assumption. Equivalently a failed-budget certificate propagates from larger quotient to smaller quotient. A certificate for smaller quotient does not imply the reverse inequality.

Exact thresholds by j=0,...,7: e=0: trivial,253,250,247,244,241,238,235; e=1:254,251,248,245,242,239,236,233.

Anchor A: C(1382734697329527724549585706389407335439)>=254 (N/2), excludes all eight even small factors. Anchor B: C(921823131553018483033057137592938223626)>=253 (N/3), excludes all fourteen small factors divisible by 3. Either implies C(460911565776509241516528568796469111813)>=251 (N/6). Both cover all 15 splits. The two anchors are incomparable under divisor propagation; no proper divisor in the family divides both 2 and 3. The trivial common divisor 1 would require the target C(N)>=256 itself, so is circular as a compression anchor. Thus two anchors are necessary and sufficient for full family coverage by this propagation alone, not necessarily for other proof methods.

Schedule B then A by potential family coverage, not measured cost. Skip separate N/6 proof after either anchor succeeds. Coverage counts refer to full family, not newly excluded members of the 86 survivors. Neither anchor newly certified here; no change to verified survivor count or exponent status. No Drive, Codex, shared index edits or external communications.
