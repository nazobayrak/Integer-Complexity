// Exact top-4 distinct residue values, for pure-power product-root exteriors.
#include <boost/multiprecision/cpp_int.hpp>
#include <array>
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std; using I=boost::multiprecision::uint256_t;
constexpr int K=4,B=280;
using Rank=array<I,K>;
void put(Rank &v,const I& x){if(x<=v[K-1])return;for(int j=0;j<K;j++){if(v[j]==x)return;if(v[j]<x){for(int h=K-1;h>j;h--)v[h]=v[h-1];v[j]=x;return;}}}
struct Query{int k,e,a,t;I n;bool base=true,rank=true;};
int main(){
 vector<I>M(B+1);for(int b=1;b<=4;b++)M[b]=b;for(int b=5;b<=B;b++)M[b]=3*M[b-3];
 vector<int>C(501,10000);C[1]=1;for(int n=2;n<=500;n++){for(int a=1;a<=n/2;a++)C[n]=min(C[n],C[a]+C[n-a]);for(int a=2;a*a<=n;a++)if(n%a==0)C[n]=min(C[n],C[a]+C[n/a]);}
 vector<Query> q;
 for(int k=135;k<=140;k++)for(int e=1;e<=(k==140?3:2);e++){
  I N=I(1)<<k;int t=2*k-e;I w=0;for(int i=1;i<t;i++)if(M[i]+M[t-i]>=N && 2*M[t-i]>=N)w=max(w,M[i]);w=min(w,N/2);
  if(w>500)throw runtime_error("small table too short");int width=w.convert_to<int>();cout<<"width "<<k<<" "<<e<<" "<<width<<"\n";
  for(int a=1;a<=width;a++)if(M[t-C[a]]>=N-a)q.push_back({k,e,a,t-C[a],N-a});
 }
 for(int m:{2,3,5,7,11,13,17,19}){
  vector<vector<Rank>> V(B+1,vector<Rank>(m)),P=V;V[1][1%m][0]=1;
  for(int b=2;b<=B;b++){
   V[b]=V[b-1];P[b]=P[b-1];
   for(int i=1;i<=b/2;i++)for(int r=0;r<m;r++)for(int s=0;s<m;s++){
    auto& X=V[i][r];auto& Y=V[b-i][s];auto &A=V[b][(r+s)%m];auto &T=P[b][(r*s)%m];auto &U=V[b][(r*s)%m];
    for(int h=0;h<K && X[h]!=0;h++)for(int j=0;j<K-h && Y[j]!=0;j++){
      put(A,X[h]+Y[j]);if(X[h]>1 && Y[j]>1){I z=X[h]*Y[j];put(T,z);put(U,z);}
    }
   }
  }
  int base=0,rank=0,holes=0;for(auto& x:q){auto& p=P[x.t][(x.n%m).convert_to<int>()];if(x.n>p[0]){x.base=false;x.rank=false;}else if(x.n>p[K-1] && find(p.begin(),p.end(),x.n)==p.end()){if(x.rank)holes++;x.rank=false;}base+=x.base;rank+=x.rank;}
  cout<<"mod "<<m<<" max survivors "<<base<<" rank survivors "<<rank<<" new hole cuts "<<holes<<endl;
 }
 for(auto& x:q)if(x.base && !x.rank)cout<<"additional final exclusion "<<x.k<<" "<<x.e<<" "<<x.a<<"\n";
}
