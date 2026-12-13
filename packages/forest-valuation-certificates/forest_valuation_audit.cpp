// Exact finite valuation maximization for a bounded correction-forest template.
// Uses only integer arithmetic. Compile: g++ -O3 -std=c++17 forest_valuation_audit.cpp -o forest_valuation_audit
#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <vector>
#include <boost/multiprecision/cpp_int.hpp>
using namespace std;
using boost::multiprecision::cpp_int;
#ifndef FOREST_R
#define FOREST_R 5
#endif
constexpr int R=FOREST_R;
using Arr=array<int,R>;
struct Forest {Arr p; string key;};
string code(const Arr&p,int u){vector<string> ch;for(int i=0;i<R;i++)if(p[i]==u)ch.push_back(code(p,i));sort(ch.begin(),ch.end());string s="(";for(auto&t:ch)s+=t;return s+")";}
void shapes(int i,Arr&p,map<string,Arr>&out){if(i==R){out.emplace(code(p,-1),p);return;}for(int k=-1;k<i;k++){p[i]=k;shapes(i+1,p,out);}}
vector<cpp_int> powers{cpp_int(1)};
const cpp_int& pow3(int j){while((int)powers.size()<=j){cpp_int n=powers.back()*3;powers.push_back(n);}return powers[j];}
int v3(cpp_int n){assert(n>0);int h=0;while(n%3==0){n/=3;h++;}return h;}
constexpr int MAXP=4095, INF=10000;
array<int,MAXP+1> core;
array<array<int,MAXP+1>,4> limit;
cpp_int ipow(cpp_int x,int e){cpp_int z=1;while(e){if(e&1)z*=x;x*=x;e>>=1;}return z;}
void build_core(){
 array<int,513> c; c.fill(INF);c[1]=1;
 for(int n=2;n<=512;n++){
  for(int a=1;a<=n/2;a++)c[n]=min(c[n],c[a]+c[n-a]);
  for(int a=2;a*a<=n;a++)if(n%a==0)c[n]=min(c[n],c[a]+c[n/a]);
 }
 array<int,513> primitive;primitive.fill(INF);primitive[1]=0;
 for(int n=1;n<=512;n++){int x=n,k=0;while(x%3==0){x/=3;k++;}primitive[x]=min(primitive[x],c[n]-3*k);}
 core.fill(INF);core[1]=0;
 for(int n=2;n<=MAXP;n++)if(n%3){for(int f=2;f<=min(n,512);f++)if(n%f==0&&primitive[f]<INF)core[n]=min(core[n],primitive[f]+core[n/f]);}
 int prices[]={129,29,30,30};
 for(int mode=0;mode<4;mode++)for(int n=1;n<=MAXP;n++){
  // delta_core < prices[mode]/100; equivalent to 3^(100K-price)<n^300.
  cpp_int rhs=ipow(n,300);int k=0;
  while(100*(k+1)<=prices[mode] || ipow(3,100*(k+1)-prices[mode])<rhs) k++;
  limit[mode][n]=k;
 }
}
struct Audit {
 Arr p,d,y,m,j{},best_y{},best_j{}; int A,G=1,cap,mode,best=-1,best_G=0; bool use_core=true; unsigned long long templates=0,states=0;
 bool leaf(int i){for(int k=i+1;k<R;k++)if(p[k]==i)return false;return true;}
 int v(int mask){array<cpp_int,R> f;cpp_int x=G;for(int i=R-1;i>=0;i--){f[i]=d[i];if(mask>>i&1){cpp_int z=pow3(j[i])*y[i];for(int k=i+1;k<R;k++)if(p[k]==i)z*=f[k];f[i]+=z;}if(p[i]<0)x*=f[i];}return v3(x+A);}
 void rec(int mask){states++;int h=v(mask);if(h>best){best=h;best_G=G;best_y=y;best_j=j;for(int i=0;i<R;i++)if(!(mask>>i&1))best_j[i]=max(m[i],h+1);}
  for(int i=0;i<R;i++)if(!(mask>>i&1)&&(p[i]<0||(mask>>p[i]&1))){int path=0;for(int k=p[i];k>=0;k=p[k])path+=j[k];for(int t=m[i];t<=h-path;t++){j[i]=t;rec(mask|(1<<i));}}
 }
 void test(){
  if(use_core){int P=G,K=core[G];for(int i=0;i<R;i++){P*=y[i];K+=core[y[i]];}if(K>limit[mode][P])return;}
  // Full-assignment parity is independent of exponents.
  Arr parity{};int z=G%2;for(int i=R-1;i>=0;i--){int a=y[i]%2;for(int k=i+1;k<R;k++)if(p[k]==i)a*=parity[k];parity[i]=(d[i]+a)%2;if(p[i]<0)z*=parity[i];}if(z!=A%2)return;
  for(int i=0;i<R;i++){m[i]=0;if(leaf(i)){int z=y[i];while(z<d[i]||z+d[i]<=512){z*=3;m[i]++;}}}
  templates++;rec(0);
 }
 void alloc(int i,int budget){if(i==R){test();return;}for(int v=1;v<=budget;v++)if(v%3&&(!use_core||core[v]<INF)){y[i]=v;alloc(i+1,budget/v);}}
 void run(){for(G=1;G<=cap;G++)if(G%3&&(!(A%2)||G%2))alloc(0,cap/G);}
};
void print(const Arr&a){for(int x:a)cout<<x<<",";}
int main(int argc,char**argv){bool use_core=argc==1;build_core();map<string,Arr> fs;Arr p;shapes(0,p,fs);cout<<"forest shapes "<<fs.size()<<" core price filter="<<use_core<<"\n";
 for(int mode=(R==6?3:0);mode<(R==6?4:3);mode++){unsigned long long count=0,states=0;int maxh=-1;
  for(auto&[key,par]:fs){int Dcount=mode==2?R:1;for(int di=0;di<Dcount;di++){
    Audit a;a.p=par;a.d.fill(1);a.A=mode==1?2:1;a.cap=mode==0?4095:7;a.mode=mode;a.use_core=use_core;if(mode==2)a.d[di]=2;
    a.run();count+=a.templates;states+=a.states;maxh=max(maxh,a.best);
    cout<<"mode="<<mode<<" shape="<<key<<" d2="<<(mode==2?di:-1)<<" templates="<<a.templates<<" states="<<a.states<<" h="<<a.best<<" G="<<a.best_G<<" p=";print(a.p);cout<<" y=";print(a.best_y);cout<<" j=";print(a.best_j);cout<<"\n";
  }}cout<<"SUMMARY mode="<<mode<<" templates="<<count<<" states="<<states<<" maxh="<<maxh<<"\n";
 }
}
