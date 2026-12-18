#include <gmpxx.h>
#include <iostream>
int main(int argc,char**argv){
    if(argc!=2)return 2;
    int k=std::stoi(argv[1]);
    if(k<1||k>175)return 2;
    std::cout<<"C "<<(mpz_class(1)<<k)<<" "<<2*k-1<<"\n";
}
