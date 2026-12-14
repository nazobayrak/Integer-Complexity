# IC S23 — factor-two horizon
Base: 383f4ee503eeafe6ef9ccc175ad6fae0de12ecd5, dyadic-certificates/IC-141-R4/README.md.
X=R−3=5530938789318110898198342825557629341758; H=X/2=2765469394659055449099171412778814670879.
Exact extremal recurrence E[1]=1, E[k]=max over i=1..floor(k/2) of E[i]+E[k-i], E[i]*E[k-i]. E[257]=71835091095372118731616440160302282634086=2*3^85. At root budget 258 precisely i=1..7 satisfy E[i]+E[258-i]>=X; their E[i] are 1,2,3,4,6,9,12. Thus cap 12. Inherited R−4/R−5 bounds exclude 1 and 2. Padding by multiplication by 1 permits exact budgets.
For factor 2, C(2)=2, so need C(H)>=257. Independently regenerated exact maxima by residue for every exact leaf count through 256. D[1,1]=1, all other entries zero (unreachable). For each split i+j=k and reachable a,b update D[k,(a+b)%m] with sum of maxima and D[k,(a*b)%m] with product of maxima. Monotonicity and independent realizability of child maxima prove equality inductively. Take maximum across k<=256 at H mod m. Results (m, residue, maximum):
128 31 26654858904387048171333672240551121334047
243 1 35917545547686059365808220080151141317044
125 4 35917545547686059365808220103027933772004
169 64 39908383941873399295342466755723490352270
All exceed H: no exclusion. Mod 343 attempted but timed out, no result. These maxima are not witnesses for H itself. Factor-two pair remains open; no R−3 or exponent-141 closure.
Reproduction (Python pseudocode executable, arbitrary precision; compiled C++ boost cpp_int equivalent used for actual runs):
```python
X=(((2**141-1)//7-1)//72)-3
H=X//2
E=[0]*259
E[1]=1
for k in range(2,259):
    E[k]=max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1))
print(E[257],[(i,E[i]) for i in range(1,130) if E[i]+E[258-i]>=X])
for m in (128,243,125,169):
    d=[[0]*m for _ in range(257)]
    d[1][1]=1
    for k in range(2,257):
        for i in range(1,k//2+1):
            for a,u in enumerate(d[i]):
                if not u: continue
                for b,v in enumerate(d[k-i]):
                    if not v: continue
                    r=(a+b)%m
                    d[k][r]=max(d[k][r],u+v)
                    r=(a*b)%m
                    d[k][r]=max(d[k][r],u*v)
    r=H%m
    print(m,r,max(row[r] for row in d))
```
No factorization used. No inherited residue rows used. No Drive or shared-index edits.
