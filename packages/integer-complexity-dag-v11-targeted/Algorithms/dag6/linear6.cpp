// Independent product coverage: direct linear divisor scan, no defect ordering or GCD tree.
#include <gmpxx.h>
#include <iostream>
#include <vector>
using namespace std;
int main(){size_t A,Q;if(!(cin>>A>>Q))return 1;vector<mpz_class> f(A),n(Q);vector<int> c(A),t(Q);for(size_t i=0;i<A;i++)cin>>f[i]>>c[i];for(size_t j=0;j<Q;j++)cin>>n[j]>>t[j];for(size_t j=0;j<Q;j++){mpz_class half=n[j]/2;for(size_t i=0;i<A;i++){if(f[i]>half)break;if(c[i]>t[j]-2)continue;if(mpz_divisible_p(n[j].get_mpz_t(),f[i].get_mpz_t()))cout<<j<<' '<<f[i]<<' '<<c[i]<<'\n';}}return !cout;}
