# IC 09B — Bounded ternary desuspension

Inputs: integer-complexity/smooth-defect-rigidity-and-penalty-saturation.md (sections 4–5); arithmetic-trees/prime-axis-gluing-and-ternary-stability.md. Ordinary C(1)=1. All theorem targets n>1.

## Theorem
Let epsilon=2-3 log_3 2, D>=0, A=floor(2*3^(D/3)), d=ceil(log_3(A+1)), U=2^((D+3 log_3 2)/epsilon), B=d+floor(U/2), H=B floor(D/epsilon). If stable defect delta_st(n)<=D and v_3(n)>=H, then C(n)=C_st(n). No prime-support restriction.

Proof: For any optimal additive-root block a+b of defect <=D, 1<=a<=b, the identity delta(a+b)=delta(b)+C(a)-3 log_3(1+a/b) implies a<=A and delta(b)<=D+3 log_3 2. The digit inequality delta(b)>=epsilon log_2 s_3(b) gives s_3(b)<=U. For q=v_3(a+b)>=d, b mod 3^q=3^q-a, whose ternary digit sum is 2q-s_3(a-1)>=2q-2d. Hence q<=B, also trivially when q<d.

Choose k>=0 realizing stable complexity and flatten the outer product of an optimal tree for 3^k n. All factors are optimal; defects add. Zero-defect additive-root factors are exactly canonical 3 blocks. At most floor(D/epsilon) other blocks occur by the classical defect gap. Their combined ternary valuation is <=H. Thus at least v_3(n)+k-H>=k canonical 3 blocks occur. Delete k of them to realize n at cost C_st(n). The reverse inequality is definitional. QED.

Digit inequality audit: induction on optimal trees, direct cases n<=4; products use digit-sum submultiplicativity and additive defects; sums a=1,b>=3 increase defect relative to b by at least 1-3 log_3(4/3)>=epsilon and at most double digit sum; sums 2<=a<=b,b>=3 increase defect relative to sum of child defects by at least 3 log_3(6/5)>epsilon and digit sum <=2 s_3(a)s_3(b). Zero-defect additive-root characterization follows from the same sum cases and direct small cases.

## Transfer to gluing
For nonunit coordinates u,v with stable defects <=D and ternary valuations >=H, ordinary and stable joint grades coincide. More generally ordinary joint grade equals stable joint grade plus g(u)+g(v), where g=C-C_st. A budget covering this sum suffices.

## Status
Proof, not a finite check. The valuation argument is extracted from the assigned smooth-core note but does not use smoothness. The uniform threshold is conservative; no literature-priority claim. Known stabilization and computability: Altman, arXiv:1606.03635. Known stronger low-ordinary-defect stability threshold: Altman–Zelinsky (2012), doi:10.1515/integers-2012-0031. No claim of resolving mixed-power conjecture. No independent numerical replay performed. Next step: replace uniform per-block valuation bound by a defect-sensitive sum bound to sharpen H.
