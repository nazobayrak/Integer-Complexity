# IC-20B — Third-layer parity sieve

Depends on IC-05C README blob 61f75796248b8d3f54efc13db39dba73e1a765ab. Display classification only, not optimality.

For R=2s+3, t=1,2,3 internal vertices, sum d=3-t. Terminal parity is d mod 2; internal parity is 1+d+product(child parities) mod 2 because 3^e is odd. Root product odd iff all roots odd. Independent of exponent allocation. For gcd(n,6)=1 no external terminal root is possible: its factor 2+d belongs to {2,3,4}. This eliminates h>0 for all s,J.

With h=0, denote direct terminal counts a,b,c in internal vertex order. Bottom vertices must have at least one child. Exact oddness conditions (still filter mod 3):
- t=1: d=2 at any single vertex always works; d=1 at internal and terminal iff s=1; d=1 at two distinct terminals iff s>=3.
- t=2 separate stars: sole d=1 must be at terminal of a star with >=2 terminal children.
- t=2 chain A->B: d=1 at A iff a=0; at B always; at A terminal iff a>=2; at B terminal iff b=1 or a>=1.
- t=3 separate stars: automatic.
- t=3 chain A->B and isolated C: a>=1.
- t=3 fork A->B,C: a>=1.
- t=3 chain A->B->C: a>=1 or b=0.

Proof: with d=0 an internal vertex is odd iff some child is even; with d=1 it is odd iff every child is odd; d=2 behaves like d=0. Apply bottom-up. In t=1 the decorated terminals alone are odd, so all terminals odd precisely when every one carries d=1. In t=2 a decoration at a bottom internal makes it even, while one at its sole terminal also makes it even. In the undecorated t=3 case each bottom internal is odd; for the long chain the middle is even iff b=0. These yield all listed cases. External root elimination uses coprimality, not parity alone.

Finite independent check executed in JavaScript with exact BigInt arithmetic: for each parent array [-1],[-1,-1],[-1,0],[-1,-1,-1],[-1,0,-1],[-1,0,0],[-1,0,1], enumerate s=1..6, all weak compositions of s into t+1 direct-terminal counts (last external), reject childless internal vertices; all weak compositions of 3-t into s+t labeled decorations; J=1..3 and all weak compositions of J into t exponent slots. Evaluate exact integers bottom-up. For h=0 compare table prediction with n mod 2; for h>0 assert gcd(n,6)!=1. No discrepancies. Counts by type (assignments, odd assignments including external roots, coprime-to-six assignments): (1134,240,168), (2205,630,426), (3402,927,717), (665,380,101), (1330,380,203), (1330,380,329), (2394,779,605). Counts are labeled assignments, not distinct integers. Proof does not depend on test. No independent rerun of previous IC-05C binary-root replay in this continuation.

Next: combine mod-3 recursion with parity sieve to constrain zero/nonzero exponent patterns before inversion.
