#pragma once
// Caller provides GMP Z and the integer-break tables in common.hpp.
#include "charges.inc"
struct DigitBound {
    std::vector<std::vector<Z>> cap;
    explicit DigitBound(int horizon) : cap(std::size(charges)) {
        // Each distinct charge gives an exact maximum magnitude at each
        // budget. Repeated thresholds share one row via the rank lookup.
        for(size_t i=1;i<cap.size();++i){
            if(i>1 && std::string_view(charges[i][0])==charges[i-1][0] &&
                      std::string_view(charges[i][1])==charges[i-1][1])continue;
            Z numerator(charges[i][0]), scaled(charges[i][1]);
            for(int t=0;t<=horizon;++t){
                Z quotient=scaled/numerator, root;
                mpz_root(root.get_mpz_t(),quotient.get_mpz_t(),3);
                cap[i].push_back(std::move(root));scaled*=3;
            }
        }
        size_t last=1;
        for(size_t i=0;i<cap.size();++i){
            if(!cap[i].empty())last=i;
            rank.push_back(last);
        }
    }
    int lower(const Z& n,int bound)const{
        const auto& last=cap[rank.back()];
        if(bound>=int(last.size())||n<=last[bound])return bound;
        size_t digitSum=0;
        for(char c:n.get_str(3))digitSum+=c-'0';
        const auto& row=cap[rank[std::min(digitSum,rank.size()-1)]];
        return std::lower_bound(row.begin()+bound,row.end(),n)-row.begin();
    }
    std::vector<size_t> rank;
};

// The admissible smaller factors are sorted and contain only proper
// divisors. D*M < n implies the complementary large atom is additive.
inline bool large_atom(const Z& n,const std::vector<Z>& ids){
    if(ids.empty())return true;
    const Z& d=ids.back();
    if(d*d*d<n)return true;
    if(ids.size()>64)return false;
    for(auto i=ids.rbegin();i!=ids.rend();++i){
        if((*i)*(*i)*d<n)break;
        for(auto j=i;j!=ids.rend();++j){
            Z pair=(*i)*(*j);
            if(pair*d<n)break;
            if(isDivisor(pair,n))return false;
        }
    }
    return true;
}

// Unrestricted and additive maxima from the exact residue recurrence.
struct ResidueBounds {
    struct Table {int modulus; std::vector<std::vector<Z>> unrestricted,add;};
    std::vector<Table> tables;
    ResidueBounds(int horizon){
        const char* path=std::getenv("DYADIC_ENVELOPES");
        if(!path)return;
        std::ifstream input(path);
        for(int m:{64,81,125,243}){
            Table table{m,{},{}};
            table.unrestricted.resize(m);table.add.resize(m);
            for(int t=0;t<=horizon;++t)for(int r=0;r<m;++r){
                int mm,tt,rr;Z best,sum,product;
                require(bool(input>>mm>>tt>>rr>>best>>sum>>product)&&mm==m&&tt==t&&rr==r,"invalid residue table");
                table.unrestricted[r].push_back(best);table.add[r].push_back(sum);
            }
            tables.push_back(std::move(table));
        }
        input>>std::ws;require(input.eof(),"extra residue rows");
    }
    int lower(const Z& n,int bound,bool additive=false) const {
        for(auto& table:tables){
            auto r=mpz_fdiv_ui(n.get_mpz_t(),table.modulus);
            const auto& row=(additive?table.add:table.unrestricted)[r];
            if(bound>=int(row.size()))break;
            if(row[bound]<n)bound=std::lower_bound(row.begin()+bound+1,row.end(),n)-row.begin();
        }
        return bound;
    }
};

// Index the existing defect catalogue by smooth part and exact defect key.
// For each smooth divisor of n visit only the prefix J^2 >= n^3*3^(2K-t).
class EligibleAtoms {
    struct Entry { Z value,key,core; int cost; };
    struct Block { Z product,minimum; };
    struct Group { vector<Entry> entries; vector<Block> blocks; };
    static constexpr size_t blockSize=128;
    map<Z,Group> groups;
    const Tables& db;
    Z cap;
    static constexpr unsigned primes[]={2,3,5,7};
public:
    EligibleAtoms(const Tables& table,Z maximum):db(table),cap(move(maximum)){
        if(!db.K)return;
        size_t count=db.atomPrefix(cap/2);
        for(size_t j=0;j<count;++j){
            auto [a,c]=db.atom(j);
            Z core=a;
            for(auto p:primes)while(mpz_divisible_ui_p(core.get_mpz_t(),p))core/=p;
            groups[a/core].entries.push_back({a,power(a,3)*db.p3.at(db.K-c),core,c});
        }
        for(auto& item:groups){
            auto& g=item.second;
            sort(g.entries.begin(),g.entries.end(),[](auto& a,auto& b){return a.key>b.key;});
            for(size_t pos=0;pos<g.entries.size();pos+=blockSize){
                Block block{1,g.entries[pos].core};
                for(size_t i=pos;i<min(pos+blockSize,g.entries.size());++i){
                    block.product*=g.entries[i].core;
                    block.minimum=min(block.minimum,g.entries[i].core);
                }
                g.blocks.push_back(move(block));
            }
        }
    }
    // Paying c for d in n=d*b raises the squared defect-key cutoff
    // by 3^c/d^3 >= 1. A child atom divides its parent, so all candidates
    // for b are in the parent's list. Recheck the sharper child cutoff.
    Hits quotient_hits(const Z& n,int t,const Hits& parent) const {
        Hits result;
        Z cube=power(n,3);
        for(const auto& [a,c]:parent){
            if(c>t-2 || a>=n || !isDivisor(a,n))continue;
            int j=2*c-t;
            if(power(a,6)*db.p3[max(0,-j)]>=cube*db.p3[max(0,j)])
                result.emplace_back(a,c);
        }
        return result;
    }
    Hits hits(const Z& n,int t)const{
        require(n<=cap&&t<=db.K,"atom index domain");
        Z threshold=power(n,3)*db.p3.at(2*db.K-t),cut;
        mpz_sqrt(cut.get_mpz_t(),threshold.get_mpz_t());
        if(cut*cut<threshold)++cut;
        Z core=n;
        vector<Z> ds{1};
        for(auto p:primes){
            size_t count=ds.size();
            Z primePower=1;
            while(mpz_divisible_ui_p(core.get_mpz_t(),p)){
                core/=p;primePower*=p;
                for(size_t j=0;j<count;++j)ds.push_back(ds[j]*primePower);
            }
        }
        Hits result;
        for(const auto& d:ds){
            auto it=groups.find(d);
            if(it==groups.end())continue;
            const auto& g=it->second;
            size_t end=upper_bound(g.entries.begin(),g.entries.end(),cut,
                [](const Z& limit,const Entry& e){return limit>e.key;})-g.entries.begin();
            for(size_t pos=0;pos<end;pos+=blockSize){
                size_t stop=min(pos+blockSize,end);
                // For short prefixes direct divisibility costs less than a block GCD.
                Z divisor=core;
                if(stop-pos>=16){
                    const auto& block=g.blocks[pos/blockSize];
                    divisor=gcdz(core,block.product);
                    if(divisor<block.minimum)continue;
                }
                for(size_t j=pos;j<stop;++j){
                    const auto& e=g.entries[j];
                    if(e.cost<=t-2&&e.value<n&&isDivisor(e.core,divisor))
                        result.emplace_back(e.value,e.cost);
                }
            }
        }
        return result;
    }
};
