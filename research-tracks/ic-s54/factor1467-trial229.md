# S54: factor-1467 complement, trial 229

Pinned inputs: fb687c6d1e68c283bb526a2f7ea1e1f0219c8691, dyadic-certificates/IC-141-Rminus2-factor7/{results,ext}.json; consolidation 72bd256f04790ef2b5d797a95effd6553ca64f28, dyadic-certificates/IC-141-additive-only-consolidation/README.md.

T=X-3=790134112759730128314048975079661334534. Its recorded root 1467 has complement Y=538605393837580182899828885534874802 at budget 229. Exact small DP through 2234 yields C(1467)=21, C(1117)=22, C(2234)=24. This is the cheapest recorded complement by budget among the ten T product IDs. No new T root is excluded.

Verified full factorizations T=2*3^2*163*1117*P and Y=2*1117*P, P=241094625710644665577362974724653. Independently checked recursive Lucas witnesses for P, 598473226537459032408827, 12713455974369270349, 241352537, with complete p-1 coverage, modular exponent and gcd checks and trial division of every leaf below 10^6. Imported (not rerun) exact exclusions from ext.ver give C(Y/2)>=228, C(2P)>=210 and C(P)>=208. The three unordered proper-product IDs at Y are 2,1117,2234; costs are at least 230,232,232 respectively. All exceed 229.

Exact scalar growth recurrence E[1]=1, E[t]=max_{1<=i<t}(E[i]+E[t-i],E[i]*E[t-i]) gives smaller additive cap 4: for every smaller-cost operand with i<=114 and E[i]+E[229-i]>=Y, E[i]<=4. Ordering by value rather than cost is valid because one operand has cost <=114 and the smaller value is no greater than that operand. Exact small costs 1,2,3,4 give capacities 228,227,226,225.

Independent residue DP, at-most-budget rows through 229, produced these Boolean screens for a=1,2,3,4:
```
64 1 1 0 0
81 1 0 0 0
125 1 1 0 0
128 1 1 0 0
169 1 1 1 0
243 1 0 0 0
256 1 1 0 0
343 1 1 1 0
625 1 1 0 0
729 1 0 0 0
```
Intersection leaves exactly A ID 1 at Y (under the explicit screens and inherited exclusions, not a formula witness). The exact next blocking obligation is C(538605393837580182899828885534874801)>228. Its exploratory factorization is 3^2*353*169532701868926717941400341685513; no prime certificate for the large factor was checked here. Do not use it to exclude products. No claim of C(Y)>229, C(T)>250, X, or exponent 141. No S56 work.

## Reproduce residue screen

The DP stores exact maximum value in each residue among formulas of at most t ones, 0 for empty. Positivity makes maximum children sufficient for either operation. Carry previous row, then enumerate all budget splits and residue pairs. Pruning uses the minimum of the previous row: any operation whose upper bound is at most that minimum cannot improve any destination. Unsigned 128-bit arithmetic is sufficient: E[229]=4*3^75 < 2^128 (also follows from 3^(229/3)<2^128). No extrapolation, no imported table or hash claim. Compiled with g++ -O3 and run locally.

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;using U=__uint128_t;
U parse(string s){U n=0;for(char c:s)n=n*10+c-'0';return n;}
int main(){U Y=parse("538605393837580182899828885534874802");for(int m:{64,81,125,128,169,243,256,343,625,729}){vector<vector<U>> D(230,vector<U>(m));D[1][1]=1;for(int t=2;t<=229;t++){D[t]=D[t-1];U low=*min_element(D[t].begin(),D[t].end());for(int i=1;i*2<=t;i++){auto&A=D[i];auto&B=D[t-i];U mx=*max_element(B.begin(),B.end());for(int a=0;a<m;a++)if(A[a]){bool add=A[a]+mx>low,mul=A[a]*mx>low;if(!add&&!mul)continue;for(int b=0;b<m;b++)if(B[b]){if(add){U z=A[a]+B[b];auto&v=D[t][(a+b)%m];if(z>v)v=z;}if(mul){U z=A[a]*B[b];auto&v=D[t][(a*b)%m];if(z>v)v=z;}}}}}cout<<m;for(int a=1;a<=4;a++)cout<<' '<<(D[229-a][(Y-a)%m]>=Y-a);cout<<endl;}}
```

Small DP and scalar cap replay (Python):
```python
from math import isqrt
Y=538605393837580182899828885534874802
C=[0,1]+[999]*2233
for n in range(2,2235):
    C[n]=min(C[i]+C[n-i] for i in range(1,n//2+1))
    for i in range(2,isqrt(n)+1):
        if n%i==0: C[n]=min(C[n],C[i]+C[n//i])
assert [C[n] for n in (1467,1117,2234)]==[21,22,24]
E=[0,1]+[0]*228
for t in range(2,230):
    E[t]=max(max(E[i]+E[t-i],E[i]*E[t-i]) for i in range(1,t))
assert max(E[i] for i in range(1,115) if E[i]+E[229-i]>=Y)==4
assert E[229]<2**128
```
