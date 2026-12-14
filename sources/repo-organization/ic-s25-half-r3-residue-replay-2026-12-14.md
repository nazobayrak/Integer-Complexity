# IC-S25 follow-through: additive-root screen for (R−3)/2

Swarm Git-only verification, 2026-12-14 UTC. Let H=(R−3)/2=2765469394659055449099171412778814670879. For an additive root with at most 256 leaves, the exact cap on the numerically smaller addend is 12. The recurrence below independently checks this and the 12 smaller-child complexity values. Every larger child has budget no more than 255, so there is no use of a 256-leaf residue table for this question. A 256-leaf table evaluated at H itself is the distinct [IC-S23 study](https://github.com/nazobayrak/Integer-Complexity/blob/fe6ff55580bd68aaecd740c27ffd50286749a463/research-tracks/ic-s23/boundary.md).

The ordinary S25 chat verified the cap but its native replay could not execute. This separate replay regenerated all four full 255-leaf tables with the [pinned GMP source](https://github.com/nazobayrak/Integer-Complexity/blob/c8c0dfb98f99133d85fb090b66c80816b2fc0af4/dyadic-certificates/IC-141-R9/screen.cpp), matched their exact SHA-256 values in the [R−4 dependency chain](https://github.com/nazobayrak/Integer-Complexity/blob/383f4ee503eeafe6ef9ccc175ad6fae0de12ecd5/dyadic-certificates/IC-141-R4/README.md), and performed all 48 residue comparisons below.

**Excluded by the four residue tables:** 5, 7, 8, 9, 10, 11, 12. **Not excluded by these comparisons:** 1, 2, 3, 4, 6. The five remaining child budgets are respectively 255, 254, 253, 252, 251. A remaining pair is not a witnessed expression. In particular this does not exclude the additive root of H, its proper products, the factor-two pair at R−3, or exponent 141. Prior certified numeric descendants are not imported into this residue-only comparison.

Compile and run the linked screen.cpp as usual:
~~~sh
g++ -O3 -std=c++17 screen.cpp -lgmpxx -lgmp -o screen
for m in 125 128 169 243; do ./screen "$m" > "m$m.txt"; done
python check.py
~~~

~~~python
from pathlib import Path
from hashlib import sha256
hashes={125:'02508513eadba2818a12a3a12b14ab6b7a4e118023dc522b4aa8957d8f73f6ec',128:'05661e0896b317170ccb204054acc29e3f67541569cf4ef909c63168c5c5e6c3',169:'5a92311e8067f2427c48f627812f0262beb40257f5e9c0c8d27b4288c8f363a6',243:'4ca32c7d2398c914d6568fe0d0c9f67e702e157391ed85aa9bc542610b0a595c'}
tables={}
for m,w in hashes.items():
 p=Path(f'm{m}.txt').read_bytes();assert sha256(p).hexdigest()==w
 rows=[list(map(int,l.split())) for l in p.splitlines()]
 assert len(rows)==256 and all(len(x)==m for x in rows)
 tables[m]=rows
h=2765469394659055449099171412778814670879
C=[0,1]
for n in range(2,13):
 C.append(min([C[i]+C[n-i] for i in range(1,n)]+[C[i]+C[n//i] for i in range(2,n) if n%i==0]))
E=[0,1]
for b in range(2,256):
 E.append(max(max(E[i]+E[b-i],E[i]*E[b-i]) for i in range(1,b//2+1)))
cap=max(E[i] for i in range(1,129) if E[i]+E[256-i]>=h)
assert cap==12
for a in range(1,cap+1):
 n=h-a;b=256-C[a]
 out={m:str(D[b][n%m]) for m,D in tables.items() if D[b][n%m]<n}
 print(a,b,out)

~~~

Exact output (each reported value is an attainable cumulative residue maximum below its required target):
~~~text
1 255 {}
2 254 {}
3 253 {}
4 252 {}
5 251 {243: '2645960526553106034670625367892046686175'}
6 251 {}
7 250 {243: '2627712522921705303397034848113480846720'}
8 250 {243: '1903199193556461454312255692460792718720'}
9 250 {243: '1869001083047243787555082347986887847251'}
10 249 {125: '2660558929458226619701655449173956285619', 128: '2660558939759278080567035237688446624661', 169: '2660558929472357005781236518219664167885', 243: '1868595571855434882415669225325141939712'}
11 248 {125: '1839398766045193712377924393679436592368', 128: '1478088328480297436085956948642323868820', 169: '1795603557329831957321307146210878578264', 243: '880770308608941962805302421312111173984'}
12 249 {125: '2660559114877152915485171955238750177992', 128: '2660558932891910439982010268372748446099', 169: '2364941270629560617384888269995328490580', 243: '1323588530064266375044432367938642206208'}

~~~

No Drive interaction or edits were needed for this Git-only replay.
