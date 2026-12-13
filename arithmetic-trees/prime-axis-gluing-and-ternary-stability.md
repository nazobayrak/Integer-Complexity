# The exact cost of gluing two prime-axis edits

Use the positive fibre of \(N=Mx+Ry\) from the uploaded argument. Keep the two multipliers fixed. Write \(p=2^i,\ s=3^j,\ q=ps\) with \(i,j\ge1\), and fix one witness in the joint fibre. Its original coordinates are \(qu,qv\), with \(u,v>0\). Let \(w(2^\alpha3^\beta)=2\alpha+3\beta\). At a site with fixed multiplier \(M>1\), put \(c_M(1)=0\) when the multiplier alone realizes the term, and put \(c_M(n)=C(n)\) otherwise. For a multiplier of one charge the coordinate its literal complexity, even at one, and omit the multiplier. The same results hold for the literal convention \(c_M=C\) throughout, which is the filtration in the paste.

## The interval carried by one witness

For a divisor \(d\mid q\), the birth grade in the paste's filtration is
\[
 b_d=c_M(qu/d)+c_R(qv/d)+2w(d).
\]
Define the integer discount \(D_z^M(u)=w(z)+c_M(u)-c_M(zu)\) for \(z=p,s\). It is nonnegative by multiplication, with the same assertion at an omitted unit. Direct subtraction gives
\[
 b_q-b_p=D_s^M(u)+D_s^R(v),\qquad
 b_q-b_s=D_p^M(u)+D_p^R(v).
\]
The middle homology for this witness is one-dimensional precisely at grades \(\max(b_p,b_s)\le t<b_q\). The restriction maps are inclusions on witness labels, so increasing \(t\) gives an interval of that length in persistent homology. The full vector space decomposes over the witnesses. In particular its interval lengths are exactly
\[
 \min\{D_s^M(u)+D_s^R(v),\ D_p^M(u)+D_p^R(v)\}.
\]
At a specified grade, a witness passing the binary axis passes the joint test precisely when the binary-axis slack \(t-b_p\) covers the two ternary discounts.

## A condition that forces gluing

Put \(\delta_M(n)=c_M(n)-3\log_3 n\). For a ternary scale, \(D_s^M(n)=\delta_M(n)-\delta_M(sn)\le\lfloor\delta_M(n)\rfloor\), using the growth bound and integrality. Consequently
\[
 t-b_p\ \ge\ \lfloor\delta_M(u)\rfloor+\lfloor\delta_R(v)\rfloor
 \quad\Longrightarrow\quad b_q\le t .
\]
A known formula of leaf cost \(l\) for a coordinate \(n>1\) lets one use \(l-3\log_3 n\) in this test. If both defects are below one, \(b_q=b_p\); the binary-axis budget alone suffices for that arithmetically joint witness. This applies in particular to \(n=3^\ell+1,\ \ell\ge1\): the growth bound and the displayed formula give \(C(n)=3\ell+1\) and defect strictly below one. Such coordinates may be very expensive to halve.

There is a natural exact comparison using stable integer complexity. Set \(c_{\rm st}(n)=\min_{a\ge0}(c_M(3^an)-3a)\). The quantity in the minimum is a nonincreasing sequence of integers bounded below by \(3\log_3 n\), so it stabilizes and \(c_{\rm st}(3^jn)=c_{\rm st}(n)+3j\). The result is independent of the two unit conventions. In the filtration priced with this function, \(b_q^{\rm st}=b_p^{\rm st}\) for every joint witness, so the two-axis middle homology vanishes. Returning to the original prices adds exactly \(c_M(u)-c_{\rm st}(u)+c_R(v)-c_{\rm st}(v)\) to the stable joint grade. The stable price by itself need not be realizable at the original target.

## A restriction at a least counterexample

Suppose a first mixed counterexample \(N=2^a3^b\) has saving \(e>0\), and an optimal display has the form \(M(su)+R(sv)\) with \(s=3^j>1,\ N/s>1\). At the smaller smooth target, keeping both multipliers gives \(Mu+Rv=N/s\). Its displayed cost must be at least \(w(N)-3j\). The original display costs \(w(N)-e\). Subtract the two costs to obtain
\[
 D_s^M(u)+D_s^R(v)\ge 3j+e .
\]
If a translate in the same fibre costs \(\lambda\) extra leaves at \(N\), the necessary bound at that witness becomes \(D_s^M(u)+D_s^R(v)+\lambda\ge3j+e\). In particular, for \(j=1\) and \(e=1\) at an optimal display, at least one divided coordinate must save two or more leaves compared with the standard tripling cost. For a pure dyadic target the divisor lattice has no ternary axis; this mixed-target restriction applies when \(3\mid N\).

For a general common divisor \(q=2^i3^j>1\) with \(N/q>1\), the same subtraction gives \(D_q^M(u)+D_q^R(v)+\lambda\ge 2i+3j+e\), defining the discount with the full weight \(w(q)\). Put \(\eta=2-3\log_3 2\). Expanding the discounts shows
\[
 \lambda+\delta_M(u)+\delta_R(v)
 \ge (2-2\eta)i+3j+e+\delta_M(qu)+\delta_R(qv).
\]
This gives a pure binary restriction by taking \(j=0\): at an optimal even–even witness the sum of defects of the divided coordinates must be at least \((2-2\eta)i+e\). This particular bound uses the actual integral costs, without stabilization.

## Why uniqueness alone is insufficient

Take \(M=503,\ R=45,\ N=6\cdot2^{14}\). At \(q=6\) there is the witness \((u,v)=(23,107)\): \(503\cdot23+45\cdot107=2^{14}\). At the original value all pairs are \((138+45k,642-503k)\), with \(-3\le k\le1\). Only \(k=0\) has both coordinates divisible by six, and its divided coordinates are coprime. Thus six is a maximal reachable divisor, the original interval has width five in the counting convention of the paste, and the joint witness is unique. There is also an odd–odd original representation at \(k=1\).

| \(n\) | 23 | 46 | 69 | 107 | 214 | 321 |
|---|---:|---:|---:|---:|---:|---:|
| \(C(n)\) | 11 | 12 | 14 | 16 | 18 | 18 |

The values follow by the exact recurrence \(C(1)=1\), minimizing \(C(d)+C(n-d)\) for \(1\le d\le n/2\) and \(C(d)+C(n/d)\) for divisors \(2\le d\le\sqrt n\). These give \(b_2=36,\ b_3=36,\ b_6=37\). At the fixed grade 36 the unique witness passes both axes and fails at their join. All six coordinate values exceed one. This is a counterexample to automatic gluing at a fixed filtration grade, not to the integer-complexity conjecture or a claim about a first counterexample's specific grade. In the paste's simpler \((6,6)\) example, if both multipliers are nonunits and unit products are simplified, the joint grade falls from 12 to 10.

[Uploaded group-action and poset argument](</workspace/attachments/5d0c8c71-de1f-4d53-b194-d412452800c6/Pasted text.txt>)
