#include <algorithm>
#include <vector>
#include <iostream>
using namespace std;
int main(int argc,char**argv){int p=atoi(argv[1]),q=atoi(argv[2]),t=atoi(argv[3]),u=atoi(argv[4]),v=atoi(argv[5]),w=atoi(argv[6]),M=p*q*t,K=(u+1)*(v+1);vector<vector<int>> S(M,vector<int>(K,w));auto idx=[&](int i,int j){return i*(v+1)+j;};for(int i=0;i<=u;i++)for(int j=0;j<=v;j++)S[1][idx(i,j)]=i+j==0?1:i+j==1?0:-1;int rounds=0;bool changed;vector<int> F(K);
auto combine=[](int a,int b,bool A,bool B){return A?(B?min(a,b):a):(B?b:a+b);};
do{changed=false;rounds++;for(int a=0;a<M;a++)for(int b=a;b<M;b++)for(int op=0;op<2;op++){
int r=op?a*b%M:(a+b)%M;fill(F.begin(),F.end(),-1);bool A=a%p==0,B=b%p==0,C=a%q==0,D=b%q==0,E=a%t==0,G=b%t==0;
for(int i=0;i<=u;i++)for(int j=0;j<=v;j++){int h=S[a][idx(i,j)];if(h<0)continue;for(int k=0;k<=u;k++){int x=min(u,op?combine(i,k,A,B):i+k);for(int l=0;l<=v;l++){int z=S[b][idx(k,l)];if(z<0)continue;int y=min(v,op?combine(j,l,C,D):j+l),s=min(w,op?combine(h,z,E,G):h+z);F[idx(x,y)]=max(F[idx(x,y)],s);}}}
for(int i=u;i>=0;i--)for(int j=v;j>=0;j--){if(i<u)F[idx(i,j)]=max(F[idx(i,j)],F[idx(i+1,j)]);if(j<v)F[idx(i,j)]=max(F[idx(i,j)],F[idx(i,j+1)]);}
for(int i=0;i<K;i++)if(S[r][i]>F[i]){S[r][i]=F[i];changed=true;}
}}while(changed);
long long count=0;for(auto &s:S)for(int h:s)count+=h+1;for(int r=0;r<M;r++){int i=r%p==0?u:0,j=r%q==0?v:0,k=r%t==0?w:0;if(S[r][idx(i,j)]<k){cout<<"FAIL residue "<<r<<" rounds "<<rounds<<endl;return 1;}}
cout<<"PASS "<<p<<","<<q<<","<<t<<" coeff "<<u<<","<<v<<","<<w<<" rounds "<<rounds<<" states "<<count<<endl;
}

