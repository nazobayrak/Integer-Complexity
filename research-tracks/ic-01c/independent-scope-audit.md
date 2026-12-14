# Independent scope audit

Inputs on main: necessary-conditions-at-the-least-binary-counterexample.md (blob 879dcdff7d5d0b11372f2401ca3101f58b6a88a7), intersections/atom-degree-betti.md (blob d22807a7e9fd57cbd70365943f651bfafbfa0a03). Supporting mixed-saving-budget and q3-low-triple-locking-and-4096-window were read. The existing documents correctly restrict the four-addition conclusion to the finite window; do not import it globally.

Let 2^k be the least dyadic failure, saving s>=1. Normalize fours to products of twos, compress twos and threes. Let U,V,Z be atom counts and residual leaves, q the number of additions of output >=5, d the binary polynomial degree. Put epsilon=2-3 log_3 2, c=1-3 log_3(5/4).
The normalized ledger gives epsilon U+cq<=epsilon k-s: product defects add; canonical atom defects are epsilon and zero; a unit addition of output >=5 costs at least c in defect relative to its nonunit child; a nonunit addition of output >=5 costs at least 3 log_3(6/5)>c relative to both children. No unit products occur in an optimum.
Define D=ceil((s+cq)/epsilon), J=ceil((s+D)/3). Then U<=k-D and d<=U+V=(2k-s+U-Z)/3<=k-J after integer rounding. D>k excludes the stratum. Using the existing constant-token extraction and Betti lemma, beta>=k+2^J-J when J<=k. This is a global q-parametrized version of the finite-window bound, not a new proof of the extraction lemma.

Independent q=1 exclusion: minimality forces additive root. Both children are products of canonical atoms or literal units, hence 2^a3^b and 2^u3^v. Opposite parity impossible. Both even: remove one displayed two from each child, restoring a literal unit if the child was exactly two; each removal saves at least one leaf. This constructs 2^(k-1) with <=2k-s-2 leaves, contradicting minimality. Both odd: min(b,v)=0 by mod 3, so 2^k=1+3^m, whose valuation is 1 or 2 by mod 8 (including m=0). But k>=10 by the growth bound. q=0 impossible by unique factorization. Thus q>=2 globally by this independent proof; q=2,3 are excluded within k<=4096 by the existing computer-assisted theorem, not replayed here. This is not a claim that other global exclusions in the archive are false or absent.

Exact small check for s=1: q=2,3,4,5 gives D=17,21,24,28 and J=6,8,9,10. Replay using Python standard library:
```python
for q, expected in [(2,17),(3,21),(4,24),(5,28)]:
    d=0
    while 9**d*125**q < 3*192**q*8**d:
        d+=1
    assert d==expected
    print(q,d,(1+d+2)//3)
```
The integer comparisons were independently executed in JavaScript BigInt; the Python equivalent is supplied for replay. No large certificate was rerun. No priority claim. Next: audit whether the archive's separate global q=2 exclusion has all its hypotheses at a least dyadic failure, before using q>=3 globally.
