// Archive-guided proof DAG extraction. Reuses only the baseline arithmetic helpers;
// output is checked by the unmodified independent verifier, not by this program.
#define main original_replay_main
#include "../replay.cpp"
#undef main
#include <map>
struct Archived {int bound; vector<U> primes;};
map<U,Archived,greater<U>> archive;
map<U,int,greater<U>> demand;
long long pairs=0, requests=0, improved=0, emitted=0, leafHits=0;
string decimal(U n){string s;do{s+=char('0'+n%10);n/=10;}while(n);reverse(s.begin(),s.end());return s;}
int base(U n){return lower(n);} // claim table intentionally empty
int ceiling(U n){auto i=archive.find(n);return max(base(n),i==archive.end()?0:i->second.bound);}
int paid(U n){auto i=demand.find(n);return max(base(n),i==demand.end()?0:i->second);}
void need(U n,int h){++requests;if(h<=base(n)){++leafHits;return;}require(h<=ceiling(n),"archive insufficient");auto &v=demand[n];if(h>v){v=h;++improved;}}
void pair_need(U a,U b,int h,bool full){
 ++pairs;int u=paid(a),v=paid(b);if(u+v>=h)return;
 int A=ceiling(a),B=ceiling(b);require(A+B>=h,"pair lacks coverage");
 if(full){need(a,A);need(b,B);return;}
 // Demand only enough additional proof to close this pair. Prefer to avoid
 // introducing a new node, then prefer one-sided discharge, then smaller child.
 if(a==b){need(a,(h+1)/2);return;}
 int r=h-u-v, da=A-u, db=B-v;
 bool a_active=u>base(a), b_active=v>base(b);
 bool choose_a=(da>=r && (db<r || a_active || !b_active));
 if(choose_a){need(a,u+r);return;}
 if(db>=r){need(b,v+r);return;}
 if(b_active&&!a_active){int y=min(r,db);need(b,v+y);need(a,u+r-y);}
 else{int x=min(r,da);need(a,u+x);need(b,v+r-x);}
}
void enumerate(U n,int h,const vector<pair<U,int>>& f,int i,U d,bool full){
 if(d>n/d)return;
 if(i==(int)f.size()){if(d>1)pair_need(d,n/d,h,full);return;}
 auto [p,e]=f[i];for(int j=0;j<=e;j++){enumerate(n,h,f,i+1,d,full);if(j<e)d*=p;}
}
int main(int argc,char**argv){
 require(argc==5,"usage: slice k input output full|demand");int k=stoi(argv[1]);require(k>=21&&k<128,"unsupported k");budget=2*k;
 string mode=argv[4];require(mode=="full"||mode=="demand","unknown mode");bool full=mode=="full";
 load();buildSmall();ifstream in(argv[2]);require(bool(in),"missing archive");string line,s;int h;
 while(getline(in,line)){istringstream is(line);require(bool(is>>s>>h),"bad row");U n=number(s);require(n>S&&h>0&&h<=budget,"bad row range");Archived a{h,{}};U r=n;while(is>>s){U p=number(s);provePrime(p);require(r%p==0,"bad factors");r/=p;require(a.primes.empty()||a.primes.back()<=p,"unsorted factors");a.primes.push_back(p);}require(r==1,"incomplete factors");require(archive.emplace(n,move(a)).second,"duplicate row");}
 require(in.eof()&&!in.bad(),"read failure");ofstream out(argv[3]);require(bool(out),"output failure");need(U(1)<<k,2*k);
 // Strictly decreasing integers give a topological order. Every request
 // produced below belongs to a smaller integer, so demands are final on pop.
 while(!demand.empty()){
  // Retain processed requirements in a separate map? They never occur as
  // children of subsequent rows, so they can be erased after emission.
  auto it=demand.begin();U n=it->first;h=it->second;demand.erase(it);
  auto const &a=archive.at(n);if(full)h=a.bound;
  require(h>base(n)&&h<=a.bound,"invalid emitted bound");
  vector<pair<U,int>> f;for(U p:a.primes){if(!f.empty()&&f.back().first==p)++f.back().second;else f.emplace_back(p,1);}
  // The maximum-value bound includes every feasible smaller addend.
  int w=width(n,h-1);for(int x=1;x<=w;++x)pair_need(x,n-x,h,full);
  enumerate(n,h,f,0,1,full);
  out<<decimal(n)<<' '<<h;for(U p:a.primes)out<<' '<<decimal(p);out<<'\n';++emitted;
 }
 out.close();require(bool(out),"write failure");cout<<"mode="<<mode<<" input_rows="<<archive.size()<<" output_rows="<<emitted<<" pairs="<<pairs<<" requests="<<requests<<" updates="<<improved<<" base_hits="<<leafHits<<"\n";
}
