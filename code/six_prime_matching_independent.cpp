#include <bits/stdc++.h>
using namespace std; using ll=long long;
ll E[64]; int C[5001], memo[64]; unordered_map<ll,int> failBudget; long long calls=0;
bool can(ll n,int l){++calls;if(l<1||n>E[l])return false;if(n<=5000)return C[n]<=l;
 auto it=failBudget.find(n);if(it!=failBudget.end()&&it->second>=l)return false;
 for(int a=1;a<=l/2;a++){int b=l-a;if(E[a]+E[b]<n)continue;for(ll x=max(1LL,n-E[b]);x<=E[a]&&x<n;x++)if(can(x,a)&&can(n-x,b))return true;}
 for(ll a=2;a<=n/a;a++)if(n%a==0){ll b=n/a;int lo=lower_bound(E+1,E+64,a)-E,hi=l-(lower_bound(E+1,E+64,b)-E);for(int k=lo;k<=hi;k++)if(can(a,k)&&can(b,l-k))return true;}
 failBudget[n]=max(failBudget[n],l);return false;
}
int single[6]={5,6,8,11,15,20};int edge[6][6];
int match(int mask){if(!mask)return 0;if(memo[mask])return memo[mask];int i=__builtin_ctz((unsigned)mask),rem=mask^(1<<i),v=single[i]+match(rem);for(int j=i+1;j<6;j++)if((rem>>j&1)&&edge[i][j])v=min(v,edge[i][j]+match(rem^(1<<j)));return memo[mask]=v;}
int main(){E[1]=1;for(int l=2;l<64;l++)for(int a=1;a<l;a++)E[l]=max({E[l],E[a]+E[l-a],E[a]*E[l-a]});fill(C,C+5001,1000000);C[1]=1;for(int n=2;n<=5000;n++){for(int a=1;a<=n/2;a++)C[n]=min(C[n],C[a]+C[n-a]);for(int a=2;a<=n/a;a++)if(n%a==0)C[n]=min(C[n],C[a]+C[n/a]);}
 edge[0][2]=12;edge[0][5]=23;edge[2][5]=26;edge[1][3]=16;edge[1][4]=20;edge[3][4]=25;edge[4][5]=34;int p[6]={5,7,11,31,103,443};int count=0;
 for(int mask=1;mask<64;mask++){ll m=1;for(int i=0;i<6;i++)if(mask>>i&1)m*=p[i];int l=match(mask)-1;for(ll n=m;n<=E[l];n+=m){++count;if(can(n,l)){cerr<<"FAIL "<<mask<<" "<<n<<" "<<l<<endl;return 1;}}}
 cout<<"Independent C++ PASS: 63 subsets, "<<count<<" multiples excluded; "<<calls<<" recursive calls; "<<failBudget.size()<<" failed-budget cache entries\n";
}

