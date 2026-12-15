# S54: Z=Y-1 trial 228
Parent packet 87afe709de0770776da2c2091f397204a3a70151. Z=538605393837580182899828885534874801. Independent local run, no imported complexity exclusions.

Full factorization Z=3^2*353*169532701868926717941400341685513. Recursive Lucas witnesses (p,a, complete p-1 factorization):
432632903,5,2*13^2*41*31219
1903639,3,2*3*11*28843
107388083269,2,2^2*3^2*1567*1903639
12681979493486439103934795159,7,2*11*19*653033*432632903*107388083269
169532701868926717941400341685513,5,2^3*3*557*12681979493486439103934795159

Trial divide all leaves below 10^6. For each row verify product of p-1 factors, pow(a,p-1,p)==1, gcd(pow(a,(p-1)/r,p)-1,p)==1 for each distinct r. All verified in local discovery run (factorint used for discovery only). Verify Z product and enumerate proper divisors <=sqrt(Z): 3,9,353,1059,3177. Exact C values 3,6,19,22,25; capacities 225,222,209,206,203.

Actual local C++ output (columns A=1,2,3; P=3,9,353,1059,3177):
64 A 100 P 11000
81 A 000 P 11000
125 A 100 P 11000
128 A 100 P 11000
169 A 110 P 11000
243 A 000 P 11000
256 A 100 P 11000
343 A 110 P 11000
625 A 100 P 11000
729 A 000 P 11000
Scalar cap=3. Only P IDs 3 and 9 survive; exact obligations (179535131279193394299942961844958267,225) and (59845043759731131433314320614986089,222). No claim of closure. W=(R-2)/21-1=263378037586576709438016325026553778178; gcd(W,Z)=3, W mod each surviving complement=489. No exact shared complement with W, no matched-budget reuse asserted. W factorization not needed. No S56 work.

## Replay C++ (executed locally)
Unsigned 128-bit is sufficient since E[t]<=3^(228/3)<2^128. D[t,r] stores maximum at most t, with zero for absent. Each root split uses maxima by positivity. In descending child order, both sum and product decrease monotonically, so if both are <= the minimum of the previous row no later pair can improve. The small DP covers all sums and proper products. Scalar cap follows by taking the operand of smaller cost (<=114); smaller value <= its maximum.
```cpp
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;using U=__uint128_t;
U parse(string s){U n=0;for(char c:s)n=n*10+c-'0';return n;}
int main(){U N=parse("538605393837580182899828885534874801");int B=228;vector<U>E(B+1);E[1]=1;for(int t=2;t<=B;t++)for(int i=1;i<t;i++)E[t]=max({E[t],E[i]+E[t-i],E[i]*E[t-i]});int cap=0;for(int i=1;i*2<=B;i++)if(E[i]+E[B-i]>=N)cap=max(cap,(int)E[i]);cerr<<"cap "<<cap<<endl;vector<int>C(3178,999);C[1]=1;for(int n=2;n<3178;n++){for(int a=1;a*2<=n;a++)C[n]=min(C[n],C[a]+C[n-a]);for(int a=2;a*a<=n;a++)if(n%a==0)C[n]=min(C[n],C[a]+C[n/a]);}vector<int>ids={3,9,353,1059,3177};for(auto a:ids)cerr<<a<<" cost "<<C[a]<<" complement cap "<<B-C[a]<<endl;
for(int m:{64,81,125,128,169,243,256,343,625,729}){vector<vector<U>> D(B+1,vector<U>(m));vector<vector<int>> order(B+1);D[1][1]=1;order[1]={1};for(int t=2;t<=B;t++){D[t]=D[t-1];U low=*min_element(D[t].begin(),D[t].end());for(int i=1;i*2<=t;i++){auto&A=D[i];auto&V=D[t-i];U mx=V[order[t-i][0]];for(int a:order[i]){bool add=A[a]+mx>low,mul=A[a]*mx>low;if(!add&&!mul)continue;for(int b:order[t-i]){U z=A[a]+V[b],p=A[a]*V[b];if(z<=low&&p<=low)break;if(z>D[t][(a+b)%m])D[t][(a+b)%m]=z;if(p>D[t][(a*b)%m])D[t][(a*b)%m]=p;}}}for(int r=0;r<m;r++)if(D[t][r])order[t].push_back(r);sort(order[t].begin(),order[t].end(),[&](int a,int b){return D[t][a]>D[t][b];});}cout<<m<<" A ";for(int a=1;a<=cap;a++)cout<<(D[B-C[a]][(N-a)%m]>=N-a);cout<<" P ";for(int a:ids)cout<<(D[B-C[a]][(N/a)%m]>=N/a);cout<<endl;}}
```
