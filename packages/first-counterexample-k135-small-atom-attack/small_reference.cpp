// Independently compute C(n) via explicit divisor enumeration and exact
// maximum-value bound on the additive split. C(n) is computed in increasing n.
#include <algorithm>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;
int main(int argc,char**argv){int N=argc>1?atoi(argv[1]):2000000;if(N<2||N>10000000)return 2;
 vector<int> spf(N+1),C(N+1),M(101);M[1]=1;M[2]=2;M[3]=3;M[4]=4;
 for(int i=5;i<=100;i++)M[i]=min(N,3*M[i-3]);
 for(int i=2;i<=N;i++)if(!spf[i]){spf[i]=i;if(i<=N/i)for(int j=i*i;j<=N;j+=i)if(!spf[j])spf[j]=i;}
 C[1]=1;vector<int> ds;ds.reserve(256);
 for(int n=2;n<=N;n++){
  int h=C[n-1]+1;ds.clear();ds.push_back(1);int q=n;
  while(q>1){int p=spf[q],m=ds.size(),power=1;while(q%p==0){q/=p;power*=p;for(int j=0;j<m;j++)ds.push_back(ds[j]*power);}}
  for(int d:ds)if(d>1&&d<=n/d)h=min(h,C[d]+C[n/d]);
  int budget=h-1,w=0;for(int i=1;i<budget;i++)if(2LL*M[budget-i]>=n&&M[i]+M[budget-i]>=n)w=max(w,min(n/2,M[i]));
  for(int a=1;a<=w;a++)h=min(h,C[a]+C[n-a]);C[n]=h;
 }
 for(int c:C){if(c>255)return 3;cout.put(char(c));}return !cout;
}
