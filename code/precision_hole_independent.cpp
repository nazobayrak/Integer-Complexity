#include <bits/stdc++.h>
using namespace std; using ll=long long;
vector<ll>E(100); vector<int>C(5001,100); unordered_map<ll,int>lo; long long calls=0; bool can(ll n,int l){calls++; if(n<=5000)return C[n]<=l; if(l<1||E[l]<n)return false;auto it=lo.find(n);if(it!=lo.end()&&it->second>=l)return false;
// additive: smaller budget a, all values x affordable at a (bounded by E[a]); other child needs n-x.
for(int a=1;a<=l/2;a++){int b=l-a;if(E[a]+E[b]<n)continue;for(ll x=max(1LL,n-E[b]);x<=E[a]&&x<n;x++){if(can(x,a)&&can(n-x,b))return true;}}
for(ll a=2;a<=n/a;a++)if(n%a==0){ll b=n/a; int la=lower_bound(E.begin()+1,E.end(),a)-E.begin(),lb=lower_bound(E.begin()+1,E.end(),b)-E.begin();for(int k=la;k<=l-lb;k++)if(can(a,k)&&can(b,l-k))return true;}
lo[n]=max(lo[n],l);return false;}
int main(int argc,char**argv){E[1]=1;for(int l=2;l<100;l++)for(int a=1;a<l;a++)E[l]=max({E[l],E[a]+E[l-a],E[a]*E[l-a]});C[1]=1;for(int n=2;n<=5000;n++){for(int a=1;a<=n/2;a++)C[n]=min(C[n],C[a]+C[n-a]);for(int a=2;a<=n/a;a++)if(n%a==0)C[n]=min(C[n],C[a]+C[n/a]);}ll M=atoll(argv[1]);int L=atoi(argv[2]);for(ll n=M;n<=E[L];n+=M){bool b=can(n,L);cout<<n<<" feasible "<<b<<" calls "<<calls<<" memo "<<lo.size()<<endl;if(b)return 1;}cout<<"HOLE certified "<<M<<" "<<L<<endl;}

