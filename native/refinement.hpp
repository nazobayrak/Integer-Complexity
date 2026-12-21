#pragma once
#include "../packages/dag-v30-residual-closure/discovery/opt29/factors.hpp"
#include "proposals.hpp"
#include "bounds.hpp"
#include "unit_split.hpp"

// Choose a witness with the least possible smaller root addend m. Every
// additive summand exposed below that root must be >= m, since reassociation
// could otherwise move it to the root. A product hides its children's sums.
class RootRefinement {
    const Tables& db;
    DigitBound digit;
    Z cap;
    std::optional<EligibleAtoms> index;

    FactorPool primes;
    std::map<Z,Factors> products;
    unsigned attempts=0;
    unsigned unavailable=0;

    int lower(const Z& n) const {
        if(n<db.small.size())return db.small[n.get_ui()];
        return digit.lower(n,db.floorCost(n));
    }

    // The list is usable only after prime witnesses and completeness checks.
    // Empty means unavailable. A complete prime input has the list {1,n}.
    const Factors* product_splits(const Z& n){
        auto it=products.find(n);
        if(it==products.end()){
            if(attempts>=128 || mpz_sizeinbase(n.get_mpz_t(),2)>141)return nullptr;
            ++attempts;
            it=products.try_emplace(n).first;
            Factors factors,divs;
            if(external_factors(n,primes,factors) && divisors(factors,divs,100000))
                it->second=std::move(divs);
            else ++unavailable;
        }
        return it->second.empty()?nullptr:&it->second;
    }

    bool possible(const Z& n,int t,int depth,int minimum,int& remaining) {
        if(t<1 || n>db.M[t])return false;
        if(remaining==0)return true;
        --remaining;
        if(n<db.small.size())return db.small[n.get_ui()]<=t;
        if(lower(n)>t)return false;
        if(depth==0)return true;

        int width=db.width(n,t);
        if(width>=int(db.small.size()))return true;
        for(int a=minimum;a<=width;++a){
            if(covered_by_unit_split(db.small,a))continue;
            if(possible(n-a,t-db.small[a],depth-1,minimum,remaining))return true;
        }
        if(n<db.medium[t]){
            const Factors* ds=product_splits(n);
            if(!ds)return true;
            for(const auto& d:*ds){
                if(d<=1 || d*d>n)continue;
                Z other=n/d;
                int hi=t-lower(other);
                for(int i=lower(d);i<=hi;++i){
                    if(possible(d,i,depth-1,1,remaining) &&
                       possible(other,t-i,depth-1,1,remaining))return true;
                }
            }
            return false;
        }
        if(!index)index.emplace(db,cap);
        for(const auto& [d,c]:index->hits(n,t))
            if(possible(n/d,t-c,depth-1,1,remaining))return true;
        return false;
    }
public:
    RootRefinement(const Tables& table,const Z& maximum)
        : db(table),digit(table.K),cap(maximum) {}

    unsigned incomplete_lists() const {return unavailable;}

    std::vector<int> candidates(const Z& n,int budget,int depth) {
        int width=db.width(n,budget);
        require(width<int(db.small.size()),"root width exceeds exact small-cost table");
        std::vector<int> result;
        for(int a=1;a<=width;++a){
            int remaining=50000;
            if(!covered_by_unit_split(db.small,a) &&
               possible(n-a,budget-db.small[a],depth,a,remaining))
                result.push_back(a);
        }
        return result;
    }
};
