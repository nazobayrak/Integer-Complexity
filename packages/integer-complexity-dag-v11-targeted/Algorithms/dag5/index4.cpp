// Arbitrary-precision GCD index. Python supplies exact defect-sorted atoms and prefix.
#include <gmpxx.h>
#include <vector>
#include <algorithm>
#include <cstdint>
#include <stdexcept>
using namespace std;
struct Node{size_t l,r;mpz_class p,m;int a=-1,b=-1;};
struct Tree{vector<mpz_class> f;vector<Node> nodes;size_t block;Tree(size_t b):block(b){}
int build(size_t l,size_t r){int i=nodes.size();nodes.emplace_back();nodes[i].l=l;nodes[i].r=r;if(r-l<=block){mpz_class p=1,m=f[l];for(size_t j=l;j<r;++j){p*=f[j];if(f[j]<m)m=f[j];}nodes[i].p=move(p);nodes[i].m=move(m);}else{int a=build(l,(l+r)/2),b=build((l+r)/2,r);nodes[i].a=a;nodes[i].b=b;nodes[i].p=nodes[a].p*nodes[b].p;nodes[i].m=min(nodes[a].m,nodes[b].m);}return i;}
void visit(int i,const mpz_class& n,const mpz_class& old,size_t end,vector<size_t>& hits,uint64_t* stats){auto &v=nodes[i];if(v.l>=end){++stats[0];return;}if(v.m>n)return;mpz_class g;const mpz_class* cur=&old;if(v.r<=end){++stats[1];mpz_gcd(g.get_mpz_t(),old.get_mpz_t(),v.p.get_mpz_t());if(g<v.m)return;cur=&g;}if(v.a<0){for(size_t j=v.l;j<min(end,v.r);++j){if(f[j]>n||f[j]>*cur)continue;++stats[2];if(mpz_divisible_p(cur->get_mpz_t(),f[j].get_mpz_t()))hits.push_back(j);}}else{visit(v.a,n,*cur,end,hits,stats);visit(v.b,n,*cur,end,hits,stats);}}
};
extern "C" {
void* create(size_t block){try{return new Tree(block);}catch(...){return nullptr;}}
int append(void* t,const char* n){try{static_cast<Tree*>(t)->f.emplace_back(n,10);return 1;}catch(...){return 0;}}
int build(void*t){try{auto*p=static_cast<Tree*>(t);if(p->f.empty())return 0;p->build(0,p->f.size());return 1;}catch(...){return 0;}}
// Output array has capacity end, so no silent truncation.
long query(void*t,const char*s,size_t end,size_t*out,uint64_t*stats){try{auto*p=static_cast<Tree*>(t);if(end>p->f.size())return -1;mpz_class n(s,10),half=n/2;vector<size_t>hits;p->visit(0,half,n,end,hits,stats);copy(hits.begin(),hits.end(),out);return hits.size();}catch(...){return -1;}}
void destroy(void*t){delete static_cast<Tree*>(t);}
}
