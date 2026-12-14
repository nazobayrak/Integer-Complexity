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
 if(M<2||M>1024||T<1||T>399||mode<0||mode>2)return 2;
 const auto beg=Clock::now();
 std::vector<V>D(T+1,V(M)),D2(T+1,V(M));D[1][1]=1;
 std::vector<int>rs(M*M),rp(M*M),g(M);
 for(int a=0;a<M;a++){g[a]=std::gcd(a,M);for(int b=0;b<M;b++){rs[a*M+b]=(a+b)%M;rp[a*M+b]=a*b%M;}}
 std::vector<std::vector<int>> order(T+1);std::vector<Z> maxima(T+1);maxima[1]=1;
 auto sorted=[&](int t){auto &o=order[t];for(int x=0;x<M;x++) if(D[t][x]!=0) o.push_back(x);
   std::sort(o.begin(),o.end(),[&](int a,int b){return D[t][a]>D[t][b]||(D[t][a]==D[t][b]&&a<b);});};
 if(mode==2)sorted(1);
 Z s,p,sCut,pCut;std::uint64_t ns=0,np=0,preS=0,preP=0,stop=0;
 const auto init=Clock::now();
 for(int t=2;t<=T;t++){
   V &R=D[t],&S=D2[t];R=D[t-1];S=D2[t-1];
   Z low=0; V minprod;
   if(mode){low=*std::min_element(S.begin(),S.end());minprod.resize(M+1);
     for(int d=1;d<=M;d++)if(M%d==0){minprod[d]=S[0];for(int j=d;j<M;j+=d)if(S[j]<minprod[d])minprod[d]=S[j];}}
   for(int i=1;2*i<=t;i++){
     const V&A=D[i],&B=D[t-i],&A2=D2[i],&B2=D2[t-i];
     bool add=true;
     if(mode){mpz_add(s.get_mpz_t(),maxima[i].get_mpz_t(),maxima[t-i].get_mpz_t());preS++;add=s>low;}
     for(int a=0;a<M;a++)if(A[a]!=0){
       bool mul=true;
       if(mode){mpz_mul(p.get_mpz_t(),A[a].get_mpz_t(),maxima[t-i].get_mpz_t());preP++;mul=p>minprod[g[a]];}
       if(!add&&!mul)continue;
       auto push=[&](int b,bool as,bool ms){
         const int at=a*M+b;
         auto tryAdd=[&](const Z& x,const Z& y, int d){
           ns++;mpz_add(s.get_mpz_t(),x.get_mpz_t(),y.get_mpz_t());
           if(s>R[d]){S[d]=R[d];R[d]=s;}else if(s<R[d]&&s>S[d]) S[d]=s;
         };
         auto tryMul=[&](const Z& x,const Z& y,int d){
           np++;mpz_mul(p.get_mpz_t(),x.get_mpz_t(),y.get_mpz_t());
           if(p>R[d]){S[d]=R[d];R[d]=p;}else if(p<R[d]&&p>S[d]) S[d]=p;
         };
         if(as){tryAdd(A[a],B[b],rs[at]);if(A2[a]>0)tryAdd(A2[a],B[b],rs[at]);if(B2[b]>0)tryAdd(A[a],B2[b],rs[at]);}
         if(ms){tryMul(A[a],B[b],rp[at]);if(A2[a]>0)tryMul(A2[a],B[b],rp[at]);if(B2[b]>0)tryMul(A[a],B2[b],rp[at]);}
       };
       if(mode<2){for(int b=0;b<M;b++)if(B[b]!=0)push(b,add,mul);}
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
   if(mode)maxima[t]=*std::max_element(R.begin(),R.end());if(mode==2)sorted(t);
 }
 const auto compute=Clock::now();
 for(const auto &r:D){for(const auto&z:r)std::cout<<z<<" ";std::cout<<"\n";}
 for(const auto &r:D2){for(const auto&z:r)std::cout<<z<<" ";std::cout<<"\n";}
 std::cout.flush();const auto done=Clock::now();rusage ru{};getrusage(RUSAGE_SELF,&ru);
 auto sec=[](auto a,auto b){return std::chrono::duration<double>(b-a).count();};
 std::cerr<<"{\"m\":"<<M<<",\"t\":"<<T<<",\"mode\":"<<mode<<",\"setup\":"<<sec(beg,init)
 <<",\"compute\":"<<sec(init,compute)<<",\"write\":"<<sec(compute,done)<<",\"rssKiB\":"<<ru.ru_maxrss
 <<",\"adds\":"<<ns<<",\"products\":"<<np<<",\"preAdd\":"<<preS<<",\"preProduct\":"<<preP<<",\"orderedStops\":"<<stop<<"}\n";
}
