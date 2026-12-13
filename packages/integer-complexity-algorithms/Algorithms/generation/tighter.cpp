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
struct Rec{int lower=0;vector<I> primes;bool done=false;};
Map<Rec> memo;
int base(I n){
 if(n<(I(1)<<127)&&(n&(n-1))==0){int k=0;while(n>1)n>>=1,k++;return 2*k;}
 if(n<=S)return small[(int)n];
 int l=lower_bound(rt+1,rt+301,n)-rt+3;
 int z=0;
 while(n%3==0)n/=3,z+=3;
 if(n==1)return z;
 auto i=cat.find(n);
 return i==cat.end()?l:min(l,z+i->second);
}
inline int low(I n){
 if(n<=S)return small[(int)n];
 auto i=memo.find(n);return i==memo.end()?base(n):i->second.lower;
}
int calls=0;
int solve(I n,int t){
 int l=low(n);
 if(l>t||n<=S)return l;
 Rec &rr=memo[n];rr.lower=l;
 if(rr.done)return l;
 if(rr.primes.empty()){
    long x=0;Fac f;fmpz_factor_init(&f);fmpz_set_uiui(&x,n>>64,n);fmpz_factor(&f,&x);
    I check=1;
    for(int i=0;i<f.num;i++){ulong a,b;fmpz_get_uiui(&a,&b,&f.p[i]);I p=(I(a)<<64)+b;for(ulong e=0;e<f.exp[i];e++)rr.primes.push_back(p),check*=p;}
    assert(check==n);
    sort(rr.primes.begin(),rr.primes.end());
    fmpz_factor_clear(&f);fmpz_clear(&x);
    if(memo.size()%50000==0)cerr<<memo.size()<<" nodes, "<<calls<<" calls, "<<clock()/1e6<<" s, "<<dec(n)<<"\n";
 }
 ++calls;
 vector<I> ds{1};
 int off=0;I last=0;
 for(I p:rr.primes){
   int end=ds.size();
   if(p!=last)off=0;
   last=p;
   for(int i=off;i<end;i++){I d=ds[i]*p;if(d<=n/d)ds.push_back(d);}
   off=end;
 }
 // Cap tracks a rigorous lower bound by the time the loops finish.
 int cap=t+1;
 for(int i=1;i<(int)ds.size();i++){
   I a=ds[i],b=n/a;
   int u=low(a),v=low(b);
   if(u+v>=cap)continue;
   u=solve(a,cap-1-v);
   if(u+v>=cap)continue;
   v=solve(b,cap-1-u);
   cap=min(cap,u+v);
   if(cap==l)break;
 }
 int maxa=0;
 if(cap>l){
   for(int i=1;i<cap;i++){
      if(mm[cap-1-i]<n/2)break;
      assert(mm[i]<S);
      if(mm[cap-1-i]>=n-mm[i])maxa=mm[i];
   }
   for(int a=1;a<=maxa&&cap>l;a++){
     int c=small[a];
     if(c>=cap||mm[cap-1-c]<n-a)continue;
     cap=min(cap,c+solve(n-a,cap-1-c));
   }
 }
 rr.lower=cap;rr.done=cap<=t;return cap;
}
void save(int k){
 ofstream f("tmpcert");
 for(auto &[n,v]:memo)if(!v.primes.empty()&&v.lower>base(n)){
   f<<dec(n)<<" "<<v.lower;
   for(auto p:v.primes)f<<" "<<dec(p);
   f<<"\n";
 }
 f.close();rename("tmpcert",("cert"+to_string(k)).c_str());
}
int main(int argc,char **argv){
 init();
 ofstream sf("small",ios::binary);sf.write((char*)small,S+1);sf.close();
 string row;
 ifstream prev("init.seed");
 while(getline(prev,row)){
    string a,p;int c;istringstream s(row);
    s>>a>>c; auto &r=memo[read(a)];if (c<=r.lower) continue; r.primes.clear(); r.lower=c;
    while(s>>p)r.primes.push_back(read(p));
 }
 cerr<<"loaded "<<memo.size()<<" nodes\n";
 for(int k=140;k<=atoi(argv[1]);k++){
   while(!ifstream("ok"+to_string(k))) this_thread::sleep_for(chrono::seconds(1));
   ifstream pairs("pairs"+to_string(k));int t,last=0;string x,y;
   int hits=0;
   cerr<<"starting k="<<k<<" at "<<clock()/1e6<<" s\n";
   while(pairs>>x>>y>>t){
     I d=read(x),b=read(y);t-=1;
     int u=low(d),v=low(b);
     if(u+v>t)continue;
     hits++;
     u=solve(d,t-v);
     if(u+v>t)continue;
     v=solve(b,t-u);
     if(u+v<=t){cerr<<"insufficient "<<x<<" "<<y<<" "<<t<<"\n";return 1;}
   }
   cerr<<"k="<<k<<" resolved with "<<memo.size()<<" states, "<<hits<<" queried pairs at "<<clock()/1e6<<" s\n";
   save(k);
   if(memo.size()>8000000)return 0;
 }
}
