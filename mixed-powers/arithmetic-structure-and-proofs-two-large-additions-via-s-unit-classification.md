# Every noncanonical smooth optimum has two additions of value at least 17

Result and the bottleneck it resolves

Normalize every value-four subtree to 2×2. If an optimal formula for 2^a3^b>1 has an addition of output ≥5, it must have at least two additions of output ≥17. This is an all-exponent structural exclusion, using the published complete S-unit classification over {2,3,5,7,11,13}. It does not assert the product-cost conjecture, all-exponent q=3 exclusion, or any new pure-power certificate. It is distinct from the existing q≤3 exclusion through a=4096, which uses a finite binary-exponent window.

Reduction from formulas to the published finite classification

Use μ(m)=Σ_{p∈S} C(p)v_p(m) for m supported on S, with μ(1)=0, and W(m)=max(1,μ(m)) for actual formula cost of a unit operand. Exact small DP gives C(p)=(2,3,5,6,8,8) in increasing prime order, and C(m)=W(m) for every m≤16. The smooth values with 5≤m≤16 are 6,8,9,12,16. Their additive-root costs are respectively 6,7,7,9,9, greater than their complexities 5,6,6,7,8. These checks use all positive additive pairs and proper factor pairs.

Flatten products at the outer root into additive-root factors (unit products cannot occur in an optimum). Each factor is smooth and optimal. If there is any noncanonical addition, some factor has an additive root of value ≥5; the small check forces that factor’s root value to exceed 16. Suppose just one gate has value >16. It is that root, say F=A+B. Within each child, flatten all outer products and stop at additive-root subtrees or literal leaves. Each stopping subtree has value at most 16, because the unique larger gate is the root F. Replacing each stopped subtree by the product of its prime atoms preserves value and cost by the small check. Thus A and B have prime support in S, and their displayed costs are W(A), W(B). The only standalone unit is the literal one.

If some p∈S divides both A and B, extract one visible p from each replacement product. Building p once outside the sum costs at most W(A)+W(B)−C(p)+[A=p]+[B=p], since the only units to restore occur when an entire operand was p. This is a strict saving unless p=2 and A=B=2, which would give F=4. Hence A and B are coprime. Since A+B=F, the three values are pairwise coprime, and F is supported on {2,3}.

Theorem A of von Känel–Matschke gives 545 solution orbits for S equal to the first six primes; the companion normalized positive-triple file supplies the representatives. Read all 545 rows. Verified pairwise coprimality, sum equality, radical and absence of duplicate triples by exact integer arithmetic. Exactly 74 rows have F supported on {2,3} and F>16. In every one, W(A)+W(B)>μ(F). The smallest gap is one, attained only at (A,B,F)=(1,63,64), with cost 13 versus 12. Thus the canonical product of twos and threes beats each possible one-large-gate display, contradicting optimality. The published computation supplies completeness; our replay verified the filtering and comparisons, not the full S-unit solving method. It matches de Weger’s earlier n≤6 classification as acknowledged in Theorem A’s discussion.

Consequence for the value-sensitive ledger

For addition outputs m≥17 the previous ledger has g(m)≥g(28): on nonternary predecessors the minimum is g(17), and on ternary predecessors the first eligible output is 28. Comparing the rational numbers 3^g(17)=3(16/17)^3 and 3^g(28)=6561/2744 proves g(17)>g(28). If q=3 counts the noncanonical additions, at least two now pay g(28); the third pays at least α=3log₃(6/5). With τ≥1, this implies binary exponent a≥21 for any such optimum, or a≥30 if it saves at least one leaf against 2a+3b. If all three gates are ≥17 the corresponding thresholds are 24 and 33. These are exact power comparisons using 3^ε=9/8. The existing cutoff-4096 computation remains stronger inside its range; the new constraints apply globally and to larger q.

Portable test: for a larger cutoff B, first check which small optimal operand values factor into allowed prime atoms at no extra cost. Then filter the complete S-unit triples for smooth sums above B. If every such triple is dominated by the canonical product, every optimum with a noncanonical addition needs at least two gates above B. The first value beyond the verified B=16 requires enlarging the prime set. Next try S including 17 and 19 and check for any ties before claiming a stronger cutoff.

von Känel and Matschke, Theorem A and the discussion of de Weger’s n≤6 result

Authors’ complete 545-row positive-triple file

Prior lane note: value-sensitive defect ledger

Project q≤3 finite-window result
