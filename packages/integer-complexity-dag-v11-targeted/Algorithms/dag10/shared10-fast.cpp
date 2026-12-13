#include <bits/stdc++.h>
#include <boost/multiprecision/cpp_int.hpp>
using namespace std; using U=boost::multiprecision::uint256_t; using u128=__uint128_t;
struct Hash {size_t operator()(const U& x)const {uint64_t z=0; for(auto i=0u;i<x.backend().size();++i){uint64_t a=x.backend().limbs()[i]+0x9e3779b97f4a7c15ULL; a=(a^(a>>30))*0xbf58476d1ce4e5b9ULL;a=(a^(a>>27))*0x94d049bb133111ebULL;z^=(a^(a>>31))+(z<<6)+(z>>2);}return z;}};
struct Row{int h=0,w=0,base=-1;bool checked=false;vector<U> fs;}; unordered_map<U,Row,Hash> rows;unordered_map<U,int,Hash> core,cache;vector<unsigned char> small; U M[281],R[281];const U MAX128=(U(1)<<128)-1;constexpr int S=2000000,K=280;long long checks=0,expanded=0,opens=0,limit=150000000;bool replay=false; priority_queue<U> todo;
int cheap(const U& x){if(x<=S)return small[x.convert_to<unsigned>()]; auto it=rows.find(x); if(it!=rows.end()&&it->second.base>=0)return it->second.base; auto j=cache.find(x); if(j!=cache.end())return j->second;int g=lower_bound(M,M+281,x)-M;int c=min(K,int(lower_bound(R,R+281,x)-R)+3), z=0; U n=x; int b;
 if((x&(x-1))==0 && boost::multiprecision::msb(x)<=134) b=2*boost::multiprecision::msb(x);else{if(n<=MAX128){u128 a=n.convert_to<u128>();while(a%3==0){a/=3;z+=3;}n=a;}else{while(n%3==0){n/=3;z+=3;}} auto k=core.find(n);b=max(g,n==1?z:min(c,z+(k==core.end()?K+1:k->second)));} if(it!=rows.end())it->second.base=b; else cache.emplace(x,b);return b;}
int current(const U& x){if(x<=S)return small[x.convert_to<unsigned>()];auto it=rows.find(x);if(it!=rows.end()&&it->second.w)return it->second.w;return cheap(x);}int proposal(const U& x,int c){auto it=rows.find(x);return it==rows.end()?c:max(c,it->second.h);}
void demand(const U& x,int h){if(h<=current(x))return;auto it=rows.find(x);if(it==rows.end()||it->second.h<h)throw runtime_error("unavailable demand"); if(!it->second.w)todo.push(x);it->second.w=h;}
void paircheck(const U&a,const U&b,int h){++checks;if(checks>limit)throw runtime_error("pair cap");int x=current(a),y=current(b);if(x+y>=h)return; if(replay)throw runtime_error("uncovered replay pair");int u=proposal(a,x),v=proposal(b,y);if(u+v<h){cerr<<"open "<<a<<" +or* "<<b<<" required "<<h<<" proposed "<<u<<","<<v<<"\n";throw runtime_error("uncovered proposal");}if(x+v>=h&&u+y<h)demand(b,h-x);else if(u+y>=h)demand(a,h-y);else {demand(a,h-v);demand(b,h-current(a));}}
void expand(const U&n,int h,const vector<U>&fs,int kind){++expanded;if(kind!=2){U w=0;for(int i=1;i<h-1&&M[h-1-i]>=(n+1)/2;i++)if(M[i]+M[h-1-i]>=n)w=M[i];w=min(w,U(n/2));if(w>S)throw runtime_error("width cap");for(unsigned a=1;a<=w.convert_to<unsigned>();++a)paircheck(U(a),n-a,h);}
 if(kind!=1){if(fs.empty())throw runtime_error("missing factors");U r=n;vector<U>d{1};for(size_t i=0;i<fs.size();){U p=fs[i];size_t j=i;while(j<fs.size()&&fs[j]==p){if(p<2||r%p!=0)throw runtime_error("bad factor");r/=p;++j;}size_t old=d.size();if(old*(j-i+1)>2000000)throw runtime_error("divisor cap");for(size_t k=0;k<old*(j-i);++k)d.push_back(d[k]*p);i=j;}if(r!=1||d.back()!=n)throw runtime_error("incomplete factors");for(size_t i=1;2*i<=d.size()-1;++i){const U &a=d[i],&b=d[d.size()-1-i];if(replay && a*b!=n)throw runtime_error("bad divisor complement");paircheck(a,b,h);}}}
