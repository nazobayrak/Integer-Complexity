#pragma once
#include <bits/stdc++.h>
#include <gmpxx.h>
#include <omp.h>
using namespace std;
using Z=mpz_class;
using Factors=vector<Z>;
using Atom=pair<Z,int>;
using Hits=vector<Atom>;
using Clock=chrono::steady_clock;
void require(bool ok,const string& msg){if(!ok)throw runtime_error(msg);}
bool isDivisor(const Z& a,const Z& n){return mpz_divisible_p(n.get_mpz_t(),a.get_mpz_t());}
Z power(const Z& n,unsigned long e){Z r;mpz_pow_ui(r.get_mpz_t(),n.get_mpz_t(),e);return r;}
Z modpow(const Z& a,const Z& e,const Z& n){Z r;mpz_powm(r.get_mpz_t(),a.get_mpz_t(),e.get_mpz_t(),n.get_mpz_t());return r;}
Z gcdz(const Z& a,const Z& b){Z r;mpz_gcd(r.get_mpz_t(),a.get_mpz_t(),b.get_mpz_t());return r;}
constexpr int INF=10000000;
struct Tables {
 vector<Z> M,light,medium,p3,Amax;
 vector<int> small;
 int K=0,w=0;
 vector<unsigned char> bytes;
 vector<size_t> offsets;
 vector<uint32_t> directory;
 size_t bucket(const unsigned char* b) const {
   size_t j=0;while(j+1<(size_t)w&&!b[j])++j;
   return (w-j-1)*65536u+unsigned(b[j])*256u+(j+1<(size_t)w?b[j+1]:0);
 }
 mutable vector<Z> blockProducts,blockMin;
 // Exact ceil of 3^((t-a/b)/3), including equality.
 static Z cutoff(int t,int a,int b){
    Z p=power(3,max(0,b*t-a)),v;
    if(!mpz_root(v.get_mpz_t(),p.get_mpz_t(),3*b))++v;
    return v;
 }
 Tables(int t,int S,string file): M(max(t,100)+1),small(S+1,INF) {
    for(int i=1;i<(int)M.size();i++)M[i]=i<=4?Z(i):3*M[i-3];
    Amax.resize(M.size());for(size_t j=2;j<M.size();j++)for(size_t i=1;i<=min(size_t(7),j/2);i++){Z z=M[i]+M[j-i];if(z>Amax[j])Amax[j]=move(z);}
    p3.resize(2*t+1);p3[0]=1;for(int i=1;i<(int)p3.size();i++)p3[i]=3*p3[i-1];
    for(int i=0;i<=t;i++){light.push_back(cutoff(i,13,4));medium.push_back(cutoff(i,13,2));}
    // Forward product sieve. At n all nontrivial product splits are final.
    small[1]=1;
    for(int n=2;n<=S;n++){
        int u=min(small[n],small[n-1]+1);
        int W=width(n,u-1);
        for(int a=1;a<=W;a++)u=min(u,small[a]+small[n-a]);
        small[n]=u;
        for(int j=2;j<=min(n,S/n);j++)small[n*j]=min(small[n*j],u+small[j]);
    }
    if(file.empty())return;
    ifstream in(file,ios::binary);string tag;size_t count=0,atoms=0;
    in>>tag>>K>>w>>count>>atoms;
    require(in&&tag=="IC18"&&K>=4&&K<=4096&&w>0&&w<=512&&count<=500000000&&in.get()=='\n',"invalid index");
    bytes.resize(count*(w+2));in.read((char*)bytes.data(),bytes.size());
    require(in&&in.peek()==EOF,"index length");
    for(size_t at=0;at<bytes.size();at+=w+2){
        if(at)require(memcmp(&bytes[at-w-2],&bytes[at],w)<0,"index order");
        if(bytes[at+w]&128)offsets.push_back(at);
        require(cost(at)<=K,"index cost");
    }
    require(offsets.size()==atoms,"atom count");
    // Numeric order is lexicographic in (byte length, leading two bytes).
    // directory[b],directory[b+1] bound the complete range for bucket b.
    if(w<=64){directory.resize(size_t(w)*65536+1);size_t b=0;
      for(size_t i=0;i<count;i++){size_t q=bucket(&bytes[i*(w+2)]);while(b<=q)directory[b++]=uint32_t(i);}
      while(b<directory.size())directory[b++]=uint32_t(count);
    }
 }
 // Exact maximum feasible cheaper-child cost, binary search on three
 // residue classes where M[i+3]=3M[i] and M[t-i-3]=M[t-i]/3.
 int width(const Z& n,int t) const {
    if(t<2)return 0;
    int last=0,lim=t/2;
    for(int i=1;i<=min(4,lim);i++)if(M[i]+M[t-i]>=n)last=i;
    for(int first=5;first<=min(7,lim);first++){
        if(M[first]+M[t-first]<n)continue;
        int lo=0,hi=(lim-first)/3+1;
        while(hi-lo>1){int mid=(hi+lo)/2,i=first+3*mid;
            if(M[i]+M[t-i]>=n)lo=mid;else hi=mid;
        }
        last=max(last,first+3*lo);
    }
    if(!last)return 0;
    Z a=n/2;if(a>M[last])a=M[last];
    return a>=small.size()?small.size():a.get_ui();
 }
 int cost(size_t off) const {
    int x=bytes[off+w]*256+bytes[off+w+1];return min(x,65536-x);
 }
 Atom atom(size_t i) const {
    size_t off=offsets[i];Z x;mpz_import(x.get_mpz_t(),w,1,1,0,0,&bytes[off]);return {x,cost(off)};
 }
 size_t atomPrefix(const Z& cap) const {
    return upper_bound(offsets.begin(),offsets.end(),cap,[&](const Z& a,size_t off){Z x;mpz_import(x.get_mpz_t(),w,1,1,0,0,&bytes[off]);return a<x;})-offsets.begin();
 }
 int quote(const Z& n,bool atomOnly=false) const {
    unsigned char buf[512]={};size_t len=(mpz_sizeinbase(n.get_mpz_t(),2)+7)/8;
    if(len>(size_t)w)return INF;
    mpz_export(buf+w-len,nullptr,1,1,0,0,n.get_mpz_t());
    size_t l=0,h=bytes.size()/(w+2);
    if(!directory.empty()){size_t b=bucket(buf);l=directory[b];h=directory[b+1];}
    while(l<h){
        size_t mid=(l+h)/2,off=mid*(w+2);int c=memcmp(buf,&bytes[off],w);
        if(!c)return atomOnly&&!(bytes[off+w]&128)?INF:cost(off);
        if(c<0)h=mid;else l=mid+1;
    }
    return INF;
 }
 int lookup(Z n) const {
    if(n<small.size())return small[n.get_ui()];
    int u=INF;
    for(int pad=0;;pad+=3){
        u=min(u,quote(n)+pad);
        if(!mpz_divisible_ui_p(n.get_mpz_t(),3))return u;
        n/=3;
    }
 }
 int floorCost(const Z& n)const{
    if(n<small.size())return small[n.get_ui()];
    int i=lower_bound(M.begin(),M.end(),n)-M.begin();
    if(i<=K&&i<(int)light.size()&&n>=light[i]){
        int u=lookup(n);
        while(i<=K&&i<(int)light.size()&&n>=light[i]&&i<u)i++;
    }
    return i;
 }
};
// One complete pass, independent of the queried budgets. A true hit divides
// the lcm, hence survives every block gcd on its path.
using Cones=map<Z,Hits>;
// Prime-power signature is only a rejection filter. Every accepted pair
// is checked by exact GMP divisibility; no factorization assumption.
uint64_t signature(const Z& n){
 static const vector<vector<unsigned long>> groups={{256,243,125,49,121,13,17,19},{23,29,31,37,41,43},{47,53,59,61,67,71}};
 uint64_t m=0;int bit=0;for(auto&g:groups){unsigned long M=1;for(auto q:g){require(M<=~0UL/q,"signature overflow");M*=q;}
    auto r=mpz_fdiv_ui(n.get_mpz_t(),M);for(auto q:g){unsigned long p=q;for(unsigned long d=2;d*d<=p;d++)if(p%d==0){p=d;break;}
       for(unsigned long a=p;;a*=p){require(bit<64,"signature bits");if(r%a==0)m|=uint64_t(1)<<bit;bit++;if(a==q)break;}}
 }return m;
}
void scan(const Tables& db,const vector<Z>& roots,Cones& out,int threads){
    constexpr size_t B=512,G=512;
    for(auto& n:roots)out[n]={};
    Z mx=0;for(const auto& n:roots)if(n>mx)mx=n;
    size_t blocks=(db.atomPrefix(mx/2)+B-1)/B;
    if(db.blockProducts.size()<blocks){
        size_t old=db.blockProducts.size();
        db.blockProducts.resize(blocks);db.blockMin.resize(blocks);
        #pragma omp parallel for schedule(dynamic,8) num_threads(threads)
        for(size_t j=old;j<blocks;j++){
            Z prod=1,mn=0;for(size_t b=j*B;b<min((j+1)*B,db.offsets.size());b++){
                auto a=db.atom(b);prod*=a.first;if(mn==0||a.first<mn)mn=a.first;
            }db.blockProducts[j]=move(prod);db.blockMin[j]=move(mn);
        }
    }
    vector<Z> lcms((roots.size()+G-1)/G,1);vector<uint64_t> masks;
    for(size_t i=0;i<roots.size();i++){auto& L=lcms[i/G];mpz_lcm(L.get_mpz_t(),L.get_mpz_t(),roots[i].get_mpz_t());masks.push_back(signature(roots[i]));}
    vector<vector<pair<size_t,Atom>>> matches(threads);
    #pragma omp parallel num_threads(threads)
    {
        vector<unordered_map<uint64_t,vector<size_t>>> compatible(lcms.size());
        auto& found=matches[omp_get_thread_num()];
        #pragma omp for schedule(dynamic,8)
        for(size_t j=0;j<blocks;j++){
            vector<Z> gs(lcms.size());bool any=false;
            for(size_t k=0;k<lcms.size();k++){gs[k]=gcdz(lcms[k],db.blockProducts[j]);any|=gs[k]>=db.blockMin[j];}
            if(!any)continue;
            for(size_t b=j*B;b<min((j+1)*B,db.offsets.size());b++){
                auto a=db.atom(b);bool signedAtom=false;uint64_t m=0;
                for(size_t k=0;k<lcms.size();k++)if(a.first<=gs[k]&&isDivisor(a.first,gs[k])){
                    if(!signedAtom){m=signature(a.first);signedAtom=true;}
                    auto& cache=compatible[k];auto it=cache.find(m);
                    if(it==cache.end()){vector<size_t> ids;for(size_t i=k*G;i<min((k+1)*G,roots.size());i++)if(!(m&~masks[i]))ids.push_back(i);it=cache.emplace(m,move(ids)).first;}
                    for(size_t i:it->second)if(a.first<roots[i]&&isDivisor(a.first,roots[i]))found.push_back({i,a});
                }
            }
        }
    }
    for(auto& vec:matches)for(auto& [i,a]:vec)out[roots[i]].push_back(a);
    for(auto& n:roots)sort(out[n].begin(),out[n].end());
}
