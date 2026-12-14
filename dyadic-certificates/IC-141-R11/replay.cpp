// R-11 exact exclusion using certified factors and descendant bounds.
// Build: g++ -O3 -std=c++17 replay.cpp -lgmpxx -lgmp -o replay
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
3: 2/1/2
5: 2/2/2
11: 2/1/2, 5/1/2
89: 2/3/3, 11/1/2
179: 2/1/2, 89/1/2
359: 2/1/7, 179/1/2
151: 2/1/3, 3/1/2, 5/2/3
1511: 2/1/11, 5/1/2, 151/1/2
7: 2/1/3, 3/1/2
19: 2/1/2, 3/2/2
29: 2/2/2, 7/1/2
349: 2/2/2, 3/1/2, 29/1/2
8262227: 2/1/2, 7/1/2, 19/1/2, 89/1/2, 349/1/2
8963673547847: 2/1/5, 359/1/2, 1511/1/2, 8262227/1/2
17: 2/4/3
37: 2/2/2, 3/2/2
1259: 2/1/2, 17/1/2, 37/1/2
41: 2/3/3, 5/1/2
16073: 2/3/3, 7/2/3, 41/1/2
59: 2/1/2, 29/1/2
127: 2/1/3, 3/2/3, 7/1/2
149861: 2/2/2, 5/1/2, 59/1/2, 127/1/2
233: 2/3/3, 29/1/2
12331547369: 2/3/3, 7/2/2, 37/1/2, 41/1/2, 89/1/2, 233/1/2
822719057433262057487387: 2/1/2, 11/1/2, 1259/1/2, 16073/1/2, 149861/1/2, 12331547369/1/2
)proof";

int main(){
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

 Z R("5530938789318110898198342825557629341761"), n=R-11, p("8963673547847"),q("822719057433262057487387");
 Z pow141=1;mpz_mul_2exp(pow141.get_mpz_t(),pow141.get_mpz_t(),141);assert(7*(72*R+1)==pow141-1);assert(n==2*3*125*p*q);
 struct Row{Z n;int budget;std::vector<Z>primes;int ap,pp;};
 std::vector<Row>rows{{n/6,248,{5,5,5,p,q},2,7},{n/10,246,{3,5,5,p,q},2,11},{n/2,251,{3,5,5,5,p,q},2,15},{n/3,250,{2,5,5,5,p,q},2,15},{n/5,248,{2,3,5,5,p,q},2,23},{n,253,{2,3,5,5,5,p,q},2,31}};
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
  for(int M:{11,17,19,23,25,27,31,32,37,41,43,47,48,49,53,59,63,64,73,81,89,97,101,121,128,169,243,256}){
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


 std::cout<<"Prime witnesses validated: "<<certified.size()<<"\n";
 for(size_t i=0;i<rows.size();i++){
    auto &row=rows[i];std::cout<<"Test "<<row.n<<" at "<<row.budget<<"\n";
    int ar=0,pr=0;
    for(auto[a,b]:add[i])if(lower[a]+lower[b]<=row.budget){ar++;std::cout<<"+ "<<a<<" "<<lower[a]<<" "<<b<<" "<<lower[b]<<"\n";}
    for(auto[a,b]:prod[i])if(lower[a]+lower[b]<=row.budget){pr++;std::cout<<"* "<<a<<" "<<lower[a]<<" "<<b<<" "<<lower[b]<<"\n";}
    assert(ar==0&&pr==0);
    std::cout<<"C("<<row.n<<") >= "<<row.budget+1<<"\n";
    if(!ar&&!pr){auto it=lower.find(row.n);if(it!=lower.end())it->second=std::max(it->second,row.budget+1);}
 }
 assert(C[11]==8&&rows.back().budget+C[11]==261);
 std::cout<<"Verified the outer split 11 of R cannot use at most 261 leaves.\n";
}
