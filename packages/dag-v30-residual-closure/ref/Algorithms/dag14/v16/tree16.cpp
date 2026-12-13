// Complete atom incidence scan with a prime-power divisibility signature.
// A signature only filters; acceptance always uses exact GMP division.
#include <gmpxx.h>
#include <iostream>
#include <fstream>
#include <vector>
#include <unordered_map>
#include <string>
#include <cstdint>
#include <chrono>
using namespace std;
// Group powers whose product fits in a machine word. One remainder per group.
const vector<vector<unsigned long>> groups={{256,243,125,49,121,13,17,19},{23,29,31,37,41,43},{47,53,59,61,67,71}};
uint64_t sig(const mpz_class&n){uint64_t m=0;int bit=0;for(auto&g:groups){unsigned long M=1;for(auto q:g){if(M>~0UL/q)throw runtime_error("overflow");M*=q;}auto r=mpz_fdiv_ui(n.get_mpz_t(),M);for(auto q:g){ // maximal power and all lower powers
 unsigned long p=q;for(unsigned long d=2;d*d<=p;d++)if(p%d==0){p=d;break;}
 for(unsigned long a=p;;a*=p){if(bit>=64)throw runtime_error("signature overflow");if(r%a==0)m|=uint64_t(1)<<bit;bit++;if(a==q)break;}
 }}return m;}
int main(int argc,char**argv){if(argc<2||argc>3)return 2;bool plain=argc==3&&string(argv[2])=="plain";bool batch=argc==3&&string(argv[2])!="plain";int B=argc==3&&string(argv[2])=="tree"?2048:256;ifstream in(argv[1]);vector<mpz_class> roots;vector<uint64_t> masks;mpz_class n,f,L=1;while(in>>n){if(n<2)return 3;roots.push_back(n);mpz_lcm(L.get_mpz_t(),L.get_mpz_t(),n.get_mpz_t());masks.push_back(plain?0:sig(n));}if(!in.eof()||roots.empty())return 4;unordered_map<uint64_t,vector<int>> compatible;vector<int> all;for(int i=0;i<(int)roots.size();i++)all.push_back(i);int c;unsigned long long probes=0,hits=0,atoms=0,consider=0;auto start=chrono::steady_clock::now();unsigned long long passed=0,blocks=0;auto test=[&](const mpz_class&f,int c){++passed;const vector<int>*ids=&all;if(!plain){auto m=sig(f);auto it=compatible.find(m);if(it==compatible.end()){vector<int> a;for(int i:all)if((m&~masks[i])==0)a.push_back(i);it=compatible.emplace(m,move(a)).first;}ids=&it->second;}consider+=ids->size();for(int i:*ids){if(f>=roots[i])continue;++probes;if(mpz_divisible_p(roots[i].get_mpz_t(),f.get_mpz_t())){cout<<i<<' '<<f<<' '<<c<<'\n';++hits;}}}; vector<pair<mpz_class,int>> block;auto flush=[&](){if(block.empty())return;size_t m=1;const size_t leaf=16;while(m*leaf<block.size())m*=2;vector<mpz_class>P(2*m,1),mn(2*m,0);for(size_t i=0;i<block.size();i++){size_t j=m+i/leaf;P[j]*=block[i].first;if(mn[j]==0||block[i].first<mn[j])mn[j]=block[i].first;}for(size_t j=m-1;j>0;j--){P[j]=P[2*j]*P[2*j+1];mn[j]=mn[2*j];if(mn[j]==0||(mn[2*j+1]!=0&&mn[2*j+1]<mn[j]))mn[j]=mn[2*j+1];}auto visit=[&](auto&&self,size_t j,const mpz_class&parent)->void{if(mn[j]==0||parent<mn[j])return;mpz_class g;mpz_gcd(g.get_mpz_t(),parent.get_mpz_t(),P[j].get_mpz_t());++blocks;if(g<mn[j])return;if(j>=m){for(size_t i=(j-m)*leaf;i<min(block.size(),(j-m+1)*leaf);i++){auto&a=block[i];if(a.first<=g&&mpz_divisible_p(g.get_mpz_t(),a.first.get_mpz_t()))test(a.first,a.second);}return;}self(self,2*j,g);self(self,2*j+1,g);};visit(visit,1,L);block.clear();};while(cin>>f){if(!(cin>>c))return 6;if(f<2||c<2)return 5;++atoms;if(batch){block.push_back({f,c});if(block.size()==B)flush();}else test(f,c);}if(!cin.eof())return 6;flush();cerr<<"LCM bits "<<mpz_sizeinbase(L.get_mpz_t(),2)<<" blocks "<<blocks<<" screened "<<(atoms-passed)<<" ";cerr<<"atoms "<<atoms<<" roots "<<roots.size()<<" signature classes "<<compatible.size()<<" compatible "<<consider<<" possible "<<atoms*roots.size()<<" direct division probes "<<probes<<" hits "<<hits<<" seconds "<<chrono::duration<double>(chrono::steady_clock::now()-start).count()<<'\n';}
