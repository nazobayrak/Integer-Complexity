# S54 Dec15: exact trial 228–230 comparison and two new closures

Pinned lower-budget control: f4d5e4961134f1a7a930cf602b1a13b00fe53c2a/research-tracks/ic-s54/Z-trial228.md. Z=538605393837580182899828885534874801=9*353*Q, Q=169532701868926717941400341685513. Rechecked all five recursive Lucas certificates in that packet with full p-1 multiplicities, modular powers, gcds, and trial division of leaves <10^6; factor product verified. Exact DP C(3,9,353,1059,3177)=(3,6,19,22,25). No higher-budget exclusion imported.

## Actual replay output
Columns A=1..scalar cap (3,4,6 respectively), P=3,9,353,1059,3177. Each pair of strings is A P; columns are budgets 228,229,230.
```
64  100 11000 | 1110 11111 | 111000 11111
81  000 11000 | 1000 11000 | 111000 11111
125 100 11000 | 1110 11111 | 111100 11111
128 100 11000 | 1110 11111 | 111000 11111
169 110 11000 | 1110 11111 | 111100 11111
243 000 11000 | 1000 11000 | 111000 11111
256 100 11000 | 1110 11111 | 111000 11111
343 110 11000 | 1110 11000 | 111100 11111
625 100 11000 | 1110 11000 | 111100 11111
729 000 11000 | 0000 11000 | 100000 11110
```
No new ID at 229; at 230 new A:1, P:353, P:1059. Additional moduli 512,841,961,1024 did not remove these three.

## Two new exact closures
P:3177 at 230 fails mod729, giving C(Q)>205. Since 3Q has only proper product 3*Q, that product is impossible at 208. Scalar additive cap=2; mod64 rejects both additive roots at 208. Thus C(3Q)>208 (new row), eliminating P:1059 at Z/230. For 9Q at 211, proper products are 3*(3Q) and 9*Q, excluded by the previous two bounds. Scalar additive cap=2; mod64 rejects both additions. Thus C(9Q)>211 (new row), eliminating P:353 at Z/230.

Actual child screen output: columns 3Q at 208 (cap2), 9Q at 211 (cap2), Z-1 at 229 (cap4).
```
64  00 00 1100
81  00 00 1100
125 10 00 1110
128 00 00 1100
169 00 10 1110
243 00 00 1100
256 00 00 1100
343 00 00 1110
625 00 00 1110
729 00 00 0000
```
Remaining Z/230 IDs: A:1 -> (538605393837580182899828885534874800,229); P:3 -> (179535131279193394299942961844958267,227); P:9 -> (59845043759731131433314320614986089,224). New A:1 complement has no additive roots by mod729, but its complete factorization/product census was not verified; precise blocking obligation remains Z-1 at 229. No closure of Z/230 or X-3. No reuse of lower-budget complexity exclusion at a higher budget.

## Reproducible exact screen
This compact C++ replay uses the same recurrence as the executed local run; all rows through 230, unsigned 128-bit safe since E[230]<=3^(230/3)<2^128. Zero means absent; positivity justifies maxima. Carry previous row; sorted second child allows break when both results <= old row minimum, since neither can improve any residue. Additive cap uses smaller cost operand, hence bounds smaller value. No extrapolation.
```cpp
#include <algorithm>
#include <iostream>
#include <vector>
#include <string>
using namespace std;using U=__uint128_t;
U parse(string s){U n=0;for(char c:s)n=n*10+c-'0';return n;}
int main(){U Z=parse("538605393837580182899828885534874801");int B=230;vector<U>E(B+1);E[1]=1;for(int t=2;t<=B;t++)for(int i=1;i<t;i++)E[t]=max({E[t],E[i]+E[t-i],E[i]*E[t-i]});
vector<int>C(3178,999);C[1]=1;for(int n=2;n<=3177;n++){for(int a=1;a*2<=n;a++)C[n]=min(C[n],C[a]+C[n-a]);for(int a=2;a*a<=n;a++)if(n%a==0)C[n]=min(C[n],C[a]+C[n/a]);}
vector<int>ids={3,9,353,1059,3177};vector<U>ns={Z,Z,Z,Z/1059,Z/353,Z-1};vector<int>bs={228,229,230,208,211,229},caps;
for(int k=0;k<6;k++){int t=bs[k];U cap=0;for(int i=1;i*2<=t;i++)if(E[i]+E[t-i]>=ns[k])cap=max(cap,E[i]);caps.push_back((int)cap);cerr<<k<<" cap "<<caps.back()<<endl;}
for(int a:ids)cerr<<a<<" cost "<<C[a]<<endl;
for(int m:{64,81,125,128,169,243,256,343,625,729}){vector<vector<U>> D(B+1,vector<U>(m));vector<vector<int>> order(B+1);D[1][1]=1;order[1]={1};for(int t=2;t<=B;t++){D[t]=D[t-1];U low=*min_element(D[t].begin(),D[t].end());for(int i=1;i*2<=t;i++){auto&A=D[i];auto&V=D[t-i];U mx=V[order[t-i][0]];for(int a:order[i]){if(A[a]+mx<=low&&A[a]*mx<=low)continue;for(int b:order[t-i]){U z=A[a]+V[b],p=A[a]*V[b];if(z<=low&&p<=low)break;if(z>D[t][(a+b)%m])D[t][(a+b)%m]=z;if(p>D[t][(a*b)%m])D[t][(a*b)%m]=p;}}}for(int r=0;r<m;r++)if(D[t][r])order[t].push_back(r);sort(order[t].begin(),order[t].end(),[&](int a,int b){return D[t][a]>D[t][b];});}cout<<m;for(int k=0;k<6;k++){int t=bs[k];U n=ns[k];cout<<" | A ";for(int a=1;a<=caps[k];a++)cout<<(D[t-C[a]][(n-a)%m]>=n-a);if(k<3){cout<<" P ";for(int a:ids)cout<<(D[t-C[a]][(n/a)%m]>=n/a);}}cout<<endl;}}
```
The combined listing is a consolidation of two separately executed local runs, not separately executed as a combined file. All reported numeric outputs are from those runs.
