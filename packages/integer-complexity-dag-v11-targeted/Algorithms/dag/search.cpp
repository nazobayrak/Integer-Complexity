// Budget-directed proof search. The supplied archive supplies factor lists
// ONLY; its lower-bound column is deliberately ignored. Missing factors cause
// an explicit unknown, never a rejection certificate. No FLINT required for demo.
#define main original_replay_main
#include "../replay.cpp"
#undef main
using Factors=vector<pair<U,int>>;
struct State{int lo=0;int blocked=0;};
map<U,Factors> oracle;
map<U,State> states;
long long calls=0, expansions=0, checks=0, hits=0, missing=0, upgrades=0;
bool adaptive;
string decimal(U n){string s;do{s+=char('0'+n%10);n/=10;}while(n);reverse(s.begin(),s.end());return s;}
int known(U n){auto it=states.find(n);return it==states.end()?lower(n):it->second.lo;}
void splits(U n,const Factors& f,int i,U d,vector<pair<U,U>>& out){if(d>n/d)return;if(i==(int)f.size()){if(d>1)out.push_back({d,n/d});return;}auto [p,e]=f[i];for(int j=0;j<=e;j++){splits(n,f,i+1,d,out);if(j<e)d*=p;}}
int prove(U n,int h){
 ++calls;int l=known(n);if(l>=h||n<=S){++hits;return l;}
 auto &s=states[n];s.lo=max(s.lo,l);
 if(s.blocked>=h)return s.lo; // only suppress budgets at/below the last unsuccessful attempt
 auto it=oracle.find(n);if(it==oracle.end()){++missing;s.blocked=max(s.blocked,h);return l;}
 ++expansions;int cap=h;
 auto close=[&](U a,U b){++checks;int u=known(a),v=known(b);if(u+v>=cap)return;
   if(adaptive){
     // If one child has no available factorization, try the other first.
     // Otherwise prefer the already expanded child, then the smaller one.
     bool canA=a>S&&oracle.count(a),canB=b>S&&oracle.count(b);
     bool swapFirst=(!canA&&canB)||(canA&&canB&&!states.count(a)&&states.count(b));
     if(swapFirst){swap(a,b);swap(u,v);}
   }
   u=prove(a,cap-v);if(u+v>=cap)return;v=prove(b,cap-u);cap=min(cap,u+v);
 };
 vector<pair<U,U>> ps;splits(n,it->second,0,1,ps);
 auto add=[&](){int w=width(n,cap-1);for(int x=1;x<=w&&cap>l;++x)close(x,n-x);};
 auto mul=[&](){for(auto [a,b]:ps){if(cap<=l)break;close(a,b);}};
 if(adaptive){add();if(cap>l)mul();}else{mul();if(cap>l)add();}
 require(cap>=l,"bound regressed");if(cap>s.lo){s.lo=cap;++upgrades;}if(cap<h)s.blocked=max(s.blocked,h);return s.lo;
}
int main(int argc,char**argv){require(argc==5,"usage: search k factor-oracle.txt output mode");int k=stoi(argv[1]);require(k>=21&&k<128,"unsupported k");budget=2*k;string mode=argv[4];require(mode=="baseline"||mode=="adaptive","unknown mode");adaptive=mode=="adaptive";load();buildSmall();ifstream in(argv[2]);require(bool(in),"missing oracle");string line,x;int ignored;
 while(getline(in,line)){istringstream is(line);require(bool(is>>x>>ignored),"bad oracle row");U n=number(x),r=n;Factors f;while(is>>x){U p=number(x);provePrime(p);require(r%p==0,"bad factor");r/=p;if(!f.empty()&&p==f.back().first)++f.back().second;else{require(f.empty()||p>f.back().first,"unsorted");f.push_back({p,1});}}require(r==1,"incomplete factors");require(oracle.emplace(n,move(f)).second,"duplicate oracle");}
 U n=U(1)<<k;int h=prove(n,2*k);ofstream out(argv[3]);long long rows=0;
 for(auto const &[x,s]:states)if(s.lo>lower(x)){out<<decimal(x)<<' '<<s.lo;for(auto [p,e]:oracle.at(x))for(int j=0;j<e;++j)out<<' '<<decimal(p);out<<'\n';++rows;}
 cout<<"mode="<<mode<<" lower="<<h<<" target="<<2*k<<" rows="<<rows<<" calls="<<calls<<" expansions="<<expansions<<" checks="<<checks<<" hits="<<hits<<" missing="<<missing<<" upgrades="<<upgrades<<"\n";return h>=2*k?0:2;
}
