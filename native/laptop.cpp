// Standalone bounded exact decision for positive literal-one formulas.
#include "unit_split.hpp"
#include <gmpxx.h>
#include <algorithm>
#include <chrono>
#include <iostream>
#include <map>
#include <stdexcept>
#include <string>
using Z=mpz_class;
using Clock=std::chrono::steady_clock;
struct Limit {};
struct Search {
    std::vector<Z> maximum;
    std::vector<int> cost;
    std::map<std::pair<Z,int>,bool> memo;
    Clock::time_point deadline;
    unsigned long steps=0,limit;
    void tick(){
        if(steps>=limit || Clock::now()>=deadline)throw Limit{};
        ++steps;
    }
    Search(int budget,int small,int seconds,unsigned long work):
        maximum(budget+1),cost(small+1,1000000),deadline(Clock::now()+std::chrono::seconds(seconds)),limit(work){
        for(int t=1;t<=budget;++t)maximum[t]=t<5?Z(t):3*maximum[t-3];
        cost[1]=1;
        for(int n=2;n<=small;++n){
            for(int a=1;a<=n/2;++a){tick();cost[n]=std::min(cost[n],cost[a]+cost[n-a]);}
            for(int d=2;d*d<=n;++d)if(n%d==0)cost[n]=std::min(cost[n],cost[d]+cost[n/d]);
        }
    }
    int floor(const Z& n)const{
        if(n<cost.size())return cost[n.get_ui()];
        return std::lower_bound(maximum.begin(),maximum.end(),n)-maximum.begin();
    }
    bool split(const Z& a,const Z& b,int t){
        int last=t-floor(b);
        for(int i=floor(a);i<=last;++i)if(can(a,i)&&can(b,t-i))return true;
        return false;
    }
    bool can(const Z& n,int t){
        tick();
        if(t<floor(n))return false;
        if(n<cost.size())return true;
        auto key=std::make_pair(n,t);
        if(auto it=memo.find(key);it!=memo.end())return it->second;
        // The smaller value is bounded by the maximum at the cheaper child's budget.
        Z width=0;
        for(int i=t/2;i>=1;--i)if(maximum[i]+maximum[t-i]>=n){width=maximum[i];break;}
        for(Z a=1;a<=width && 2*a<=n;++a){
            tick();
            if(a<cost.size() && covered_by_unit_split(cost,a.get_ui()))continue;
            if(split(a,n-a,t))return memo[key]=true;
        }
        bool dyadic=mpz_popcount(n.get_mpz_t())==1;
        for(Z d=2;d*d<=n;){
            tick();
            if(mpz_divisible_p(n.get_mpz_t(),d.get_mpz_t()) && split(d,n/d,t))return memo[key]=true;
            if(dyadic)d*=2;else ++d;
        }
        return memo[key]=false;
    }
};
int arg(const char* s,int max){
    size_t end; long n=std::stol(s,&end);
    if(s[end] || n<1 || n>max)throw std::invalid_argument("argument outside supported range");
    return n;
}
int main(int argc,char** argv)try{
    if(argc<2||argc>5)throw std::invalid_argument("usage: laptop K [SECONDS [WORK [SMALL_TABLE]]]");
    int k=arg(argv[1],256),sec=argc>2?arg(argv[2],86400):30;
    int work=argc>3?arg(argv[3],2000000000):2000000,small=argc>4?arg(argv[4],10000):256;
    Search search(2*k-1,small,sec,work);
    bool saving=search.can(Z(1)<<k,2*k-1);
    std::cout<<"C(2^"<<k<<") "<<(saving?"< ":"= ")<<2*k<<" (work "<<search.steps<<")\n";
    return 0;
}catch(const Limit&){std::cout<<"UNKNOWN (resource limit)\n";return 2;}
catch(const std::exception& e){std::cerr<<e.what()<<'\n';return 1;}
