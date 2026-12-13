#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main(){int N=10000; vector<int>C(N+1);C[1]=1; for(int n=2;n<=N;++n){int best=C[n-1]+1;for(int a=2;a<=n/2;++a)best=min(best,C[a]+C[n-a]);for(int a=2;a*a<=n;++a)if(n%a==0)best=min(best,C[a]+C[n/a]); C[n]=best;} for(int p:{2,3})for(int threshold:{0,-1}) {for(int n=p;n<=N;n+=p)if(C[n]-C[n/p]<=threshold){cout<<p<<' '<<threshold<<' '<<n<<' '<<C[n]<<' '<<C[n/p]<<'\n';break;}} for(int n:{2188,1094,547})cout<<n<<' '<<C[n]<<'\n';}
