#include <algorithm>
#include <vector>
#include <iostream>
using namespace std;
int main(int argc,char**argv){int p=atoi(argv[1]),q=atoi(argv[2]),u=atoi(argv[3]),v=atoi(argv[4]),M=p*q;vector<vector<int>> S(M,vector<int>(u+1,v));S[1][0]=1;S[1][1]=0;for(int i=2;i<=u;i++)S[1][i]=-1;int rounds=0;bool changed;
do{changed=false;rounds++;for(int a=0;a<M;a++)for(int b=a;b<M;b++)for(int op=0;op<2;op++){
int r=op?a*b%M:(a+b)%M;vector<int> F(u+1,-1);int A=a%p==0,B=b%p==0,C=a%q==0,D=b%q==0;
for(int i=0;i<=u;i++)if(S[a][i]>=0)for(int j=0;j<=u;j++)if(S[b][j]>=0){int x,y;int h=S[a][i],k=S[b][j];if(!op){x=i+j;y=h+k;}else{x=A?(B?min(i,j):i):(B?j:i+j);y=C?(D?min(h,k):h):(D?k:h+k);}x=min(u,x);y=min(v,y);F[x]=max(F[x],y);}
for(int i=u-1;i>=0;i--)F[i]=max(F[i],F[i+1]);for(int i=0;i<=u;i++)if(S[r][i]>F[i]){S[r][i]=F[i];changed=true;}
} }while(changed);
int count=0;for(int a=0;a<M;a++)for(int i=0;i<=u;i++)count+=S[a][i]+1;
for(int r=0;r<M;r++){int i=r%p==0?u:0,j=r%q==0?v:0;if(S[r][i]<j){cout<<"FAIL residue "<<r<<" "<<S[r][i]<<" < "<<j<<" rounds "<<rounds<<endl;return 1;}}
cout<<"PASS "<<p<<","<<q<<" coeff "<<u<<","<<v<<" rounds "<<rounds<<" states "<<count<<endl;
}

