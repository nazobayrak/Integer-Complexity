// Exact 2-adic strata and odd-core block products. Each group is sorted by f.
#include <gmpxx.h>
#include <iostream>
#include <fstream>
#include <vector>
#include <string>
#include <algorithm>
#include <map>
using namespace std;
struct Atom{mpz_class f,u;int c;size_t id;};
struct Block{size_t lo,hi;mpz_class p;};
struct Stratum{vector<Atom>a;vector<Block>b;};
int main(int argc,char**argv){
 if(argc<2||argc>3)return 2;ifstream in(argv[1]);if(!in)return 2;
 map<unsigned long,Stratum> groups;mpz_class f,prev=0,u;int c;size_t count=0;size_t B=argc==3?stoul(argv[2]):256;if(B<1||B>65536)return 2;
 while(in>>f>>c){if(f<=1||c<1||f<=prev)return 3;prev=f;auto a=mpz_scan1(f.get_mpz_t(),0);mpz_fdiv_q_2exp(u.get_mpz_t(),f.get_mpz_t(),a);groups[a].a.push_back({f,u,c,count++});}if(!in.eof()||!count)return 3;
 for(auto&[a,s]:groups)for(size_t i=0;i<s.a.size();i+=B){Block x{i,min(i+B,s.a.size()),1};for(size_t j=x.lo;j<x.hi;j++)x.p*=s.a[j].u;s.b.push_back(move(x));}
 cout<<"READY "<<count<<endl;
 mpz_class n,g,cap,v;int t;while(cin>>n>>t){if(n<=1||t<0)return 4;cap=n/2;auto e=mpz_scan1(n.get_mpz_t(),0);mpz_fdiv_q_2exp(v.get_mpz_t(),n.get_mpz_t(),e);vector<size_t>hits;
 for(const auto&[a,s]:groups){if(a>e)break;
 for(const auto&x:s.b){if(s.a[x.lo].f>cap)break;mpz_gcd(g.get_mpz_t(),v.get_mpz_t(),x.p.get_mpz_t());if(g<s.a[x.lo].u)continue;
 for(size_t j=x.lo;j<x.hi&&s.a[j].f<=cap;j++)if(s.a[j].c<=t&&mpz_divisible_p(g.get_mpz_t(),s.a[j].u.get_mpz_t()))hits.push_back(s.a[j].id);}}
 sort(hits.begin(),hits.end());cout<<hits.size();for(auto j:hits)cout<<' '<<j;cout<<endl;
 }return cin.eof()?0:5;
}
