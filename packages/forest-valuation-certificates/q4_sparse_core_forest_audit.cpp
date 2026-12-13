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
constexpr int R=3,INF=10000,CAP=2147483647,PRICE=328;
using Arr=array<int,R>;
vector<cpp_int> powers{cpp_int(1)};
const cpp_int& pow3(int j){while((int)powers.size()<=j){cpp_int n=powers.back()*3;powers.push_back(n);}return powers[j];}
cpp_int ipow(cpp_int x,int e){cpp_int z=1;while(e){if(e&1)z*=x;x*=x;e>>=1;}return z;}
int v3(cpp_int n){assert(n>0);int h=0;while(n%3==0){n/=3;h++;}return h;}
int lower(int n,int k){cpp_int rhs=ipow(n,300);int l=0,h=100*k+1;assert(pow3(100*k)>=rhs);while(h-l>1){int m=(l+h)/2;if(pow3(100*k-m)>=rhs)l=m;else h=m;}return l;}
struct Core{int n,k,l;};
vector<Core> atoms,cores;
map<int,int> costs;
map<int,Core> catalogue;
unsigned long long catstates=0;
void gen(int i,int n,int k,int l){catstates++;auto z=costs.find(n);if(z==costs.end()||k<z->second)costs[n]=k;
 for(int t=i;t<(int)atoms.size();t++){auto a=atoms[t];if(a.n>CAP/n)break;if(l+a.l<=PRICE)gen(t,n*a.n,k+a.k,l+a.l);}}
void build(){array<int,513> c,primitive;c.fill(INF);primitive.fill(INF);c[1]=1;primitive[1]=0;
 for(int n=2;n<=512;n++){for(int a=1;a<=n/2;a++)c[n]=min(c[n],c[a]+c[n-a]);for(int a=2;a*a<=n;a++)if(n%a==0)c[n]=min(c[n],c[a]+c[n/a]);}
 for(int n=1;n<=512;n++){int x=n,k=0;while(x%3==0){x/=3;k++;}primitive[x]=min(primitive[x],c[n]-3*k);}
 for(int n=2;n<=512;n++)if(primitive[n]<INF){int l=lower(n,primitive[n]);if(l<=PRICE){assert(l>=10);atoms.push_back({n,primitive[n],l});}}
 gen(0,1,0,0);
 for(auto [n,k]:costs){int l=lower(n,k);if(l<=PRICE){Core a{n,k,l};catalogue[n]=a;cores.push_back(a);}}
 cout<<"catalogue atoms="<<atoms.size()<<" generation states="<<catstates<<" cores="<<cores.size()<<"\n";
}
string code(const Arr&p,int u){vector<string> ch;for(int i=0;i<R;i++)if(p[i]==u)ch.push_back(code(p,i));sort(ch.begin(),ch.end());string s="(";for(auto&t:ch)s+=t;return s+")";}
void shapes(int i,Arr&p,map<string,Arr>&out){if(i==R){out.emplace(code(p,-1),p);return;}for(int k=-1;k<i;k++){p[i]=k;shapes(i+1,p,out);}}
struct Audit{
 Arr p,d,y,m,j{},by{},bj{};int A,G,J,cap,price,best=-1,bG=0,bJ=0;unsigned long long templates=0,states=0;
 bool leaf(int i){for(int k=i+1;k<R;k++)if(p[k]==i)return false;return true;}
 int val(int mask){array<cpp_int,R> f;cpp_int x=G*pow3(J);for(int i=R-1;i>=0;i--){f[i]=d[i];if(mask>>i&1){cpp_int z=pow3(j[i])*y[i];for(int k=i+1;k<R;k++)if(p[k]==i)z*=f[k];f[i]+=z;}if(p[i]<0)x*=f[i];}return v3(x+A);}
 void rec(int mask){states++;int h=val(mask);if(h>best){best=h;bG=G;bJ=J;by=y;bj=j;for(int i=0;i<R;i++)if(!(mask>>i&1))bj[i]=max(m[i],h+1);}
  for(int i=0;i<R;i++)if(!(mask>>i&1)&&(p[i]<0||(mask>>p[i]&1))){int path=J;for(int k=p[i];k>=0;k=p[k])path+=j[k];for(int t=m[i];t<=h-path;t++){j[i]=t;rec(mask|(1<<i));}}
 }
 void test(int P,int K){auto it=catalogue.find(P);if(it==catalogue.end())return;const auto& a=it->second;if(a.l+100*(K-a.k)>=price)return;
  Arr parity{};int z=G%2;for(int i=R-1;i>=0;i--){int a=y[i]%2;for(int k=i+1;k<R;k++)if(p[k]==i)a*=parity[k];parity[i]=(d[i]+a)%2;if(p[i]<0)z*=parity[i];}if(z!=A%2)return;
  for(int i=0;i<R;i++){m[i]=0;if(leaf(i)){int z=y[i];while(z<d[i]||z+d[i]<=512){z*=3;m[i]++;}}}
  templates++;rec(0);
 }
 void alloc(int i,int P,int K,int L){if(i==R){test(P,K);return;}for(auto a:cores){if(a.n>cap/P)break;if(L+a.l>=price)continue;y[i]=a.n;alloc(i+1,P*a.n,K+a.k,L+a.l);}}
 void run(){for(auto a:cores){if(a.n>cap)break;if(a.l>=price||((A%2)&&!(a.n%2)))continue;G=a.n;for(J=0;J<=(A==3?1:0);J++)alloc(0,G,a.k,a.l);}}
};
void print(const Arr&a){for(int x:a)cout<<x<<",";}
int main(){build();map<string,Arr> fs;Arr p;shapes(0,p,fs);cout<<"forest shapes="<<fs.size()<<"\n";
 // For q=4 total literal correction cost (outer plus inner) is at most 7.
 struct Mode{int A,cap,price;Arr d;};vector<Mode> modes;
 for(int A=1;A<=4;A++)for(int a=1;a<=4;a++)for(int b=1;b<=4;b++)for(int c=1;c<=4;c++){
  int k=A+a+b+c;if(k>7)continue;
  int cap=k==4?CAP:k==5?(1<<22)-1:k==6?4095:7;
  int price=k==4?328:k==5?229:k==6?129:30;
  modes.push_back({A,cap,price,{a,b,c}});
 }
 int totalh=-1;unsigned long long totaltemplates=0,totalstates=0;
 for(int mi=0;mi<(int)modes.size();mi++){auto M=modes[mi];unsigned long long count=0,states=0;int h=-1;
  for(auto&[key,par]:fs){Audit a;a.p=par;a.d=M.d;a.A=M.A;a.cap=M.cap;a.price=M.price;a.run();count+=a.templates;states+=a.states;h=max(h,a.best);
   cout<<"mode="<<mi<<" A="<<M.A<<" shape="<<key<<" templates="<<a.templates<<" states="<<a.states<<" h="<<a.best<<" G="<<a.bG<<" J="<<a.bJ<<" p=";print(a.p);cout<<" d=";print(a.d);cout<<" y=";print(a.by);cout<<" j=";print(a.bj);cout<<"\n";
  }totalh=max(totalh,h);totaltemplates+=count;totalstates+=states;cout<<"SUMMARY mode="<<mi<<" A="<<M.A<<" templates="<<count<<" states="<<states<<" maxh="<<h<<"\n";
 }
 cout<<"TOTAL templates="<<totaltemplates<<" states="<<totalstates<<" maxh="<<totalh<<"\n";
}
