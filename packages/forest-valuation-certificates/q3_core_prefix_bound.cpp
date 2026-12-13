// Sparse exact core catalogue + complete valuation frontier search, r=4.
// Compile: g++ -O3 -std=c++17 q5_sparse_core_forest_audit.cpp -o audit
#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <map>
#include <string>
#include <vector>
#include <boost/multiprecision/cpp_int.hpp>
using namespace std;using boost::multiprecision::cpp_int;
constexpr int R=2,INF=10000,PRICE=428; constexpr long long CAP=(1LL<<40)-1;
using Arr=array<int,R>;
vector<cpp_int> powers{cpp_int(1)};
const cpp_int& pow3(int j){while((int)powers.size()<=j){cpp_int n=powers.back()*3;powers.push_back(n);}return powers[j];}
cpp_int ipow(cpp_int x,int e){cpp_int z=1;while(e){if(e&1)z*=x;x*=x;e>>=1;}return z;}
int v3(cpp_int n){assert(n>0);int h=0;while(n%3==0){n/=3;h++;}return h;}
int lower(long long n,int k){cpp_int rhs=ipow(n,300);int l=0,h=100*k+1;assert(pow3(100*k)>=rhs);while(h-l>1){int m=(l+h)/2;if(pow3(100*k-m)>=rhs)l=m;else h=m;}return l;}
struct Core{long long n;int k,l;};
vector<Core> atoms,cores;
map<long long,int> costs;
map<long long,Core> catalogue;
unsigned long long catstates=0;
void gen(int i,long long n,int k,int l){catstates++;auto z=costs.find(n);if(z==costs.end()||k<z->second)costs[n]=k;
 for(int t=i;t<(int)atoms.size();t++){auto a=atoms[t];if(a.n>CAP/n)break;if(l+a.l<=PRICE)gen(t,n*a.n,k+a.k,l+a.l);}}
void build(){array<int,513> c,primitive;c.fill(INF);primitive.fill(INF);c[1]=1;primitive[1]=0;
 for(int n=2;n<=512;n++){for(int a=1;a<=n/2;a++)c[n]=min(c[n],c[a]+c[n-a]);for(int a=2;a*a<=n;a++)if(n%a==0)c[n]=min(c[n],c[a]+c[n/a]);}
 for(int n=1;n<=512;n++){int x=n,k=0;while(x%3==0){x/=3;k++;}primitive[x]=min(primitive[x],c[n]-3*k);}
 for(int n=2;n<=512;n++)if(primitive[n]<INF){int l=lower(n,primitive[n]);if(l<=PRICE){assert(l>=10);atoms.push_back({n,primitive[n],l});}}
 costs[1]=0;
 for(auto it=costs.begin();it!=costs.end();++it){auto [n,k]=*it;catstates++;int l=lower(n,k);if(l>=PRICE)continue;Core z{n,k,l};catalogue[n]=z;cores.push_back(z);
  for(auto a:atoms){if(a.n>CAP/n)break;if(l+a.l>=PRICE)continue;auto x=n*a.n;auto t=costs.find(x);if(t==costs.end()||k+a.k<t->second)costs[x]=k+a.k;}
 }
 cout<<"catalogue atoms="<<atoms.size()<<" generation states="<<catstates<<" cores="<<cores.size()<<"\n";
}
string code(const Arr&p,int u){vector<string> ch;for(int i=0;i<R;i++)if(p[i]==u)ch.push_back(code(p,i));sort(ch.begin(),ch.end());string s="(";for(auto&t:ch)s+=t;return s+")";}
void shapes(int i,Arr&p,map<string,Arr>&out){if(i==R){out.emplace(code(p,-1),p);return;}for(int k=-1;k<i;k++){p[i]=k;shapes(i+1,p,out);}}
struct Audit{
 Arr p,d,m,j{},bj{};array<long long,R> y{},by{};int A,J,price,best=-1,bJ=0;long long G,cap,bG=0;unsigned long long templates=0,states=0;
 bool leaf(int i){for(int k=i+1;k<R;k++)if(p[k]==i)return false;return true;}
 int val(int mask){array<cpp_int,R> f;cpp_int x=G*pow3(J);for(int i=R-1;i>=0;i--){f[i]=d[i];if(mask>>i&1){cpp_int z=pow3(j[i])*y[i];for(int k=i+1;k<R;k++)if(p[k]==i)z*=f[k];f[i]+=z;}if(p[i]<0)x*=f[i];}return v3(x+A);}
 void rec(int mask){states++;int h=val(mask);if(h>best){best=h;bG=G;bJ=J;by=y;bj=j;for(int i=0;i<R;i++)if(!(mask>>i&1))bj[i]=max(m[i],h+1);}
  for(int i=0;i<R;i++)if(!(mask>>i&1)&&(p[i]<0||(mask>>p[i]&1))){int path=J;for(int k=p[i];k>=0;k=p[k])path+=j[k];for(int t=m[i];t<=h-path;t++){j[i]=t;rec(mask|(1<<i));}}
 }
 void test(long long P,int K){auto it=catalogue.find(P);if(it==catalogue.end())return;const auto& a=it->second;if(a.l+100*(K-a.k)>=price)return;
  Arr parity{};int z=G%2;for(int i=R-1;i>=0;i--){int a=y[i]%2;for(int k=i+1;k<R;k++)if(p[k]==i)a*=parity[k];parity[i]=(d[i]+a)%2;if(p[i]<0)z*=parity[i];}if(z!=A%2)return;
  for(int i=0;i<R;i++){m[i]=0;if(leaf(i)){long long z=y[i];while(z<d[i]||z+d[i]<=512){z*=3;m[i]++;}}}
  templates++;rec(0);
 }
 void alloc(int i,long long P,int K,int L){if(i==R){test(P,K);return;}for(auto a:cores){if(a.n>cap/P)break;if(L+a.l>=price)continue;y[i]=a.n;alloc(i+1,P*a.n,K+a.k,L+a.l);}}
 void run(){for(auto a:cores){if(a.n>cap)break;if(a.l>=price||((A%2)&&!(a.n%2)))continue;G=a.n;for(J=0;J<=(A%3==0?1:0);J++)alloc(0,G,a.k,a.l);}}
};
template<class T>void print(const T&a){for(auto x:a)cout<<x<<",";}
int main(){build();int maxh=-1,maxb=-1;long long gh=0,gb=0;unsigned long long count=0;
 for(auto a:cores){long long G=a.n;if(G%2==0||G>CAP/4)continue;count++;int h=v3(cpp_int(G)+1);if(h>maxh){maxh=h;gh=G;}
  long long M=CAP/G;cpp_int C0=G+1, H=pow3(h);cpp_int S=C0+cpp_int(G)*(C0+H)*(M/2)+cpp_int(G)*G*M*H;int b=0;while(pow3(b+1)<=S)b++;if(b>maxb){maxb=b;gb=G;}
 }
 cout<<"G count="<<count<<" max v3(G+1)="<<maxh<<" G="<<gh<<" maximum prefix height="<<maxb<<" G="<<gb<<"\n";
}
