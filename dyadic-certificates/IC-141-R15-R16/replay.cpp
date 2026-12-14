// Compile: g++ -O3 -std=c++17 replay.cpp -lgmpxx -lgmp -o replay
// Run: ./replay   (Do not define NDEBUG.)
#include <algorithm>
#include <cassert>
#include <gmpxx.h>
#include <iostream>
#include <map>
#include <set>
#include <sstream>
#include <string>
#include <vector>
using Z = mpz_class;
Z power(const Z& x,const Z& e,const Z& n) {
  Z r; mpz_powm(r.get_mpz_t(),x.get_mpz_t(),e.get_mpz_t(),n.get_mpz_t());
  return r;
}
Z gcd_z(const Z& a,const Z& b) {
  Z r; mpz_gcd(r.get_mpz_t(),a.get_mpz_t(),b.get_mpz_t()); return r;
}
const char* certificates=R"proof(
5: 2/2/2
11: 2/1/2, 5/1/2
23: 2/1/5, 11/1/2
1151: 2/1/13, 5/2/2, 23/1/2
257: 2/8/3
3: 2/1/2
577: 2/6/5, 3/2/2
811: 2/1/2, 3/4/3, 5/1/2
163: 2/1/2, 3/4/2
89: 2/3/3, 11/1/2
179: 2/1/2, 89/1/2
359: 2/1/7, 179/1/2
10771: 2/1/2, 3/1/3, 5/1/2, 359/1/2
8724511: 2/1/3, 3/4/3, 5/1/2, 10771/1/2
5688381173: 2/2/2, 163/1/2, 8724511/1/2
7: 2/1/3, 3/1/2
127: 2/1/3, 3/2/3, 7/1/2
31: 2/1/3, 3/1/3, 5/1/2
683: 2/1/2, 11/1/2, 31/1/3
4099: 2/1/2, 3/1/2, 683/1/2
101: 2/2/2, 5/2/2
727: 2/1/3, 3/1/5, 11/2/2
41: 2/3/3, 5/1/2
83: 2/1/2, 41/1/2
997: 2/2/2, 3/1/7, 83/1/2
146413439: 2/1/7, 101/1/2, 727/1/2, 997/1/2
1171307513: 2/3/3, 146413439/1/2
2342615027: 2/1/2, 1171307513/1/2
843341409721: 2/3/7, 3/2/3, 5/1/2, 2342615027/1/2
1756083070730760533: 2/2/2, 127/1/2, 4099/1/2, 843341409721/1/2
2402666719947050781146108959842584423: 2/1/5, 257/1/2, 577/1/2, 811/1/2, 5688381173/1/2, 1756083070730760533/1/2
43: 2/1/2, 3/1/3, 7/1/2
431: 2/1/7, 5/1/5, 43/1/2
925789: 2/2/2, 3/1/2, 179/1/2, 431/1/2
71: 2/1/7, 5/1/2, 7/1/2
5419: 2/1/2, 3/2/3, 7/1/2, 43/1/3
19: 2/1/2, 3/2/2
17: 2/4/3
103: 2/1/3, 3/1/2, 17/1/2
19571: 2/1/2, 5/1/2, 19/1/2, 103/1/2
212110499: 2/1/2, 5419/1/2, 19571/1/2
3614362902961: 2/4/7, 3/1/2, 5/1/2, 71/1/2, 212110499/1/2
13: 2/2/2, 3/1/2
859: 2/1/2, 3/1/2, 11/1/2, 13/1/2
821: 2/2/2, 5/1/2, 41/1/2
70607: 2/1/5, 43/1/2, 821/1/2
73: 2/3/5, 3/2/2
79: 2/1/3, 3/1/2, 13/1/2
619: 2/1/2, 3/1/2, 103/1/2
43331: 2/1/2, 5/1/2, 7/1/2, 619/1/2
9495815327: 2/1/5, 19/1/2, 73/1/2, 79/1/2, 43331/1/2
47226638607907778183: 2/1/5, 41/1/2, 859/1/2, 70607/1/2, 9495815327/1/2
)proof";

