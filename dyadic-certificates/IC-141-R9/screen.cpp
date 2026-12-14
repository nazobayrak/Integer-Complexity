// g++ -O3 -std=c++17 replay.cpp -lgmpxx -lgmp -o replay && ./replay
#include <cassert>
#include <cstdint>
#include <gmpxx.h>
#include <iostream>
#include <set>
#include <sstream>
#include <string>
#include <vector>
using Z=mpz_class;
int main(int argc,char**argv){if(argc!=2)return 2;int M=std::stoi(argv[1]);if(M<2||M>1024)return 2;constexpr int T=255;
std::vector<std::vector<Z>> D(T+1,std::vector<Z>(M));D[1][1]=1;
std::vector<int> sres(M*M),pres(M*M);
for(int a=0;a<M;a++)for(int b=0;b<M;b++){sres[a*M+b]=(a+b)%M;pres[a*M+b]=a*b%M;}
Z s,p;
for(int t=2;t<=T;t++){
 auto &row=D[t];row=D[t-1];
 for(int i=1;2*i<=t;i++){
  auto&A=D[i];auto&B=D[t-i];
  for(int a=0;a<M;a++)if(A[a]!=0)for(int b=0;b<M;b++)if(B[b]!=0){
   const int v=a*M+b;
   mpz_add(s.get_mpz_t(),A[a].get_mpz_t(),B[b].get_mpz_t());
   mpz_mul(p.get_mpz_t(),A[a].get_mpz_t(),B[b].get_mpz_t());
   if(s>row[sres[v]])row[sres[v]]=s;
   if(p>row[pres[v]])row[pres[v]]=p;
  }
 }
}

for(auto &row:D){for(auto& z:row)std::cout<<z<<" ";std::cout<<"\n";}}

