# IC S21 — Singular periods for one competitive grounded K4 profile

Base: f7846d49a4a79c4681e5bd32c840f82081afd6c1, shared-circuits/four-copy-parity-grounded-k4-minus-three-2026-12-14.md.

Take even n>=2, offsets (-1,0,0,0,0,1), ground first internal vertex on 01, outer bits (0,1,0,0). Effective weights (n-1,n,n,n,n,n+1); actual ground path length n. With the source port and cycle conventions the path parity vector is (0,0,0,0,0,0): on 01 ports 2,3 agree and actual length even; on 23 ports 0,1 differ; other paths have even length. Thus signs are feasible. There are 6n+1 edges and 6n-3 helper gates in the source topology, not a realized separated circuit.

W = [[n,n,n-1],[-n,-n,3n-1],[n+1,-3n-1,n]], b=(-1,-1,0)^T, W h=b L.
D=4n(2n-1)(2n+1)=16n^3-4n, exceeding even benchmark by n-1.
adj W = [[8n^2-1,-4n^2+2n+1,4n^2-2n],[4n^2+2n-1,1,-4n^2+2n],[4n^2+2n,4n^2+2n,0]].
The middle entry is 1, hence Delta_2=1 and Smith factors (1,1,D). These identities can be checked by multiplication W adj W=D I.

Core 0 ports 0 and 1 are distinct intended representatives (no incoming paths and each port occurs at most once in the outgoing path pairings; neither is paired to the other). Their coordinate difference c h, c=(1,-1,0), is independent of translation and ground position. Rational solution h=(-1,-1,-2)^T L/(4n-2). Directly c W^-1=(1,-1,2)/(4n+2), so c is NOT in integral row span, but (4n+2)c=(1,-1,2)W and (1,-1,2)b=0. The exact order of c in the row quotient is 4n+2.

For any positive period r put d=gcd(r,D). Let v=adj(W)e_2 (second column); its second coordinate is 1. Wv=D e_2. The kernel modulo r consists exactly of k(r/d)v, 0<=k<d: these d distinct elements exhaust the kernel by Smith factors. In fact e_2 generates the cokernel since v has a unit coordinate, so solvability is equivalent to d dividing every coordinate of adj(W)b L, equivalently d | 2n(2n+1)L. Proof: adj maps the cokernel injectively into (Z/D)^3, since adj y=D z implies y=W z; modulo r, the Smith form gives the corresponding divisibility by d, or use the primitive generator e_2 and express b in that cyclic quotient. In particular for L=(4n-2)m there is an explicit integral particular solution h0=(-m,-m,-2m). All solutions are h0+k(r/d)v. Their collision displacement is k(r/d)*[-2n(2n-1)] modulo r. It vanishes iff d divides k*2n(2n-1). Thus exactly gcd(d,2n(2n-1)) of the d solutions retain this collision for these spacings.

Explicit exclusion: n=4, D=1008, W=[[4,4,3],[-4,-4,11],[5,-13,4]], v=(-55,1,72), cW^-1=(1,-1,2)/18. For every r=7q with gcd(q,144)=1 (q positive), gcd(r,D) is 7 or 49? D=7*144, so exactly 7; gcd(r,18)=1. The row identity 18 c h=0 mod r forces c h=0 for EVERY feasible spacing L, not only multiples of 14. Consequently no separated positive binary target 1+2^L (0<L<r) exists in this profile at these periods. Nonvacuous example r=707, L=70, h0=(-5,-5,-10), kernel k*101*(-55,1,72), k=0,...,6. All seven solutions collide at core 0. (707=7*101.) This excludes even arbitrarily large periods in the specified subfamily.

Contrast: r=1008, L=14, h0=(-1,-1,-2), k=1 gives h=(-56,0,70) mod r and c h=-56 !=0 mod r. This removes this particular coincidence only. No all-cluster separation, singleton completion, or realized circuit is claimed for this example.

Scope: one competitive cyclic profile, one explicit infinite period subfamily excluded, and a separate example of a lifted collision. No full even-n bound. Algebra was independently computed with exact SymPy matrix arithmetic; the topology and interpretation of distinct intended representatives are inherited from the pinned source. No Drive, Codex, index or external communication changes.
