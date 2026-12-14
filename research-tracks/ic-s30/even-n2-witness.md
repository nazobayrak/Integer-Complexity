# IC S30 — even grounded K4 at t=6n−1
Base: c024209a2f96cc3d5701d398aaca56232ce08bea, shared-circuits/four-copy-grounded-k4-minus-one-odd-2026-12-14.md.
At n=2, D=198 is attained. Scope is the pinned complementary-port model only.

Effective lengths (2,2,2,2,3,3) in order 01,02,03,12,13,23; ports (2,3),(3,1),(1,2),(0,3),(2,0),(0,1). Ground first internal vertex on 03; all four outer signs positive (bits zero). Actual lengths (2,2,3,2,3,3). Cycle matrix W=[[2,2,2],[-3,-2,7],[3,-7,2]], determinant 198; minors include 2 and 29 (gcd 1). Thus Smith (1,1,198), and pinned tree elimination plus independent singleton unit pivots gives full-system exponent 198.
H0=(0,-22,22), v=(63,7,29), W H0=(0,198,198), Wv=(198,0,198). M=1000, r=198000, L=198, H=(63000,6978,29022,0). WH=(198000,198,198198). Use P differences w(Ha-Hb)+L on ground path, translate incoming target to zero, all modulo r. Ground correction L-(Ha-Hb) on subsequent internal vertices. All cycle parities vanish: actual length parities (0,0,1,0,1,1). Ground negative, propagate alternating signs; target partners positive. Complete every singleton with opposite sign. Target is 1+2^198 modulo 2^198000-1. All shifts taken as nonnegative residues.
Full cluster certificate (position: occurrences; T0,T1 target markers):
0:T0,c0/1
198:T1,2:2/2
56022:c0/0
22044:c0/2,0:1/3
191022:c0/3,1:1/1
114066:c1/0,3:1/3
58044:c1/1
80088:c1/2,4:1/0
51066:c1/3,0:1/2
42066:c2/0,5:1/1
184044:c2/1,1:1/3
8088:c2/2
177066:c2/3,3:1/0
12132:c3/0,4:2/2
154110:c3/1,5:2/0
176154:c3/2,2:2/1
147132:c3/3
85044:0:1/0
29022:0:1/1
49044:1:1/0
15066:1:1/2
34176:2:2/0
169176:2:2/3
121044:3:1/1
143088:3:1/2
24066:4:1/1
46110:4:1/2,4:2/0
17088:4:1/3
188088:4:2/1
181110:4:2/3
98088:5:1/0,5:2/1
64110:5:1/2
35088:5:1/3
120132:5:2/2
91110:5:2/3
Here k:j denotes internal vertex j of zero-based path k. 35 distinct positions, 15 intended pairs, 20 singletons; minimum circular gap 198 > 70 signed terms after completion (48 outer occurrences +20 singleton completions +2 target markers). No dilation needed.

Finite enumeration: all 1287 positive ordered compositions of 14 into six parts; 12 determinant-198 profiles, all cyclic. For each ground path (first internal vertex, equivalent to any internal ground position by moving the break along the same path for representative arithmetic only; no claim of exhaustive arbitrary internal placement), all 16 sign masks; 144 pass cycle parity. Zero rationally separated. For each, compute adjugate A, choose first vector v=A[:,0]+a A[:,1]+b A[:,2] with gcd(198,v entries)=1, a,b in 0..197 lexicographically. This generates entire kernel mod 198 since Smith cyclic. H0=sign(det W) A(-cycle column g). For k=0..197 use H=H0+1000 k v modulo 198000. 48 combinations have 90 successful lifts each, 96 have 99. All 144 have a successful lift. Rational collisions survive all coprime periods because multiplying rational numerators by L/det W is well-defined mod r. This statement covers first-internal grounds only; no need to exclude other grounds to establish attainment.

Replay algorithm: enumerate w recursively with remaining sum; W_ij=sum_e C_ie w_e ([a_e=j]-[b_e=j]), C rows (1,-1,0,1,0,0),(1,0,-1,0,1,0),(0,1,-1,0,0,1). For each g,s compute z_e=s_a xor s_b and p_e=((w_e+[e=g]) mod 2)*(1 xor z_e) xor ([e=g]*z_e). Require C cycle parities zero. For each candidate H construct all four occurrences at every nonground vertex, plus T0=0,T1=L; group by residue (or exact integer for rational test). Construct intended edge pairs using outgoing port a and incoming b, replacing ground outgoing by T1 and incoming by T0. Require distinct edge-pair positions and exact two-element groups there, singleton everywhere else. Counts above use this full grouping, not one collision pair. The explicit witness has all signs positive on outer ports and alternating vertex signs, so intended edge pairs cancel with target markers assigned negative sign.

No assertion for other even n, other topologies, minimum adders or ordinary integer equality. No Drive, Codex or index edits.
