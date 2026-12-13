#include <algorithm>
#include <iostream>
#include <vector>
#include <cstdint>
using namespace std;
int main(){const int N=3000000; vector<int>C(N+1,0),sp(N+1,0);vector<long long>E(100,0);E[1]=1;E[2]=2;E[3]=3;E[4]=4;for(int i=5;i<100;i++)E[i]=min(1000000000000LL,3*E[i-3]); for(int i=2;i<=N;i++)if(!sp[i])for(int j=i;j<=N;j+=i)if(!sp[j])sp[j]=i;C[1]=1;unsigned long long checks=0; for(int n=2;n<=N;n++){int u=C[n-1]+1;vector<int>ds{1};int m=n;while(m>1){int p=sp[m],sz=ds.size(),t=1;do{m/=p;t*=p;for(int j=0;j<sz;j++)ds.push_back(ds[j]*t);}while(m%p==0);}for(int d:ds)if(d>1&&d<=n/d)u=min(u,C[d]+C[n/d]);int amax=0;for(int i=1;2*i<=u-1;i++)if(E[i]+E[u-1-i]>=n)amax=max(amax,(int)min(E[i],(long long)n/2));for(int a=1;a<=amax;a++){u=min(u,C[a]+C[n-a]);checks++;}C[n]=u;}
for(int n=2;n<=1000;n++){int exact=C[n-1]+1;for(int a=1;a<=n/2;a++)exact=min(exact,C[a]+C[n-a]);for(int a=2;a<=n/a;a++)if(n%a==0)exact=min(exact,C[a]+C[n/a]);if(exact!=C[n])return 1;}cout<<"exhaustive recurrence regression through 1000 passed\n";
for(int n=2;n<=N;n++){if(n!=2 && n!=3 && n!=4 && n!=5 && n!=6 && n!=7 && (n%2==0 || n%3==0))continue;int u=C[n-1]+1;int w=0;for(int i=1;2*i<=u-1;i++)if(E[i]+E[u-1-i]>=n)w=max(w,(int)min(E[i],(long long)n/2));for(int a=1;a<=w;a++)u=min(u,C[a]+C[n-a]);cout<<n<<" "<<C[n]<<" "<<u<<"\n";}cout<<"checked "<<checks<<" additive pairs\n";}
