// Compare the indexed query with a direct scan of every catalogue atom.
#include "../packages/dag-v30-residual-closure/discovery/opt29/common.hpp"
#include "bounds.hpp"
#include "unit_split.hpp"
int main(int argc, char** argv) try {
    require(argc==2,"expected depth-32 catalogue");
    constexpr int depth=32;
    Tables db(depth,8192,argv[1]);
    EligibleAtoms index(db,8192);
    DigitBound digit(depth);
    ResidueBounds residue(depth);
    for(int n=2;n<=512;++n){
        int unrestricted=INF, regrouped=INF;
        for(int a=1;a<=n/2;++a){
            int cost=db.small[a]+db.small[n-a];
            unrestricted=min(unrestricted,cost);
            if(!covered_by_unit_split(db.small,a))regrouped=min(regrouped,cost);
        }
        require(unrestricted==regrouped,"regrouping changed the least additive-root cost");
    }
    size_t nonempty=0;
    for(int n=2;n<=8192;n+=7){
        int exact=db.small[n];
        require(digit.lower(n,1)<=exact && residue.lower(n,1)<=exact,"floor exceeds exact cost");
        for(int t=max(2,exact-3);t<=min(exact+2,depth);++t){
            Hits expected;
            for(size_t j=0;j<db.offsets.size();++j){
                auto [a,c]=db.atom(j);
                if(a>=n)break;
                if(c<=t-2 && isDivisor(a,n) &&
                   power(a,6)*db.p3[max(0,t-2*c)]>=power(n,3)*db.p3[max(0,2*c-t)])
                    expected.emplace_back(a,c);
            }
            Hits found=index.hits(n,t);
            sort(found.begin(),found.end());
            require(found==expected,"atom mismatch");
            nonempty+=!found.empty();
        }
    }
    require(nonempty>100,"missing positive controls");
    for(int d=2;d<=64;++d){
        require(!large_atom(power(d,3),{d}),"accepted equal-factor boundary");
        require(large_atom(power(d,3)+d,{d}),"missed cubic cutoff");
    }
    cout<<"Exact cost and atom index cross-checks passed\n";
} catch(const exception& e){cerr<<e.what()<<"\n";return 1;}
