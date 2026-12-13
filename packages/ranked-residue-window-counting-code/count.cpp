// Exact reachable sets, root-specific counts. Build with g++ -O3 count.cpp -o count
#include <algorithm>
#include <cstdint>
#include <iostream>
#include <vector>
#include <stdexcept>
using namespace std;
int main(int argc,char**argv){
 int B=argc>1?stoi(argv[1]):33; if(B<1||B>36) throw runtime_error("cap 1..36");
 vector<vector<int>> V(B+1); vector<int>E(B+1); E[1]=1; V[1]={1};
 cout<<"k,d,all,add,product\n";
 for(int b=2;b<=B;b++){
  for(int i=1;i<b;i++) E[b]=max({E[b],E[i]+E[b-i],E[i]*E[b-i]});
  vector<uint8_t> flags(E[b]+1,0);
  // exact-cost formulas suffice for at-most sets via carry of previous flags;
  // root modes can instead be recovered by combining all at-most children.
  for(int i=1;i<=b/2;i++)for(int x:V[i])for(int y:V[b-i]){flags[x+y]|=1;if(x>1&&y>1)flags[x*y]|=2;}
  // unit value belongs to unrestricted set; all non-unit values have nontrivial
  // root at some optimum and are present by padding a child budget as needed.
  V[b].push_back(1);
  for(int n=2;n<=E[b];n++)if(flags[n]) V[b].push_back(n);
  for(int d=0;d<=5;d++) if(b>=d+3&&(b-d)%3==0){int k=(b-d)/3, n0=1;for(int t=0;t<k;t++)n0*=3;
   int u=0,a=0,p=0;for(int n=n0;n<=E[b];n++){u+=(flags[n]!=0);a+=(flags[n]&1)!=0;p+=(flags[n]&2)!=0;} cout<<k<<','<<d<<','<<u<<','<<a<<','<<p<<'\n';}
 }
}
