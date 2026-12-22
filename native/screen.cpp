// Exact integer-break widths and cutoff-512 digit bounds.
#include <algorithm>
#include <charconv>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
#include <gmpxx.h>
#include "charges.inc"
#include "unit_split.hpp"
using Z = mpz_class;

int number(const char* s) {
    int v;
    std::string str(s);
    auto [p,ec] = std::from_chars(s,s+str.size(),v);
    if(ec != std::errc{} || p != s+str.size() || v<1 || v>256)
        throw std::invalid_argument("exponents must be integers in 1..256");
    return v;
}
int main(int argc,char** argv) try {
    const bool regroup=argc==4 && std::string(argv[3])=="--regroup";
    if(argc!=3 && !regroup) throw std::invalid_argument("usage: dyadic-screen FIRST LAST [--regroup]");
    const int first=number(argv[1]), last=number(argv[2]);
    if(first>last) throw std::invalid_argument("first exceeds last");
    std::vector<Z> mx(2*last+1), powers(mx.size(),1);
    for(size_t b=1;b<mx.size();++b){
        mx[b]=b<5?Z(b):3*mx[b-3];
        powers[b]=3*powers[b-1];
    }
    auto width=[&](const Z& n,int budget){
        for(int i=budget/2;i>0;--i)
            if(mx[i]+mx[budget-i]>=n) return std::min(Z(n/2),mx[i]).get_ui();
        return 0ul;
    };
    std::vector<int> caps(last+1);
    for(int k=first;k<=last;++k) caps[k]=width(Z(1)<<k,2*k-1);
    const int limit=*std::max_element(caps.begin(),caps.end());
    std::vector<int> cost(limit+2,1000);
    cost[1]=1;
    for(int n=2;n<=limit;++n){
        int best=std::min(cost[n],cost[n-1]+1);
        const int w=width(n,best-1);
        for(int a=2;a<=w;++a) best=std::min(best,cost[a]+cost[n-a]);
        cost[n]=best;
        for(int j=2;j<=std::min(n,limit/n);++j)
            cost[n*j]=std::min(cost[n*j],best+cost[j]);
    }
    const int ranks=std::size(charges);
    std::vector<Z> num(ranks),den(ranks);
    for(int i=0;i<ranks;++i){num[i]=charges[i][0];den[i]=charges[i][1];}
    unsigned growth=0,digitsPassed=0,total=0;
    std::cout<<"{\"survivors\":{";
    for(int k=first;k<=last;++k){
        const Z n=Z(1)<<k;
        // For this exponent and charge, precompute budget bounds on the
        // whole interval. Only boundary cases need a full cube comparison.
        std::vector<int> lo(ranks),hi(ranks);
        const Z lower=n-caps[k], min_cube=lower*lower*lower, max_cube=n*n*n;
        for(int i=1;i<ranks;++i){
            auto threshold=[&](const Z& cube){
                Z ceil;
                Z prod=cube*num[i];
                mpz_cdiv_q(ceil.get_mpz_t(),prod.get_mpz_t(),den[i].get_mpz_t());
                return std::lower_bound(powers.begin(),powers.end(),ceil)-powers.begin();
            };
            lo[i]=threshold(min_cube);hi[i]=threshold(max_cube);
        }
        std::string digits=n.get_str(3);
        int sum=0;
        for(char c:digits) sum+=c-'0';
        if(k!=first) std::cout<<',';
        std::cout<<'"'<<k<<"\":[";
        bool emitted=false;
        for(int a=1;a<=caps[k];++a){
            size_t pos=digits.size()-1;
            while(digits[pos]=='0'){digits[pos--]='2';sum+=2;}
            --digits[pos];--sum;
            int b=2*k-1-cost[a];
            if(b<1 || mx[b]+a<n) continue;
            ++growth;
            int s=std::min(sum,ranks-1);
            if(b<lo[s]) continue;
            if(b<hi[s]){
                Z x=n-a;
                if(powers[b]*den[s]<x*x*x*num[s]) continue;
            }
            ++digitsPassed;
            if(regroup && covered_by_unit_split(cost,a))continue;
            // If x fits budget b then 2^j*x fits b+2j. Test these
            // necessary conditions using the same exact digit-charge table.
            if(regroup && b<hi.back()){
                Z y=n-a, cube=y*y*y, allowance=powers[b];
                bool excluded=false;
                for(int j=1;j<=4;++j){
                    y*=2; cube*=8; allowance*=9;
                    if(allowance*den.back()>=cube*num.back())break;
                    int demand=0;
                    for(char digit:y.get_str(3))demand+=digit-'0';
                    int rank=std::min(demand,ranks-1);
                    if(allowance*den[rank]<cube*num[rank]){
                        excluded=true;
                        break;
                    }
                }
                if(excluded)continue;
            }
            if(emitted) std::cout<<',';
            std::cout<<a;
            emitted=true;++total;
        }
        std::cout<<']';
    }
    std::cout<<"},\"stages\":{\"growth\":"<<growth<<",\"digits\":"<<digitsPassed;
    if(regroup)std::cout<<",\"regroup\":"<<total;
    std::cout<<"}}\n";
    return !std::cout;
} catch(const std::exception& e){std::cerr<<e.what()<<'\n';return 2;}
