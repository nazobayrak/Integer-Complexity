#include <boost/multiprecision/cpp_int.hpp>
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;using U=boost::multiprecision::uint256_t;
int main(int argc,char**argv){int m=atoi(argv[1]),R=atoi(argv[2]),L=289;using V=vector<U>; vector<vector<V>> f(L+1,vector<V>(m)),g=f; f[1][1%m]={1};
auto ins=[&](V&v,U x){if(v.size()==R&&x<=v.back())return;auto it=lower_bound(v.begin(),v.end(),x,greater<U>());if(it!=v.end()&&*it==x)return;v.insert(it,x);if(v.size()>R)v.pop_back();};
for(int c=2;c<=L;c++){f[c]=f[c-1];g[c]=g[c-1];for(int i=1;i<=c/2;i++)for(int a=0;a<m;a++)for(int b=0;b<m;b++)for(U x:f[i][a])for(U y:f[c-i][b]){ins(f[c][(a+b)%m],x+y);if(x>1&&y>1){U z=x*y;ins(f[c][a*b%m],z);ins(g[c][a*b%m],z);}}}
for(int c=1;c<=L;c++)for(int a=0;a<m;a++){cout<<c<<' '<<a<<' '<<f[c][a].size();for(U x:f[c][a])cout<<' '<<x;cout<<' '<<g[c][a].size();for(U x:g[c][a])cout<<' '<<x;cout<<'\n';}}
