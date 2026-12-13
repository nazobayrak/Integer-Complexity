// Exact v2+defect prefix: sorted integer J=f^3 3^(S-c), valuation-grouped GCD blocks.
#include <gmpxx.h>
#include <iostream>
#include <fstream>
#include <vector>
#include <string>
#include <algorithm>
#include <map>
using namespace std;
struct Atom{mpz_class f,u,key;int c;size_t id;};
struct Block{size_t lo,hi;mpz_class p,m,minf;};
struct Stratum{vector<Atom>a;vector<Block>b;};
int main(int argc,char**argv){
 if(argc<2||argc>3)return 2;ifstream in(argv[1]);if(!in)return 2;
 vector<pair<mpz_class,int>> rows;mpz_class f,prev=0;int c,S=0;size_t B=argc==3?stoul(argv[2]):256;if(B<1||B>65536)return 2;
 while(in>>f>>c){if(f<=1||c<1||f<=prev)return 3;prev=f;S=max(S,c);rows.emplace_back(f,c);}if(!in.eof()||rows.empty())return 3;
 vector<mpz_class>p3(2*S+1);p3[0]=1;for(size_t i=1;i<p3.size();i++)p3[i]=3*p3[i-1];
 map<unsigned long,Stratum>groups;
 for(size_t id=0;id<rows.size();id++){const auto&[f,c]=rows[id];mpz_class u,key;auto a=mpz_scan1(f.get_mpz_t(),0);mpz_fdiv_q_2exp(u.get_mpz_t(),f.get_mpz_t(),a);key=f*f*f*p3[S-c];groups[a].a.push_back({f,u,key,c,id});}
 size_t count=rows.size();rows.clear();rows.shrink_to_fit();
 for(auto&[a,s]:groups){sort(s.a.begin(),s.a.end(),[](const Atom&x,const Atom&y){if(x.key!=y.key)return x.key>y.key;return x.id<y.id;});for(size_t i=0;i<s.a.size();i+=B){Block x{i,min(i+B,s.a.size()),1,s.a[i].u,s.a[i].f};for(size_t j=x.lo;j<x.hi;j++){x.p*=s.a[j].u;x.m=min(x.m,s.a[j].u);x.minf=min(x.minf,s.a[j].f);}s.b.push_back(move(x));}}
 cout<<"READY "<<count<<endl;
 mpz_class n,g,cap,v,z,q;int t;while(cin>>n>>t){if(n<=1||t<0||t>2*S)return 4;cap=n/2;auto e=mpz_scan1(n.get_mpz_t(),0);mpz_fdiv_q_2exp(v.get_mpz_t(),n.get_mpz_t(),e);z=n*n*n*p3[2*S-t];mpz_sqrt(q.get_mpz_t(),z.get_mpz_t());if(q*q<z)++q;vector<size_t>hits;
 for(const auto&[a,s]:groups){if(a>e)break;size_t end=upper_bound(s.a.begin(),s.a.end(),q,[](const mpz_class&k,const Atom&x){return k>x.key;})-s.a.begin();
 for(const auto&x:s.b){if(x.lo>=end)break;if(x.minf>cap)continue;mpz_gcd(g.get_mpz_t(),v.get_mpz_t(),x.p.get_mpz_t());if(g<x.m)continue;
 for(size_t j=x.lo;j<min(x.hi,end);j++)if(s.a[j].c<=t-2&&s.a[j].f<=cap&&mpz_divisible_p(g.get_mpz_t(),s.a[j].u.get_mpz_t()))hits.push_back(s.a[j].id);}}
 sort(hits.begin(),hits.end());cout<<hits.size();for(auto j:hits)cout<<' '<<j;cout<<endl;
 }return cin.eof()?0:5;
}
