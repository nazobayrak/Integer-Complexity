// Stream the affine families f=a+v*3^j, retaining only target divisors.
#include <gmpxx.h>
#include <iostream>
#include <vector>
#include <algorithm>
#include <map>
using namespace std;
using Z=mpz_class;
int main(){int K,Q,R; if(!(cin>>K>>Q>>R))return 1;
 vector<Z> ns(Q),cut(K+1),p3(K+1);for(auto&x:ns)cin>>x;Z P=1,maxn=0;for(auto n:ns){P*=n;maxn=max(maxn,n);}for(auto &x:cut)cin>>x;
 vector<vector<Z>> reps(K+1);for(int i=0;i<R;i++){Z v;int c;cin>>v>>c;if(c<0||c>K)return 2;reps[c].push_back(v);}for(auto&v:reps)sort(v.begin(),v.end());p3[0]=1;for(int j=1;j<=K;j++)p3[j]=p3[j-1]*3;
 int ca[]={0,1,2,3,4,5,5};unsigned long long candidates=0,batch_pass=0,mods=0;
 vector<map<Z,int>> hits(Q);
 for(int c=2;c<=K;c++){if(cut[c]>maxn/2)continue;for(int a=1;a<=6;a++){int b=c-ca[a];if(b<2)continue;for(int j=0;3*j<=b;j++){
  auto &vs=reps[b-3*j];if(vs.empty())continue;const Z&scale=p3[j];Z lo=max(cut[c],Z(513));lo=max(lo,Z(2*a));Z vlo=(lo-a+scale-1)/scale;
  auto it=lower_bound(vs.begin(),vs.end(),vlo);for(;it!=vs.end();it++){Z f=*it*scale+a;if(f>maxn/2)break;candidates++;
   if(!mpz_divisible_p(P.get_mpz_t(),f.get_mpz_t()))continue;batch_pass++;
   for(int q=0;q<Q;q++){if(f>ns[q]/2)continue;mods++;if(mpz_divisible_p(ns[q].get_mpz_t(),f.get_mpz_t())){auto i=hits[q].find(f);if(i==hits[q].end()||i->second>c)hits[q][f]=c;}}
  }
 }}}
 for(int q=0;q<Q;q++)for(auto&[f,c]:hits[q])cout<<q<<' '<<f<<' '<<c<<'\n';cerr<<"candidates "<<candidates<<" batch_pass "<<batch_pass<<" target_mods "<<mods<<'\n';
}
