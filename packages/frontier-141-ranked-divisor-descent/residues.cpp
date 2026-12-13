#include <boost/multiprecision/cpp_int.hpp>
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std; using U=boost::multiprecision::uint256_t;
int main(int argc,char**argv){int m=atoi(argv[1]), L=289; vector<vector<U>> f(L+1,vector<U>(m)),g=f; f[1][1%m]=1;
for(int c=2;c<=L;c++) {f[c]=f[c-1]; g[c]=g[c-1]; for(int i=1;i<=c/2;i++) for(int a=0;a<m;a++) if(f[i][a]) for(int b=0;b<m;b++) if(f[c-i][b]) {U x=f[i][a]+f[c-i][b];int r=(a+b)%m;if(x>f[c][r])f[c][r]=x; if(f[i][a]>1 && f[c-i][b]>1){x=f[i][a]*f[c-i][b];r=(a*b)%m;if(x>f[c][r])f[c][r]=x;if(x>g[c][r])g[c][r]=x;}}}
for(int c=1;c<=L;c++)for(int r=0;r<m;r++)cout<<c<<' '<<r<<' '<<f[c][r]<<' '<<g[c][r]<<'\n';}
