# IC-20B — Symbolic mod-3 envelope, with corrected threshold

Read main's residue-envelope-IC-10F.md (blob 6887ba10e8407b949d920b77862f83c855c856af). Executed its archived Python code unchanged (plus output printing): PASS, got [82,256,730,730,2188,6562], including the modulus-two assertion. This is separate from the following proof. The earlier conjecture at K>=5 is false: four separate four-one sums multiplied give 256 with 16 leaves, residue 1, exceeding 3^5+1=244. Exact E_3(16,1)=256. No previous six certificates are invalidated.

## Theorem
For every integer K>=6, E_3(3K+1,1)=3^K+1, where E is the at-most-budget envelope for positive read-once +/* formulas on literal ones. Proof uses a finite exact induction base, not extrapolation.

Use classical growth bound V(F)<=3^(l/3) for l leaves (and M(3K)=3^K). Padding a formula by multiplication by literal 1 preserves its value, hence exact and at-most-budget envelopes coincide at a given budget.

Lemma A: if 3 does not divide V(F), then V(F)^3 <= (8/9)3^l for all l>=1. For l=1..4 the maxima among nonzero residues are 1,2,2,4, directly verified by the exact recurrence. For product roots both child values are nonzero modulo 3; apply induction to one child and classical growth to the other. For sum roots with l>=5, if smaller child has one leaf, normalized sum V/3^(l/3) <= 3^(-1/3)+3^(-l/3) < 0.7+0.17=0.87. Otherwise convexity of t -> 3^(t/3)+3^((l-t)/3) on [2,l-2] gives ratio <=3^(-2/3)+3^(-(l-2)/3)<0.49+1/3<0.87. Both are below (8/9)^(1/3)>0.9. This proves A.

Lemma B: for l>=17, if 3 does not divide V(F), then 8 V(F)^3 <= 3^(l+1). Verified exact base for l=17..32 using recurrence from IC-10F; maximum over residues 1,2 in order:
328,512,730,1024,1460,2188,2920,4376,6562,8752,13124,19684,26248,39368,59050,78736.
For l>=33, a product root has a child with >=17 leaves. Both children are nonzero mod 3, so apply B inductively to that child and unrestricted growth to the other. For a sum root with one-leaf child, normalized value <=3^(-1/3)+3^(-l/3)<0.7+3^(-11)<0.701. For both children >=2, convexity as above bounds ratio by 3^(-2/3)+3^(-(l-2)/3)<0.49+3^(-10)<0.491. Both are below (3/8)^(1/3)>0.71. Thus B holds for all l>=17.

For theorem base K=6..10, exact recurrence gives residue-1 envelopes 730,2188,6562,19684,59050, equal to 3^K+1. For K>=11, l=3K+1>=34. A product root has one child >=17; B on that child and A on the other gives V^3 <= (3/8)(8/9)3^l=3^(l-1), so V<=3^K. For a sum root with a one-leaf child, V<=1+M(l-1)=1+3^K. Otherwise normalized value <0.491<3^(-1/3) by the same convexity bound, giving V<3^K. The lower bound is the literal construction 1+3^K with K separate three-leaf sums multiplied, plus one leaf. This proves equality.

## Executed finite base replay
In addition to the archived replay, ran the following exact Python integer checks successfully:
```python
D=[{} for _ in range(33)];D[1][1]=1
for l in range(2,33):
    for i in range(1,l//2+1):
        for x in D[i].values():
            for y in D[l-i].values():
                for z in (x+y,x*y):
                    D[l][z%3]=max(D[l].get(z%3,0),z)
assert all(8*max(D[l][1],D[l][2])**3<=3**(l+1) for l in range(17,33))
for k in range(6,11):
    e=max(d.get(1,0) for d in D[1:3*k+2])
    assert e==3**k+1
```
Recurrence exactness follows by monotonicity on positive values and residue preservation at each root, as proved in IC-10F. All subsequent steps are symbolic inequalities. Lemma A small bases follow from the same table or direct enumeration. An initial attempted base including K=5 failed, correctly exposing the counterexample.

## Consequence
For a,b>=2, K=a+b>=6, N=(1+3^a)(1+3^b)>3^K+1, so the construction of 3K+2 leaves is optimal by the theorem. K=4,5 are exactly the unordered pairs (2,2),(2,3), already certified by archived replay. Thus this restricted two-factor family is proved for all a,b>=2, not inferred from finite tests. No result on arbitrary degree, exterior shifts, or publication priority. No Drive edits. Next: examine residue-envelope bounds for budget 3K+2 to see whether any degree-three parallel templates can be certified.
