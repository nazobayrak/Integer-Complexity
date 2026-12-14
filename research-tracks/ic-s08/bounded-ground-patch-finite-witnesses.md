# IC-S08 bounded ground patch

Read pinned 1acadf88d57456c62030af7515f99c3be99119da and current main (head observed 51dbbfddab98426ee3df217e291e16ecb07c06a6); saturation note blob agrees.

Use dual lengths n on 01,02,03,12 and n+1 on 13,23. Label primal vertices by missing face. For each primal edge u<v, order complementary labels a,b so (u,v,a,b) is even. Use tail port a, head port b along its entire subdivision. The three ports at each core vertex are distinct by the cyclic permutation rule; internal vertices have two different ports. Replace the first internal vertex on primal edge 23 (dual 01) by ground and remove its two ports. For n>=2 this changes the facial matrix by -vv^T for v=(1,-1,0). The reduced matrix is M'=[[3n-1,1-n,-n],[1-n,3n,-n],[-n,-n,3n+1]]. Its determinant D=16n^3+8n^2-4n-1 and second minors include n(4n-1), -n(4n-2), 8n^2-1, with gcd 1. Thus Smith factors 1,1,D for every n>=2. Checked symbolic determinant/minors with SymPy. The helper has 6n-1 leaves and t=6n-2 gates, so D=(2/27)t^3+O(t^2).

Set outer sign bits (1,1,1,0), with 1 negative, and ground sign 1. Edge parity is ell_u+ell_v=1+s_a+s_b, omitting missing port. All three facial conditions hold since M'*(1,1,1)^T=(n,n+1,n+1)^T mod 2, agreeing with original facial lengths. Tree propagation yields consistent signs including positive helper terms at both target endpoints.

Set target exponents 0 on the incoming ground edge and L on the outgoing edge. Ground potential 0 is bookkeeping only. The cycle RHS is -L v. The adjugate times v is (4n^2+5n+1,-4n^2-2n,n). Thus rational consistency holds and the third copy difference -Ln/D is nonintegral for L=1000D+1. Use r=10000DL+1, coprime to D, and h3=0. Compute other h as residues of -L adj(M')v times (1-r)/D modulo r (the latter is the inverse of D). Integrate leaf potentials along edges u->v by x_v-x_u=h_a-h_b, replacing missing tail by L and missing head by 0. Take nonnegative residues of all shifts.

Exact finite checks in Python and independent BigInt JavaScript for n=2..12: build every subdivided edge using the even permutation rule above, propagate both modular potentials and signs from ground and assert equality on every revisited vertex; enumerate every helper occurrence start x_u+h_j modulo r plus target starts 0,L with negative signs; group by residue; assert every nonsingleton is exactly its designated edge pair with opposite signs, every designated pair occurs once, and every singleton is a helper term. Sort distinct starts and compute the minimum consecutive circular gap including wraparound. Both replays found gap exactly L for each n. Cancel each singleton with its own independent opposite-sign literal. This gives ordinary target 1+2^L modulo 2^r-1. Full matrix reduction has 12n-6 independent external unit pivots, 6n-1 forest unit pivots, and exactly M' as its remaining three rows. Outer tree uses 3+12n-6 gates. Gap exceeds total term count. No claim of an asymptotic separation proof.

Results [n,D,clusters,external,minimum gap]:
[2,151,32,18,151001]
[3,491,50,30,491001]
[4,1135,68,42,1135001]
[5,2179,86,54,2179001]
[6,3719,104,66,3719001]
[7,5851,122,78,5851001]
[8,8671,140,90,8671001]
[9,12275,158,102,12275001]
[10,16759,176,114,16759001]
[11,22219,194,126,22219001]
[12,28751,212,138,28751001]

Scope: finite genuine ordinary-target profiles, universal abstract port/sign/Smith result, not a minimum-adder claim. Infinite-family modular separation remains open. No Drive or index changes.