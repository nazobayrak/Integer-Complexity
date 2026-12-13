#include <boost/multiprecision/cpp_int.hpp>
#include <vector>
#include <iostream>
using namespace std;using boost::multiprecision::uint256_t;using I=uint256_t;
int main(){int K=280; vector<int> c(501,10000);vector<bool> add(501);c[1]=1;for(int n=2;n<=500;n++){int x=10000,y=10000;for(int a=1;a<=n/2;a++)x=min(x,c[a]+c[n-a]);for(int a=2;a*a<=n;a++)if(n%a==0)y=min(y,c[a]+c[n/a]);c[n]=min(x,y);add[n]=x<=y;}
vector<I>M(K+1);M[1]=1;M[2]=2;M[3]=3;M[4]=4;for(int i=5;i<=K;i++)M[i]=3*M[i-3];
struct Q{int k,e,a,t;I B;bool ok=true;};vector<Q> qs;for(int k=135;k<=140;k++){I N=I(1)<<k;for(int e=1;e<=(k==140?3:2);e++){int t=2*k-e;for(int a=1;a<=500;a++)if(M[t-c[a]]>=N-a)qs.push_back({k,e,a,t-c[a],N-a,true});}}
for(int m:{2,3,4,5,6,7,8,9,10,12,15,16,18,24,27,30,32,36,48,60,64,81,96,128}){vector<vector<I>> d(K+1,vector<I>(m)),p=d;d[1][1%m]=1;for(int l=2;l<=K;l++){for(int i=1;i<=l/2;i++){int j=l-i;for(int a=0;a<m;a++)if(d[i][a])for(int b=0;b<m;b++)if(d[j][b]){I u=d[i][a]+d[j][b];int r=(a+b)%m;if(u>d[l][r])d[l][r]=u;if(d[i][a]>=2&&d[j][b]>=2){I v=d[i][a]*d[j][b];r=(a*b)%m;if(v>p[l][r])p[l][r]=v;if(v>d[l][r])d[l][r]=v;}}}for(int r=0;r<m;r++){d[l][r]=max(d[l][r],d[l-1][r]);p[l][r]=max(p[l][r],p[l-1][r]);}}int cut=0;for(auto &q:qs)if(q.ok&&p[q.t][(q.B%m).convert_to<int>()]<q.B){q.ok=false;cut++;}cout<<"mod "<<m<<" removed "<<cut<<endl;}
for(int k=135;k<=140;k++)for(int e=1;e<=(k==140?3:2);e++){int all=0,ev=0;cout<<k<<" "<<e<<" P:";for(auto&q:qs)if(q.k==k&&q.e==e&&q.ok){all++;if(q.a%2==0)ev++;else if(q.a>1&&!add[q.a])cout<<" "<<q.a;}cout<<" total "<<all<<" even "<<ev<<endl;}}
