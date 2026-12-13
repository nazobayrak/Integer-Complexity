// Exact rational-defect thresholds. Compute ceil(3^((100*t-399)/300)).
#include <gmpxx.h>
#include <iostream>
int main(int argc,char**argv){if(argc!=2)return 1;int K=std::stoi(argv[1]);for(int t=0;t<=K;t++){if(100LL*t<=399){std::cout<<1<<'\n';continue;}mpz_class p,z;mpz_ui_pow_ui(p.get_mpz_t(),3,100ULL*t-399);int exact=mpz_root(z.get_mpz_t(),p.get_mpz_t(),300);if(!exact)++z;std::cout<<z<<'\n';}}