// Reuse the divisor values and their lower bounds for every claimed divisor
// of a maximal unprocessed row. All prime factors must be checked separately.
long long groups=0, slots=0, prodchecks=0, addchecks=0, reused=0;
void shared_replay(){
 vector<U> order;order.reserve(rows.size());for(auto &[x,v]:rows)order.push_back(x);
 sort(order.begin(),order.end(),greater<U>());
 size_t done=0;
 for(const U& n:order){
   auto &row=rows.at(n);expand(n,row.h,row.fs,1);
 }
 addchecks=checks;
 for(const U& n:order){
   auto& row=rows.at(n);if(row.checked)continue;if(row.fs.empty())throw runtime_error("missing factors");
   vector<U>d{1};vector<size_t> stride;vector<unsigned> radix;U remaining=n;
   for(size_t i=0;i<row.fs.size();){U p=row.fs[i];size_t j=i;while(j<row.fs.size()&&row.fs[j]==p){if(p<2||remaining%p!=0)throw runtime_error("bad factor");remaining/=p;++j;}
     size_t old=d.size();if(old*(j-i+1)>2000000)throw runtime_error("divisor cap");stride.push_back(old);radix.push_back(j-i+1);
     for(size_t k=0;k<old*(j-i);++k)d.push_back(d[k]*p);i=j;}
   if(remaining!=1||d.back()!=n)throw runtime_error("incomplete factorization");
   ++groups;slots+=d.size();vector<uint16_t> cost;cost.reserve(d.size());vector<Row*> claims;claims.reserve(d.size());for(const auto&v:d){auto it=rows.find(v);Row* p=it==rows.end()?nullptr:&it->second;claims.push_back(p);cost.push_back(p?p->h:cheap(v));}
   vector<size_t> sub;vector<unsigned> digits(radix.size());
   for(size_t idx=1;idx<d.size();++idx){
     Row* p=claims[idx];if(!p||p->checked)continue;p->checked=true;++done;
     if(idx+1!=d.size())++reused;
     // Build the sub-box of exponent vectors below this row. Its local
     // mixed-radix complement maps to global index idx-sub[j].
     sub.clear();sub.push_back(0);size_t q=idx;
     for(size_t k=0;k<radix.size();++k){unsigned e=q%radix[k];q/=radix[k];size_t old=sub.size();
       for(unsigned j=1;j<=e;++j)for(size_t t=0;t<old;++t)sub.push_back(sub[t]+j*stride[k]);}
     if(q||sub.back()!=idx)throw runtime_error("bad subbox");
     for(size_t j=1;2*j<=sub.size()-1;++j){size_t a=sub[j],b=idx-a;++checks;++prodchecks;
       if(checks>limit)throw runtime_error("pair cap");
       if(cost[a]+cost[b]<p->h)throw runtime_error("uncovered shared product pair");}
   }
 }
 if(done!=rows.size())throw runtime_error("missing product rows");
 cerr<<"groups "<<groups<<" reused rows "<<reused<<" lattice slots "<<slots<<" additive checks "<<addchecks<<" product checks "<<prodchecks<<"\n";
}
int main(int argc,char**argv){if(argc<7||argc>9){cerr<<"native9 mode tablesdir rows n h kind [seed] [target-factors]\n";return 2;}replay=string(argv[1])=="verify";string dir=argv[2];ifstream b(dir+"/bounds");for(int i=0;i<=280;++i)b>>M[i]>>R[i];ifstream c(dir+"/catalog.dat");U n;int h;core.reserve(2000000);while(c>>n>>h)core.emplace(n,h);ifstream s(dir+"/small.bin",ios::binary);small=vector<unsigned char>(istreambuf_iterator<char>(s),{});if(small.size()!=S+1)return 3;rows.reserve(replay?300000:2000000);ifstream f(argv[3]);string l;while(getline(f,l)){istringstream in(l);U x,p;int h;in>>x>>h;if(x<=S)continue;auto &v=rows[x];if(h<=v.h)continue;v.h=h;v.fs.clear();while(in>>p)v.fs.push_back(p);sort(v.fs.begin(),v.fs.end());if(replay)v.w=h;}cerr<<"loaded "<<rows.size()<<" rows\n";U x(argv[4]);h=stoi(argv[5]);int kind=stoi(argv[6]);vector<U> targetfs=rows.count(x)?rows[x].fs:vector<U>{};if(argc==9){ifstream tf(argv[8]);U p;targetfs.clear();while(tf>>p)targetfs.push_back(p);sort(targetfs.begin(),targetfs.end());}if(argc>=8&&!replay){ifstream seed(argv[7]);string line;while(getline(seed,line)){istringstream q(line);U a;int w;q>>a>>w;auto it=rows.find(a);if(it==rows.end()||w>it->second.h)throw runtime_error("seed not in source");it->second.w=w;}}try{if(replay){shared_replay();expand(x,h,targetfs,kind);}else{expand(x,h,targetfs,kind);while(!todo.empty()){auto y=todo.top();todo.pop();auto&v=rows.at(y);expand(y,v.w,v.fs,0);}for(auto&[y,v]:rows)if(v.w){cout<<y<<' '<<v.w;for(auto&p:v.fs)cout<<' '<<p;cout<<'\n';}}cerr<<"PASS expanded "<<expanded<<" pair checks "<<checks<<"\n";}catch(exception&e){cerr<<"UNKNOWN "<<e.what()<<" expanded "<<expanded<<" checks "<<checks<<"\n";return 1;}}
