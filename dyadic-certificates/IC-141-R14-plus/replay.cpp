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
Z power(const Z& x,const Z&e,const Z&m){Z r;mpz_powm(r.get_mpz_t(),x.get_mpz_t(),e.get_mpz_t(),m.get_mpz_t());return r;}
Z gcd(const Z& x,const Z& y){Z r;mpz_gcd(r.get_mpz_t(),x.get_mpz_t(),y.get_mpz_t());return r;}
int main(){
std::string data=R"proof(3: 2/1/2
5: 2/2/2
7: 2/1/3, 3/1/2
11: 2/1/2, 5/1/2
13: 2/2/2, 3/1/2
17: 2/4/3
19: 2/1/2, 3/2/2
29: 2/2/2, 7/1/2
31: 2/1/3, 3/1/3, 5/1/2
37: 2/2/2, 3/2/2
43: 2/1/2, 3/1/3, 7/1/2
67: 2/1/2, 3/1/2, 11/1/2
103: 2/1/3, 3/1/2, 17/1/2
149: 2/2/2, 37/1/2
181: 2/2/2, 3/2/2, 5/1/2
233: 2/3/3, 29/1/2
467: 2/1/2, 233/1/2
947: 2/1/2, 11/1/2, 43/1/2
2473: 2/3/5, 3/1/2, 103/1/2
16987: 2/1/2, 3/1/3, 19/1/2, 149/1/2
854921: 2/3/3, 5/1/2, 11/1/2, 29/1/2, 67/1/2
900241: 2/4/7, 3/1/2, 5/1/2, 11/2/2, 31/1/2
2700517: 2/2/2, 3/1/2, 7/1/2, 13/1/2, 2473/1/2
9729479: 2/1/7, 11/1/2, 467/1/2, 947/1/2
10802069: 2/2/2, 2700517/1/2
36939662526197: 2/2/2, 854921/1/2, 10802069/1/2
3570888599728927033: 2/3/5, 3/1/3, 16987/1/2, 900241/1/2, 9729479/1/2
4297543736843909011809124184582462581: 2/2/2, 3/2/2, 5/1/3, 181/1/2, 36939662526197/1/2, 3570888599728927033/1/2)proof";
std::set<Z> primes={Z(2)};
std::istringstream raw(data);std::string line;
while(std::getline(raw,line)){
 auto at=line.find(": ");Z n(line.substr(0,at));auto list=line.substr(at+2);
 for(char&c:list)if(c=='/'||c==',')c=' ';
 std::istringstream rows(list);std::string p,k,b;std::set<Z> seen;Z prod=1;
 while(rows>>p>>k>>b){Z q(p),w(b),e(k),qpow;
  assert(q<n&&primes.count(q)&&seen.insert(q).second&&e>0&&e.fits_ulong_p()&&(n-1)%q==0);
  mpz_pow_ui(qpow.get_mpz_t(),q.get_mpz_t(),e.get_ui());prod*=qpow;
  assert(power(w,n-1,n)==1&&gcd(power(w,(n-1)/q,n)-1,n)==1);
 }
 assert(prod==n-1&&primes.insert(n).second);
}
Z R("5530938789318110898198342825557629341761"),P("4297543736843909011809124184582462581"), dyadic=1;
mpz_mul_2exp(dyadic.get_mpz_t(),dyadic.get_mpz_t(),141);
assert(7*(72*R+1)==dyadic-1);
Z n=R-14,b=n/3,d=n/9,e=n/13;
assert(3*b==n && 9*d==n && 13*e==n);
struct Row { Z n; int t; std::vector<Z> fs; };
std::vector<Row> targets={{d,247,{11,13,P}},{e,245,{3,3,11,P}},{b,250,{3,11,13,P}},{n,253,{3,3,11,13,P}}};
constexpr int T=253,M=243,small=1000;
std::vector<Z> E(T+1); E[1]=1;
for(int t=2;t<=T;t++)for(int i=1;2*i<=t;i++){
 Z s=E[i]+E[t-i],p=E[i]*E[t-i];if(s>E[t])E[t]=s;if(p>E[t])E[t]=p;
}
std::vector<int>C(small+1); C[1]=1;
for(int j=2;j<=small;j++){
 int c=j;for(int a=1;2*a<=j;a++)c=std::min(c,C[a]+C[j-a]);
 for(int a=2;a*a<=j;a++)if(j%a==0)c=std::min(c,C[a]+C[j/a]);C[j]=c;
}
std::vector<std::vector<Z>> D(T+1,std::vector<Z>(M));D[1][1]=1;
int sres[M*M],pres[M*M];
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
std::vector<std::pair<Z,int>> proven;
auto LB=[&](const Z& x){
 if(x<=small)return C[x.get_ui()];
 const int res=mpz_fdiv_ui(x.get_mpz_t(),M);
 int i=1;while(i<=T&&D[i][res]<x)++i;
 for(const auto&j:proven)if(j.first==x)i=std::max(i,j.second);
 return i;
};
for(const auto& row:targets){
 Z amax=0,prod=1;std::set<Z> ds={Z(1)};
 for(int i=1;i<row.t;i++) if(2*E[row.t-i]>=row.n && E[i]>amax)amax=E[i];
 assert(amax<=small);
 int ac=0, pc=0;
 for(unsigned long a=1;a<=amax.get_ui() && 2*a<=row.n;a++){
  Z b=row.n-a;
  if(C[a]<row.t&&E[row.t-C[a]]>=b){ac++;assert(C[a]+LB(b)>row.t);}
 }
 for(const Z& p:row.fs){assert(primes.count(p));prod*=p;auto copy=ds;for(const Z&d:copy)ds.insert(d*p);}
 assert(prod==row.n);
 for(const Z& d:ds)if(1<d&&d*d<=row.n){pc++;Z other=row.n/d;assert(d*other==row.n);assert(LB(d)+LB(other)>row.t);}
 proven.push_back({row.n,row.t+1});
 std::cout<<row.n<<" cost >= "<<row.t+1<<": "<<ac<<" additive candidates, "<<pc<<" product pairs\n";
}
assert(C[14]==8);
std::cout<<"Verified C(R-14) >= 254; the outer split with smaller summand 14 costs >= 262.\n";
}

