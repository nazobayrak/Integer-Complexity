// Reference recurrence: exact-length maxima with arbitrary precision, full ordered splits;
// running maxima are taken only when serializing. No search indexing code is shared.
#include <boost/multiprecision/cpp_int.hpp>
#include <iostream>
#include <vector>
#include <array>
using namespace std;using I=boost::multiprecision::cpp_int;
int main(int argc,char**argv){if(argc<3)return 1;int K=stoi(argv[1]);if(K<1||K>280)return 2;for(int z=2;z<argc;z++){int m=stoi(argv[z]);if(m<2||m>128)return 2;vector<vector<array<I,3>>> v(K+1,vector<array<I,3>>(m));v[1][1%m][0]=1;for(int l=2;l<=K;l++){for(int i=1;i<l;i++)for(int a=0;a<m;a++)if(v[i][a][0]!=0)for(int b=0;b<m;b++)if(v[l-i][b][0]!=0){const I &x=v[i][a][0],&y=v[l-i][b][0];I s=x+y;auto &row=v[l][(a+b)%m];if(s>row[1])row[1]=s;if(x>1&&y>1){I p=x*y;auto &pout=v[l][(a*b)%m];if(p>pout[2])pout[2]=p;}}for(auto &r:v[l])r[0]=max(r[1],r[2]);}vector<array<I,3>> best(m);for(int l=0;l<=K;l++)for(int r=0;r<m;r++){for(int t=0;t<3;t++)best[r][t]=max(best[r][t],v[l][r][t]);cout<<m<<' '<<l<<' '<<r<<' '<<best[r][0]<<' '<<best[r][1]<<' '<<best[r][2]<<'\n';}}return !cout;}
