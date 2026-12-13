// Exact distinct-value frontier: no external tables or primality assumptions.
#include <boost/multiprecision/cpp_int.hpp>
#include <array>
#include <vector>
#include <iostream>
#include <algorithm>
#include <stdexcept>
using I=boost::multiprecision::uint256_t;
constexpr int R=4;
using Row=std::array<I,R>;
void insert(Row& a,const I& x){if(x<=a.back())return;for(int i=0;i<R;i++){if(x==a[i])return;if(x>a[i]){for(int j=R-1;j>i;--j)a[j]=a[j-1];a[i]=x;return;}}}
void combine(const Row& a,const Row& b,Row& out,bool mul){
 for(const I& x:a){if(x==0||(mul&&x<2))break;
  I top=mul?I(x*b[0]):I(x+b[0]); if(!b[0]||top<=out.back())break;
  for(const I& y:b){if(y==0||(mul&&y<2))break;I z=mul?I(x*y):I(x+y);if(z<=out.back())break;insert(out,z);}
 }
}
int main(int argc,char**argv){int L=argc>1?std::stoi(argv[1]):280,m=argc>2?std::stoi(argv[2]):16;if(L<1||L>280||m<1||m>128)throw std::invalid_argument("domain");
 std::vector<std::vector<Row>> D(L+1,std::vector<Row>(m)),A=D,P=D;D[1][1%m][0]=1;
 for(int l=2;l<=L;l++){D[l]=D[l-1];A[l]=A[l-1];P[l]=P[l-1];for(int i=1;i<=l/2;i++){int j=l-i;for(int r=0;r<m;r++)if(D[i][r][0])for(int s=0;s<m;s++)if(D[j][s][0]){
 combine(D[i][r],D[j][s],A[l][(r+s)%m],false);combine(D[i][r],D[j][s],P[l][r*s%m],true);
 }}for(int r=0;r<m;r++){for(auto x:A[l][r])insert(D[l][r],x);for(auto x:P[l][r])insert(D[l][r],x);}}
 for(int l=1;l<=L;l++)for(int r=0;r<m;r++){std::cout<<l<<' '<<r;for(auto* t:{&D,&A,&P})for(auto x:(*t)[l][r])std::cout<<' '<<x;std::cout<<'\n';}
}
