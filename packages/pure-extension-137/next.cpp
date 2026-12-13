#include <bits/stdc++.h>
using namespace std;
using I=__uint128_t;
struct Hash{size_t operator()(I x)const{uint64_t a=x^(x>>64);a=(a^(a>>30))*0xbf58476d1ce4e5b9ULL;a=(a^(a>>27))*0x94d049bb133111ebULL;return a^(a>>31);}};
template<class T>using Map=unordered_map<I,T,Hash>;
struct Fac{int sign;long *p;ulong *exp;long alloc,num;};
extern "C" {
void fmpz_set_uiui(long*,ulong,ulong);
void fmpz_get_uiui(ulong*,ulong*,const long*);
void fmpz_clear(long*);
void fmpz_factor_init(Fac*);
void fmpz_factor_clear(Fac*);
void fmpz_factor(Fac*,const long*);
}
string dec(I x){if(x<10)return to_string((int)x);return dec(x/10)+char('0'+x%10);}
I read(string s){I x=0;for(auto i:s){unsigned d=i-'0';if(x>(~I(0)-d)/10)return ~I(0);x=x*10+d;}return x;}
I mm[301],rt[301];
constexpr int S=2000000;
uint8_t small[S+1];
Map<uint8_t> cat;
void init(){
 ifstream in("bounds");
 for(int j=0;j<=300;j++){string a,b;in>>a>>b;mm[j]=read(a);rt[j]=read(b);}
 ifstream f("catalog.dat");
 string n;int m;
 cat.reserve(1700000);
 while(f>>n>>m){I x=read(n);if(x!=~I(0)&&x>1)cat[x]=m;}
 memset(small,127,sizeof small);small[1]=1;
 for(int n=2;n<=S;n++){
    small[n]=min(int(small[n]),1+small[n-1]);
    int maxa=0;
    for(int i=1;i<=small[n]/2;i++)if(mm[i]+mm[small[n]-1-i]>=n)maxa=mm[i];
    for(int a=2;a<=min(maxa,n/2);a++)small[n]=min(int(small[n]),small[a]+small[n-a]);
    for(int j=2;j<=min(n,S/n);j++)small[n*j]=min(int(small[n*j]),small[n]+small[j]);
 }
}
// Search only. All output must pass separate replay.
struct Rec {int lower=0; bool done=false; vector<I> primes;};
Map<int> seed;
Map<Rec> memo;
long long hits=0,expanded=0,subboxes=0,factors=0,slots=0,tests=0;
double factTime=0;
int low(I n){
 if(n<=S)return small[n];
 if(!(n&(n-1)))return 2*((n>>64)?64+__builtin_ctzl(n>>64):__builtin_ctzl(n));
 auto m=memo.find(n);if(m!=memo.end()&&m->second.lower)return m->second.lower;
 auto a=seed.find(n);if(a!=seed.end())return a->second;
 int l=lower_bound(rt+1,rt+301,n)-rt+3;
 int z=0;while(n%3==0)n/=3,z+=3;
 if(n==1)return z;
 auto i=cat.find(n);return i==cat.end()?l:min(l,z+i->second);
}
void factor(I n,vector<I>&out){
 auto start=clock();++factors;
 long x=0;Fac f;fmpz_factor_init(&f);fmpz_set_uiui(&x,n>>64,n);fmpz_factor(&f,&x);
 for(int i=0;i<f.num;i++){ulong a,b;fmpz_get_uiui(&a,&b,&f.p[i]);I p=(I(a)<<64)+b;for(ulong e=0;e<f.exp[i];e++)out.push_back(p);}
 sort(out.begin(),out.end());fmpz_factor_clear(&f);fmpz_clear(&x);
 factTime+=(clock()-start)/1e6;
}
struct Box {
 vector<I> d{1},ps;
 vector<int> radix,stride,cost;
 Box(const vector<I>&fs){
  for(size_t i=0;i<fs.size();){
   size_t j=i+1;while(j<fs.size()&&fs[j]==fs[i])j++;
   int len=d.size();ps.push_back(fs[i]);stride.push_back(len);radix.push_back(j-i+1);
   for(size_t a=0;a<len*(j-i);a++)d.push_back(d[a]*fs[i]);
   i=j;
  }
  slots+=d.size();cost.resize(d.size());
 }
 int get(int i){return cost[i]?cost[i]:cost[i]=low(d[i]);}
 void subbox(int idx,vector<int>&sub,vector<I>&fs){
  ++subboxes;sub.push_back(0);int q=idx;
  for(int k=0;k<(int)ps.size();k++){
   int e=q%radix[k];q/=radix[k];int len=sub.size();
   for(int j=1;j<=e;j++){
    fs.push_back(ps[k]);
    for(int t=0;t<len;t++)sub.push_back(sub[t]+j*stride[k]);
   }
  }
  assert(!q&&sub.back()==idx);
 }
};
void stat(){
 cerr<<"time "<<clock()/1e6<<" nodes "<<memo.size()<<" expansions "<<expanded<<" factor "<<factors<<" in "<<factTime<<"s shared "<<subboxes<<" slots "<<slots<<" products "<<tests<<" outer "<<hits<<endl;
}
int solve(I,int,Box* = nullptr,int = 0);
int paircost(I a,I b,int u,int v,int h,Box*box=nullptr,int i=0,int j=0){
 if(u+v>=h)return h;
 if(a>b){swap(a,b);swap(u,v);swap(i,j);}
 // Raise just one side at a time. Favor smaller inputs at comparable excess.
 bool x=a>S,y=b>S;
 while(u+v<h&&(x||y)){
   if(x&&(!y||u-1.89278926*log2((double)a)<=v-1.89278926*log2((double)b)+1.2)){
    int t=y&&a>1000000000?u:h-1-v;
    u=solve(a,t,box,i);if(box)box->cost[i]=u;x=u>t;
   }else{
    int t=x?v:h-1-u;
    v=solve(b,t,box,j);if(box)box->cost[j]=v;y=v>t;
   }
 }
 return min(h,u+v);
}
int solve(I n,int t,Box* box,int idx){
 int l=low(n);if(l>t||n<=S)return l;
 auto &rr=memo[n];rr.lower=l;if(rr.done)return l;
 if(++expanded%20000==0)stat();
 int cap=t+1;
 // Additions first so an already tight bound may skip the entire box.
 int w=0;
 for(int i=1;i<cap&&mm[cap-1-i]>=n/2+n%2;i++){
  assert(mm[i]<S);if(mm[cap-1-i]>=n-mm[i])w=mm[i];
 }
 for(int a=1;a<=w&&cap>l;a++){
  int c=small[a];if(c>=cap||mm[cap-1-c]<n-a)continue;
  cap=min(cap,c+solve(n-a,cap-1-c));
 }
 if(cap>l){
  optional<Box> root;vector<int> sub;
  if(box){
   vector<I> fs;box->subbox(idx,sub,fs);
   if(rr.primes.empty())rr.primes=move(fs);
  }else{
   if(rr.primes.empty())factor(n,rr.primes);
   root.emplace(rr.primes);box=&*root;idx=box->d.size()-1;
  }
  assert(n==box->d[idx]);
  int last=sub.empty()?idx:sub.size()-1;
  for(int k=1;2*k<=last&&cap>l;k++){
   tests++;
   int i=sub.empty()?k:sub[k],j=idx-i;
   int u=box->get(i),v=box->get(j);
   if(u+v<cap)cap=paircost(box->d[i],box->d[j],u,v,cap,box,i,j);
  }
 }
 rr.lower=cap;rr.done=cap<=t;return cap;
}
void save(string file){
 ofstream f(file+".tmp");
 for(auto &[n,r]:memo)if(!r.primes.empty()){
  f<<dec(n)<<' '<<r.lower;for(auto p:r.primes)f<<' '<<dec(p);f<<'\n';
 }
 f.close();assert(f);assert(!rename((file+".tmp").c_str(),file.c_str()));
}
int main(int argc,char**argv){
 ios::sync_with_stdio(false);init();seed.reserve(13000000);memo.reserve(3000000);
 for(int k=3;k<argc;k++){
  ifstream prev(argv[k]);assert(prev);string row;
  while(getline(prev,row)){
   size_t p=row.find(' ');auto &v=seed[read(row.substr(0,p))];v=max(v,atoi(row.c_str()+p+1));
  }
  cerr<<argv[k]<<" seed "<<seed.size()<<endl;
 }
 string a,b;int t;ifstream in(argv[1]);assert(in);long long lines=0;
 while(in>>a>>b>>t){
  if(getenv("RELAX")) t-=atoi(getenv("RELAX")); lines++;I x=read(a),y=read(b);int u=low(x),v=low(y);
  if(u+v>t)continue;
  ++hits;
  if(paircost(x,y,u,v,t+1)<=t){cerr<<"OPEN "<<a<<" "<<b<<" "<<t<<endl;save(argv[2]);return 1;}
  if(hits%10000==0)save(argv[2]);
  if(hits%200==0){cerr<<lines<<" ";stat();}
 }
 assert(in.eof()&&lines);stat();save(argv[2]);cerr<<"candidate complete "<<lines<<endl;
}