int main() {
  std::set<Z> certified{2};
  std::istringstream lines(certificates); std::string line;
  while (std::getline(lines,line)) {
    if (line.empty()) continue;
    const auto cut=line.find(": "); assert(cut!=std::string::npos);
    Z n(line.substr(0,cut)); assert(n>2);
    auto claims=line.substr(cut+2);
    for (char& c:claims) if (c=='/'||c==',') c=' ';
    std::istringstream factors(claims);
    std::string ps,es,ws; Z product=1; std::set<Z> used;
    while (factors>>ps) {
      assert(factors>>es>>ws); Z p(ps),e(es),w(ws);
      assert(p<n&&certified.count(p)&&used.insert(p).second);
      assert(e>0&&e.fits_ulong_p()&&(n-1)%p==0);
      Z pe; mpz_pow_ui(pe.get_mpz_t(),p.get_mpz_t(),e.get_ui()); product*=pe;
      assert(power(w,n-1,n)==1 && gcd_z(power(w,(n-1)/p,n)-1,n)==1);
    }
    assert(product==n-1&&certified.insert(n).second);
  }
  Z R("5530938789318110898198342825557629341761"),power141=1;
  mpz_mul_2exp(power141.get_mpz_t(),power141.get_mpz_t(),141);
  assert(7*(72*R+1)==power141-1);
  Z u=(R-15)/2; assert(2*u==R-15);
  Z p("2402666719947050781146108959842584423");
  struct Row { Z n; int budget; std::vector<Z> primes; int ap,pp; };
  std::vector<Row> rows{
    {u,251,{1151,p},2,1},
    {R-15,253,{2,1151,p},2,3},
    {R-16,253,{5,7,925789,Z("3614362902961"),Z("47226638607907778183")},2,15}
  };
  const int T=253, S=1000;
  std::vector<Z>E(T+1); E[1]=1;
  for(int t=2;t<=T;t++)for(int i=1;i*2<=t;i++){
    Z a=E[i]+E[t-i],b=E[i]*E[t-i]; if (a>E[t])E[t]=a; if(b>E[t])E[t]=b;
  }
  std::vector<int>C(S+1); C[1]=1;
  for(int n=2;n<=S;n++) {
    C[n]=n;
    for(int a=1;a*2<=n;a++)C[n]=std::min(C[n],C[a]+C[n-a]);
    for(int a=2;a*a<=n;a++)if(n%a==0)C[n]=std::min(C[n],C[a]+C[n/a]);
  }
  using Pair=std::pair<Z,Z>;
  std::vector<std::vector<Pair>> add,prod;
  std::map<Z,int> lower;
  auto register_pair=[&](const Pair& ab){
    for(const Z& x:{ab.first,ab.second})
      lower.emplace(x,x<=S ? C[x.get_ui()] : 1);
  };
  for(const auto& row:rows){
    Z cap=0;
    for(int i=1;i<row.budget;i++)if(2*E[row.budget-i]>=row.n&&E[i]>cap)cap=E[i];
    assert(cap<=S);
    std::vector<Pair>A,P;
    for(unsigned a=1;a<=cap.get_ui()&&2*a<=row.n;a++){
      Z b=row.n-a;
      if(C[a]<row.budget&&E[row.budget-C[a]]>=b)A.emplace_back(Z(a),b);
    }
    Z product=1; std::set<Z> divs{1};
    for(const Z& p:row.primes){assert(certified.count(p));product*=p;auto old=divs;for(auto x:old)divs.insert(x*p);}
    assert(product==row.n);
    for(const Z& a:divs)if(1<a&&a*a<=row.n){Z b=row.n/a;assert(a*b==row.n);P.emplace_back(a,b);}
    assert(A.size()==(unsigned)row.ap&&P.size()==(unsigned)row.pp);
    for(auto &ab:A)register_pair(ab);for(auto &ab:P)register_pair(ab);
    add.push_back(A);prod.push_back(P);
  }
  // Full unpruned recurrence: fixed bounds on budget and modulus suffice.
  for(int M:{11,17,27,32,48,63,81,243}){
    std::vector<std::vector<Z>>D(T+1,std::vector<Z>(M));D[1][1]=1;
    std::vector<int>sres(M*M),pres(M*M);
    for(int a=0;a<M;a++)for(int b=0;b<M;b++){sres[a*M+b]=(a+b)%M;pres[a*M+b]=(a*b)%M;}
    Z s,p;
    for(int t=2;t<=T;t++){
      auto& dst=D[t];dst=D[t-1];
      for(int i=1;2*i<=t;i++){
        const auto& l=D[i];const auto& r=D[t-i];
        for(int a=0;a<M;a++)if(l[a]!=0)for(int b=0;b<M;b++)if(r[b]!=0){
          const int k=a*M+b;mpz_add(s.get_mpz_t(),l[a].get_mpz_t(),r[b].get_mpz_t());
          mpz_mul(p.get_mpz_t(),l[a].get_mpz_t(),r[b].get_mpz_t());
          if(s>dst[sres[k]])dst[sres[k]]=s;
          if(p>dst[pres[k]])dst[pres[k]]=p;
        }
      }
    }
    for(auto&[x,l]:lower)if(x>S){int t=l, residue=mpz_fdiv_ui(x.get_mpz_t(),M);while(t<=T&&D[t][residue]<x)++t;l=t;}
  }
  std::cout<<"Certified primes (including 2): "<<certified.size()<<"\n";
  for(unsigned i=0;i<rows.size();i++){
    const auto& row=rows[i];int add_min=100000,prod_min=100000;
    for(const auto&[a,b]:add[i])add_min=std::min(add_min,lower.at(a)+lower.at(b));
    for(const auto&[a,b]:prod[i])prod_min=std::min(prod_min,lower.at(a)+lower.at(b));
    assert(add_min>row.budget&&prod_min>row.budget);
    std::cout<<row.n<<" cost >= "<<row.budget+1<<"; "
             <<add[i].size()<<" additive candidates (floor "<<add_min<<"), "
             <<prod[i].size()<<" product pairs (floor "<<prod_min<<")\n";
    auto it=lower.find(row.n);if(it!=lower.end())it->second=std::max(it->second,row.budget+1);
  }
  assert(C[15]==8&&C[16]==8);
  std::cout<<"Verified outer splits 15 and 16 of R cannot use at most 261 leaves.\n";
}
