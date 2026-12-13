#include <algorithm>
#include <cassert>
#include <iostream>
#include <vector>
using namespace std;
int main(){
 const int N=15625; vector<int> c(N+1,100000); c[1]=1;
 for(int n=2;n<=N;++n){
  c[n]=c[n-1]+1;
  for(int a=2;a<=n/2;++a) c[n]=min(c[n],c[a]+c[n-a]);
  for(int d=2;d*d<=n;++d) if(n%d==0) c[n]=min(c[n],c[d]+c[n/d]);
 }
 vector<long long> E(32,1); E[0]=1;E[1]=1;
 for(int l=2;l<32;++l)for(int i=1;i<l;++i) E[l]=max({E[l],E[i]+E[l-i],E[i]*E[l-i]});
 int power=1;
 for(int a=1;a<=6;++a){power*=5;int proposed=5*a-(a==6), budget=proposed-1;
  long long maxv=E[budget]; cout<<"a="<<a<<" p^a="<<power<<" E("<<budget<<")="<<maxv<<" C(p^a)="<<c[power]<<" candidates:";
  assert(maxv/power*power<=N);
  for(int n=power;n<=maxv;n+=power){cout<<' '<<n<<':'<<c[n];assert(c[n]>budget);} cout<<'\n'; assert(c[power]==proposed);
 }
 cout<<"High-valuation exclusion: k=4: 2E(19)="<<2*E[19]<<" < 3125; k=5: 2E(24)="<<2*E[24]<<" < 15625; k=6: 2E(28)="<<2*E[28]<<" < 78125\n";
 assert(2*E[19]<3125 && 2*E[24]<15625 && 2*E[28]<78125);
}
