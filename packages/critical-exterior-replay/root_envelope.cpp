// Independent exact at-most-budget, root-conditioned maximum tables.
#include <boost/multiprecision/cpp_int.hpp>
#include <vector>
#include <iostream>
#include <algorithm>
using namespace std; using I=boost::multiprecision::uint256_t;
int main(int argc,char**argv){constexpr int B=280; for(int j=1;j<argc;j++){int m=stoi(argv[j]); if(m<1||m>256) return 2;
 vector<vector<I>> V(B+1,vector<I>(m)), A=V,P=V; V[1][1%m]=1;
 for(int b=2;b<=B;b++){V[b]=V[b-1];A[b]=A[b-1];P[b]=P[b-1];
  for(int i=1;i<=b/2;i++)for(int r=0;r<m;r++)if(V[i][r])for(int s=0;s<m;s++)if(V[b-i][s]){
   I x=V[i][r],y=V[b-i][s],z=x+y;int u=(r+s)%m;
   if(z>A[b][u])A[b][u]=z;if(z>V[b][u])V[b][u]=z;
   if(x>1&&y>1){z=x*y;u=r*s%m;if(z>P[b][u])P[b][u]=z;if(z>V[b][u])V[b][u]=z;}
  }
 }
 cout<<m<<'\n';for(auto *T:{&V,&A,&P})for(int r=0;r<m;r++){for(int b=0;b<=B;b++)cout<<(*T)[b][r]<<' ';cout<<'\n';}cerr<<"mod "<<m<<" done\n";
 }}
