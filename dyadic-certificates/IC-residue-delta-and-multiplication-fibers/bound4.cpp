#include <algorithm>
#include <chrono>
#include <cstdint>
#include <gmpxx.h>
#include <iostream>
#include <numeric>
#include <stdexcept>
#include <string>
#include <sys/resource.h>
#include <vector>
using Z=mpz_class;
using Clock=std::chrono::steady_clock;
using V=std::vector<Z>;
int main(int argc,char**argv){
 if(argc!=4)return 2;
 const int M=std::stoi(argv[1]),T=std::stoi(argv[2]),mode=std::stoi(argv[3]);
 if(M<2||M>1024||T<1||T>399||mode<0||mode>4)return 2;
 const auto beg=Clock::now();
 std::vector<V>D(T+1,V(M));D[1][1]=1;
 std::vector<int>rs(M*M),rp(M*M),g(M);
 for(int a=0;a<M;a++){g[a]=std::gcd(a,M);for(int b=0;b<M;b++){rs[a*M+b]=(a+b)%M;rp[a*M+b]=a*b%M;}}
 std::vector<std::vector<int>> order(T+1); std::vector<int> ds; for(int d=2;d<=M;d++)if(M%d==0)ds.push_back(d); std::vector<std::vector<std::vector<int>>> quotient; if(mode==4)quotient.resize(M+1); for(int d:ds)if(mode==4)quotient[d].resize(T+1);std::vector<Z> maxima(T+1);maxima[1]=1;
 auto sorted=[&](int t){auto &o=order[t];for(int x=0;x<M;x++) if(D[t][x]!=0 && (mode<3 || D[t][x]>D[t-1][x])) o.push_back(x);
   std::sort(o.begin(),o.end(),[&](int a,int b){return D[t][a]>D[t][b]||(D[t][a]==D[t][b]&&a<b);});
   if(mode==4)for(int d:ds){std::vector<unsigned char> seen(M/d);for(int b:o){int j=b%(M/d);if(!seen[j]){seen[j]=1;quotient[d][t].push_back(b);}}}
 };
 if(mode>=2)sorted(1);
 Z s,p,sCut,pCut;std::uint64_t ns=0,np=0,preS=0,preP=0,stop=0;
 const auto init=Clock::now();
 for(int t=2;t<=T;t++){
   V &R=D[t];R=D[t-1];
   Z low=0; V minprod;
   if(mode){low=*std::min_element(R.begin(),R.end());minprod.resize(M+1);
     for(int d=1;d<=M;d++)if(M%d==0){minprod[d]=R[0];for(int j=d;j<M;j+=d)if(R[j]<minprod[d])minprod[d]=R[j];}}
   for(int i=1;2*i<=t;i++){
     const V&A=D[i],&B=D[t-i];
     if(mode>=3&&(order[i].empty()||order[t-i].empty()))continue;
     const Z &aMax=mode>=3?A[order[i].front()]:maxima[i], &bMax=mode>=3?B[order[t-i].front()]:maxima[t-i];
     bool add=true;
     if(mode){mpz_add(s.get_mpz_t(),aMax.get_mpz_t(),bMax.get_mpz_t());preS++;add=s>low;}
     for(int a=0;a<M;a++)if(A[a]!=0&&(mode<3||A[a]>D[i-1][a])){
       bool mul=true;
       if(mode){mpz_mul(p.get_mpz_t(),A[a].get_mpz_t(),bMax.get_mpz_t());preP++;mul=p>minprod[g[a]];}
       if(!add&&!mul)continue;
       auto push=[&](int b,bool as,bool ms){
         int at=a*M+b;
         if(as){ns++;mpz_add(s.get_mpz_t(),A[a].get_mpz_t(),B[b].get_mpz_t());if(s>R[rs[at]])R[rs[at]]=s;}
         if(ms){np++;mpz_mul(p.get_mpz_t(),A[a].get_mpz_t(),B[b].get_mpz_t());if(p>R[rp[at]])R[rp[at]]=p;}
       };
       if(mode<2){for(int b=0;b<M;b++)if(B[b]!=0)push(b,add,mul);}
       else if(mode==4){
         if(add){mpz_sub(sCut.get_mpz_t(),low.get_mpz_t(),A[a].get_mpz_t());for(int b:order[t-i]){if(B[b]<=sCut){stop++;break;}push(b,true,false);}}
         if(mul){mpz_fdiv_q(pCut.get_mpz_t(),minprod[g[a]].get_mpz_t(),A[a].get_mpz_t());const auto &o=g[a]==1?order[t-i]:quotient[g[a]][t-i];for(int b:o){if(B[b]<=pCut){stop++;break;}push(b,false,true);}}
       }
       else{
         if(add)mpz_sub(sCut.get_mpz_t(),low.get_mpz_t(),A[a].get_mpz_t());
         if(mul)mpz_fdiv_q(pCut.get_mpz_t(),minprod[g[a]].get_mpz_t(),A[a].get_mpz_t());
         for(int b:order[t-i]){
           bool as=add&&B[b]>sCut,ms=mul&&B[b]>pCut;
           if(!as&&!ms){stop++;break;}
           push(b,as,ms);
         }
       }
     }
   }
   if(mode)maxima[t]=*std::max_element(R.begin(),R.end());if(mode>=2)sorted(t);
 }
 const auto compute=Clock::now();
 for(const auto &r:D){for(const auto&z:r)std::cout<<z<<" ";std::cout<<"\n";}
 std::cout.flush();const auto done=Clock::now();rusage ru{};getrusage(RUSAGE_SELF,&ru);
 auto sec=[](auto a,auto b){return std::chrono::duration<double>(b-a).count();};
 std::cerr<<"{\"m\":"<<M<<",\"t\":"<<T<<",\"mode\":"<<mode<<",\"setup\":"<<sec(beg,init)
 <<",\"compute\":"<<sec(init,compute)<<",\"write\":"<<sec(compute,done)<<",\"rssKiB\":"<<ru.ru_maxrss
 <<",\"adds\":"<<ns<<",\"products\":"<<np<<",\"preAdd\":"<<preS<<",\"preProduct\":"<<preP<<",\"orderedStops\":"<<stop<<"}\n";
}
