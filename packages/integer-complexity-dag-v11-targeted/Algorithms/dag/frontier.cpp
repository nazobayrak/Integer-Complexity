// Conditional first-counterexample screen; never writes its context-sensitive
// results into the unconditional certificate cache. Assumes prior equality
// through k-1. Complete root factor coverage required unless a root is rejected
// by an unconditional lower bound. Intended for the 128-bit demo only.
#define main original_replay_main
#include "../replay.cpp"
#undef main
using Factors=vector<pair<U,int>>;
map<U,Factors> oracle;
int lb(U n){return max(lower(n),int(lower_bound(M+1,M+301,n)-M));}
// Explicit Horner constructions in bases 2 and 3, using exact small table.
int upper(U n){if(n<=S)return small[(int)n];int best=10000;for(int b:{2,3}){U x=n;int c=0;while(x>S){int r=x%b;x/=b;c+=b+r;}best=min(best,c+small[(int)x]);}return best;}
int add_lb(U n,int goal){int l=lb(n);if(l>=goal)return l;int w=width(n,goal-1),v=goal;for(int x=1;x<=w;++x){v=min(v,small[x]+lb(n-x));}return max(l,v);}
// 2^(k-j)=A/2^j+(F/2^j)*G. Omit unit multiplier, not unit correction.
int transport(U A,U F,U G,int k){int l=lb(G);for(int j=1;A%2==0&&F%2==0&&j<k;++j){A/=2;F/=2;l=max(l,2*(k-j)-upper(A)-(F==1?0:upper(F)));}return l;}
long long allPairs=0,baseReject=0,transportReject=0,atomReject=0,survive=0;
void check_pair(U a,U f,U g,int t,int k){++allPairs;int l=lb(f),r=lb(g);if(l+r>t){++baseReject;return;}l=max(l,transport(a,g,f,k));r=max(r,transport(a,f,g,k));if(l+r>t){++transportReject;return;}l=max(l,add_lb(f,t-r+1));if(f>g/f)r=max(r,add_lb(g,t-l+1));if(l+r>t){++atomReject;return;}++survive;}
void enumerate(U a,U n,const Factors& f,int i,U d,int t,int k){if(d>n/d)return;if(i==(int)f.size()){if(d>1)check_pair(a,d,n/d,t,k);return;}auto [p,e]=f[i];for(int j=0;j<=e;++j){enumerate(a,n,f,i+1,d,t,k);if(j<e)d*=p;}}
int main(int argc,char**argv){require(argc==3,"usage: frontier k factor-oracle");int k=stoi(argv[1]);require(k>=10&&k<128,"unsupported k");budget=2*k;load();buildSmall();ifstream in(argv[2]);require(bool(in),"missing factor oracle");string line,s;int ignored;
 while(getline(in,line)){istringstream is(line);require(bool(is>>s>>ignored),"bad row");U n=number(s),r=n;Factors f;while(is>>s){U p=number(s);provePrime(p);require(r%p==0,"bad factor");r/=p;if(!f.empty()&&f.back().first==p)++f.back().second;else{require(f.empty()||f.back().first<p,"unsorted");f.push_back({p,1});}}require(r==1,"incomplete factors");require(oracle.emplace(n,move(f)).second,"duplicate factor row");}
 U n=U(1)<<k;int t=2*k-1,w=width(n,t);int roots=0,rootReject=0,missing=0;
 // For k>=10, every optimal saving has a unique large product after flattening
 // root sums, as proved in research record section 8. Enumerate all corrections.
 for(int a=1;a<=w;++a){if(small[a]>=t||M[t-small[a]]<n-a)continue;++roots;int b=t-small[a];if(lb(n-a)>b){++rootReject;continue;}auto it=oracle.find(n-a);if(it==oracle.end()){++missing;continue;}enumerate(a,n-a,it->second,0,1,b,k);}
 cout<<"CONDITIONAL k="<<k<<" assumed_through="<<k-1<<" width="<<w<<" roots="<<roots<<" root_base_reject="<<rootReject<<" missing_factor_roots="<<missing<<" product_pairs="<<allPairs<<" base_reject="<<baseReject<<" transport_reject="<<transportReject<<" atom_reject="<<atomReject<<" survivors="<<survive<<"\n";
 return missing||survive?2:0;
}
