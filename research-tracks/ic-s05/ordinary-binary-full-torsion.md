# Ordinary binary full-system torsion (IC-S05)
Pinned source e3f7d4ad606cc67151e65c198e1bd435dedabfc1, shared-circuits/smith-obstructions-full-cluster-matrices-2026-12-14.md, identical blob on main. Cluster convention checked against AC-MERSENNE-005/README.md.

For odd m>=3, t=m-1, H(z)=sum_{i=0}^{m-1}(-1)^i z^i. Four separate uses with shifts 0,1,2m,2m+1 and positive copy signs give (1+z)(1+z^{2m})H=1+z^m+z^{2m}+z^{3m}. Realize helper by a signed sum tree, and outer four uses by three gates, without any other gate reuse.

Choose positive D>g with D=1 mod m, where g is the cluster gap threshold from AC-MERSENNE-005 (one may use L=2^{m+2}+3D+1 and g=bit_length(L)+1, choosing D sufficiently large). Target N=1+2^D+2^{2D}+2^{3D}. Choose arbitrarily large r=1 mod m, and d=(D+(m-1)r)/m. Substitute z=2^d modulo 2^r-1; md=D mod r. All expanded terms and target terms form exact opposite-sign pairs at residues kd, k in [0,m] union [2m,3m]. Distinct residues are separated cyclically by >g: for k=qm+s, 0<=s<m, kd mod r equals qD+sD/m+s(m-1)r/m mod r. For different s the circular separation is at least r/m-3D, and for equal s distinct q differ by at least D (assuming r>6D). Thus r/m>3D+g suffices. Each pair is a genuine separated zero cluster, not an arbitrary partition. r can exceed any fixed large-r consistency threshold. Target has ordinary nonnegative binary digits.

Complete matrix in path variables x_0,...,x_{m-1}, y_0,...,y_3: for (a,b)=(0,1),(2,3), rows x_i-x_{i-1}+y_a-y_b=0 for 1<=i<m, and x_0+y_a=A, x_{m-1}+y_b=B, where (A,B)=(0,D),(2D,3D) respectively. All 2m+2 rows included. Distinguished path variables are unimodular coordinates by the pinned theorem; other columns are zero after change. No external literals.

Set h=y_1-y_0, k=y_3-y_2. Use first chain to eliminate x_i (i>=1), leaving x_i=x_0+ih. Use two initial endpoints to eliminate y_0,y_2. Second chain then gives m-1 copies of h-k=0; use one unit pivot to eliminate k. Both final endpoints reduce to mh=D. This is integer row/column elimination, giving m+2 unit factors and one factor m, rank m+3, with remaining rows/columns zero. Rational solution exists (h=D/m); integral solution impossible. More generally for arbitrary four endpoint offsets A,B,C,E with same pair pattern and zero internal offsets, rational consistency iff B-A=E-C; integral consistency iff additionally m divides B-A. Thus exact scoped universal torsion exponent is m=t+1 for this pattern, not a bound for all four-use clusters. The ordinary target itself has a two-gate realization (1+2^D)(1+2^{2D}) by reusing the first sum twice, so this is emphatically not an adder lower bound.

Independent finite Smith check using SymPy, m=3,5,7,9,11,13,15: each returned m+2 ones and m. Replay:
```python
from sympy import Matrix, ZZ
from sympy.matrices.normalforms import smith_normal_form
for m in range(3,16,2):
 rows=[]
 for a,b in [(0,1),(2,3)]:
  for i in range(1,m):
   v=[0]*(m+4);v[i]=1;v[i-1]=-1;v[m+a]=1;v[m+b]=-1;rows.append(v)
  for i,j in [(0,a),(m-1,b)]:
   v=[0]*(m+4);v[i]=v[m+j]=1;rows.append(v)
 S=smith_normal_form(Matrix(rows),domain=ZZ)
 assert [abs(S[i,i]) for i in range(min(S.shape)) if S[i,i]]==[1]*(m+2)+[m]
```
General proof above, finite check not a substitute. Next: find an ordinary binary target with superlinear full Smith exponent in t, or prove a broader sign/support restricted bound. No Drive or shared index changes.
