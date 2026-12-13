// Fast bounded factoring proposals. Independent Lucas replay remains mandatory.
#include <gmpxx.h>
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
static vector<unsigned> ps;
static long work;
mpz_class rho(const mpz_class &n,unsigned c){
 mpz_class x=2+c,y=x,q=1,g=1,d;unsigned long r=1;
 auto step=[&](mpz_class &v){v=(v*v+c)%n;--work;};
 while(g==1&&work>0){x=y;for(unsigned long i=0;i<r&&work>0;i++)step(y);for(unsigned long k=0;k<r&&work>0&&g==1;){mpz_class save=y;q=1;unsigned long len=min(32UL,r-k);for(unsigned long i=0;i<len&&work>0;i++){step(y);d=x-y;q=(q*d)%n;}mpz_gcd(g.get_mpz_t(),q.get_mpz_t(),n.get_mpz_t());if(g==n){g=1;for(unsigned long i=0;i<len&&work>0&&g==1;i++){step(save);d=x-save;mpz_gcd(g.get_mpz_t(),d.get_mpz_t(),n.get_mpz_t());}return g==n?mpz_class(0):g;}k+=len;}r*=2;}
 return g>1&&g<n?g:mpz_class(0);
}
bool split(mpz_class n,vector<mpz_class>&out){if(n==1)return true;for(unsigned p:ps){while(mpz_divisible_ui_p(n.get_mpz_t(),p)){out.emplace_back(p);n/=p;}if(n==1)return true;if(n<mpz_class(p)*p){out.push_back(n);return true;}}
 if(mpz_probab_prime_p(n.get_mpz_t(),25)){out.push_back(n);return true;}
 if(mpz_perfect_square_p(n.get_mpz_t())){mpz_class d;mpz_sqrt(d.get_mpz_t(),n.get_mpz_t());vector<mpz_class>half;if(!split(d,half))return false;out.insert(out.end(),half.begin(),half.end());out.insert(out.end(),half.begin(),half.end());return true;}
 for(unsigned c=1;c<=5&&work>0;c++){mpz_class d=rho(n,c);if(d>1&&d<n){return split(d,out)&&split(mpz_class(n/d),out);}}return false;}
int main(){for(unsigned p=2;p<=997;p++){bool yes=true;for(unsigned q:ps){if(q*q>p)break;if(p%q==0){yes=false;break;}}if(yes)ps.push_back(p);}cout<<"READY"<<endl;mpz_class n;while(cin>>n>>work){if(n<1||work<0||work>10000000)return 2;vector<mpz_class>out;if(!split(n,out)){cout<<"UNKNOWN"<<endl;continue;}sort(out.begin(),out.end());cout<<out.size();for(auto &p:out)cout<<' '<<p;cout<<endl;}return cin.eof()?0:3;}
