// Exact smooth divisor buckets; arbitrary-precision arithmetic throughout.
#include <gmpxx.h>
#include <algorithm>
#include <iostream>
#include <fstream>
#include <map>
#include <vector>
#include <string>
using namespace std;
struct Atom {mpz_class f,u,key; int c; size_t id;};
struct Block {size_t lo,hi;mpz_class p,minu,minf,common;};
struct Group {vector<Atom> a;vector<Block> b;};
int main(int argc,char**argv){
 if(argc<2||argc>5)return 2;ifstream in(argv[1]);if(!in)return 2;
 size_t B=argc>=3?stoul(argv[2]):128;int P=argc>=4?stoi(argv[3]):8;bool defect=argc<5||string(argv[4])=="defect";
 const vector<unsigned long> ps={2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53};if(!B||B>65536||P<0||P>(int)ps.size())return 2;
 map<mpz_class,Group> groups;mpz_class f,u,s,prev=0;int c,S=0;size_t count=0;
 auto strip=[&](const mpz_class&n,mpz_class &u,vector<unsigned long>*ex){u=n;for(int i=0;i<P;i++){mpz_class p=ps[i];unsigned long e=mpz_remove(u.get_mpz_t(),u.get_mpz_t(),p.get_mpz_t());if(ex)ex->push_back(e);}return mpz_class(n/u);};
 while(in>>f>>c){if(f<=1||c<1||f<=prev)return 3;prev=f;S=max(S,c);s=strip(f,u,nullptr);groups[s].a.push_back({f,u,0,c,count++});}if(!in.eof()||!count)return 3;
 if(defect)S=max(S,141);vector<mpz_class>p3(2*S+1);p3[0]=1;for(size_t i=1;i<p3.size();i++)p3[i]=3*p3[i-1];
 for(auto&[s,g]:groups){if(defect){for(auto &x:g.a)x.key=x.f*x.f*x.f*p3[S-x.c];sort(g.a.begin(),g.a.end(),[](const Atom&x,const Atom&y){return x.key!=y.key?x.key>y.key:x.id<y.id;});}
 for(size_t i=0;i<g.a.size();i+=B){Block b{i,min(i+B,g.a.size()),1,g.a[i].u,g.a[i].f,0};for(size_t j=b.lo;j<b.hi;j++){b.p*=g.a[j].u;
#ifdef COMMON_SIEVE
 if(b.common!=1)mpz_gcd(b.common.get_mpz_t(),b.common.get_mpz_t(),g.a[j].u.get_mpz_t());
#endif
 b.minu=min(b.minu,g.a[j].u);b.minf=min(b.minf,g.a[j].f);}g.b.push_back(move(b));}}
 cerr<<"smooth groups "<<groups.size()<<"\n";cout<<"READY "<<count<<endl;
 mpz_class n,v,gcdv,cap,z,q;int t;while(cin>>n>>t){if(n<=1||t<0||(defect&&t>2*S))return 4;cap=n/2;vector<unsigned long> ex;s=strip(n,v,&ex);if(defect){z=n*n*n*p3[2*S-t];mpz_sqrt(q.get_mpz_t(),z.get_mpz_t());if(q*q<z)++q;}
 vector<size_t>hits;
 auto scan=[&](const Group &g){size_t end=defect?upper_bound(g.a.begin(),g.a.end(),q,[](const mpz_class&k,const Atom&x){return k>x.key;})-g.a.begin():upper_bound(g.a.begin(),g.a.end(),cap,[](const mpz_class&k,const Atom&x){return k<x.f;})-g.a.begin();
 for(const auto&b:g.b){if(b.lo>=end)break;if(b.minf>cap)continue;
#ifdef COMMON_SIEVE
 if(b.common>1&&!mpz_divisible_p(v.get_mpz_t(),b.common.get_mpz_t()))continue;
#endif
 mpz_gcd(gcdv.get_mpz_t(),v.get_mpz_t(),b.p.get_mpz_t());if(gcdv<b.minu)continue;for(size_t j=b.lo;j<min(b.hi,end);j++){auto&x=g.a[j];if(x.c<=t-(defect?2:0)&&x.f<=cap&&mpz_divisible_p(gcdv.get_mpz_t(),x.u.get_mpz_t()))hits.push_back(x.id);}}};
 // Enumerate all smooth divisors if cheaper than scanning every bucket.
 size_t nd=1;for(auto e:ex){if(e+1>groups.size()/nd){nd=groups.size()+1;break;}nd*=e+1;}
 if(nd<=groups.size()/2){vector<mpz_class>d{1};for(int i=0;i<P;i++){size_t old=d.size();mpz_class p=1;for(unsigned long j=1;j<=ex[i];j++){p*=ps[i];for(size_t k=0;k<old;k++)d.push_back(d[k]*p);}}for(auto &x:d){auto it=groups.find(x);if(it!=groups.end())scan(it->second);}}
 else for(auto&[x,g]:groups){if(x>s)break;if(mpz_divisible_p(s.get_mpz_t(),x.get_mpz_t()))scan(g);}
 sort(hits.begin(),hits.end());cout<<hits.size();for(auto j:hits)cout<<' '<<j;cout<<endl;
 }return cin.eof()?0:5;
}
