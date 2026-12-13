// Exact persistent proper-divisor scanner, no factorization assumptions.
#include <gmpxx.h>
#include <iostream>
#include <fstream>
#include <vector>
#include <string>
#include <algorithm>
#include <stdexcept>
using namespace std;
struct Atom{mpz_class f;int c;};
struct Block{size_t lo,hi;mpz_class p;};
int main(int argc,char**argv){
 if(argc<2||argc>4)return 2;ifstream in(argv[1]);if(!in)return 2;
 vector<Atom>a;mpz_class f;int c;while(in>>f>>c){if(f<=1||c<1||(!a.empty()&&f<=a.back().f))return 3;a.push_back({f,c});}if(!in.eof()||a.empty())return 3;
 vector<Block>b; // block products, exact GMP arithmetic
 size_t B=argc>=3?stoul(argv[2]):128;if(B<1||B>65536)return 2;bool lcm=argc>=4&&string(argv[3])=="lcm";
 for(size_t i=0;i<a.size();i+=B){Block x{i,min(i+B,a.size()),1};for(size_t j=x.lo;j<x.hi;j++)if(lcm)mpz_lcm(x.p.get_mpz_t(),x.p.get_mpz_t(),a[j].f.get_mpz_t());else x.p*=a[j].f;b.push_back(move(x));}
 cout<<"READY "<<a.size()<<endl;
 mpz_class n,g,cap;int t;while(cin>>n>>t){if(n<=1||t<0)return 4;cap=n/2;vector<size_t>hits;
 for(const auto&x:b){if(a[x.lo].f>cap)break;mpz_gcd(g.get_mpz_t(),n.get_mpz_t(),x.p.get_mpz_t());if(g<a[x.lo].f)continue;
 for(size_t j=x.lo;j<x.hi&&a[j].f<=cap;j++)if(a[j].c<=t&&mpz_divisible_p(g.get_mpz_t(),a[j].f.get_mpz_t()))hits.push_back(j);}
 cout<<hits.size();for(auto j:hits)cout<<' '<<j;cout<<endl;
 }return cin.eof()?0:5;
}
