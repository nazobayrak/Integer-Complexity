// Exact root-conditioned growth tables. Fixed-width arithmetic is safe for L<=280.
#include <boost/multiprecision/cpp_int.hpp>
#include <iostream>
#include <vector>
#include <array>
#include <stdexcept>
using namespace std;
template<class I> int run(int argc,char**argv){if(argc<3)return 1;int K=stoi(argv[1]);if(K<1)return 2;for(int z=2;z<argc;z++){int m=stoi(argv[z]);if(m<2||m>128)return 2;vector<vector<array<I,3>>> d(K+1,vector<array<I,3>>(m));d[1][1%m][0]=1;for(int l=2;l<=K;l++){for(int i=1;i<=l/2;i++){int j=l-i;for(int a=0;a<m;a++)for(int b=0;b<m;b++){I x=d[i][a][0],y=d[j][b][0];if(!x||!y||(i==j&&a>b))continue;int r=(a+b)%m;d[l][r][1]=max(d[l][r][1],I(x+y));if(x>1&&y>1){r=(a*b)%m;d[l][r][2]=max(d[l][r][2],I(x*y));}}}for(int r=0;r<m;r++){for(int k=1;k<3;k++)d[l][r][k]=max(d[l][r][k],d[l-1][r][k]);d[l][r][0]=max({d[l-1][r][0],d[l][r][1],d[l][r][2]});}}for(int l=0;l<=K;l++)for(int r=0;r<m;r++)cout<<m<<' '<<l<<' '<<r<<' '<<boost::multiprecision::cpp_int(d[l][r][0])<<' '<<boost::multiprecision::cpp_int(d[l][r][1])<<' '<<boost::multiprecision::cpp_int(d[l][r][2])<<'\n';}return !cout;}

int main(int argc,char**argv){if(argc<3)return 1;int k=stoi(argv[1]);if(k<1)return 2; // 3^(k/3) < 2^(2k/3). Conservative exact guard.
if(k<=190)return run<__uint128_t>(argc,argv);if(k<=380)return run<boost::multiprecision::uint256_t>(argc,argv);return run<boost::multiprecision::cpp_int>(argc,argv);}
