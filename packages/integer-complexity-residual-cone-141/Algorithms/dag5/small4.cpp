// Exact small-table generation, no big-integer catalogue parsing.
#include <algorithm>
#include <iostream>
#include <vector>
#include <cstdint>
using namespace std;
int main(){constexpr int S=2000000; vector<int> M(101);M[1]=1;M[2]=2;M[3]=3;M[4]=4;for(int i=5;i<=100;++i)M[i]=min(S,3*M[i-3]);vector<uint8_t> c(S+1,100);c[0]=0;c[1]=1;
for(int n=2;n<=S;++n){int v=min(int(c[n]),1+c[n-1]);int w=0,t=v-1;for(int i=1;i<t&&M[t-i]>=(n+1)/2;++i)if(M[i]+M[t-i]>=n)w=min(M[i],n/2);for(int a=2;a<=w;++a)v=min(v,c[a]+c[n-a]);c[n]=v;for(int j=2;j<=n&&j<=S/n;++j)c[n*j]=min(int(c[n*j]),v+c[j]);}cout.write(reinterpret_cast<char*>(c.data()),c.size());return !cout;}
