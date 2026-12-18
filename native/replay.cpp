// Replay unrestricted negative power claims in IC18. Positive rows cannot
// discharge any exclusion, so they are unnecessary for this proof direction.
#include "../packages/dag-v30-residual-closure/discovery/opt29/factors.hpp"
#include "bounds.hpp"
#include "unit_split.hpp"
struct Negative { int budget; Z pivot; };
using Key=pair<Z,char>;

static void endrow(istringstream& row){
    row>>ws;
    require(row.eof(),"extra fields in certificate row");
}
int main(int argc,char**argv) try {
    require(argc==4,"usage: replay exponent catalogue certificate");
    int k=stoi(argv[1]), budget=2*k-1;
    require(k>=1&&k<=175,"exponent domain");
    Z target=power(2,k);
    ifstream in(argv[3]);
    string line,tag;
    require(bool(getline(in,line)),"missing header");
    istringstream header(line);
    int small,depth;
    require(bool(header>>tag>>small>>depth)&&(tag=="IC18"||tag=="IC18D"||tag=="IC18D2")&&small>=4&&small<=3000000&&depth==max(4,budget),"invalid header");
    endrow(header);
    const bool regroup=tag=="IC18D2";
    const bool native=regroup||tag=="IC18D";
    Tables db(max(4,budget),small,argv[2]);
    require(db.K==depth,"wrong catalogue depth");
    FactorPool primes;
    map<Z,Factors> fs;
    Cones supplied;
    map<Key,Negative> claims,verified;
    bool answer=false;
    while(getline(in,line)){
        istringstream row(line);
        char op,mode;
        Z n,d,p;
        int t;
        require(bool(row>>op),"empty row");
        if(op=='N'||op=='Y'||op=='R'){
            require(bool(row>>mode>>n>>t)&&(mode=='A'||mode=='C')&&n>=1&&n<=target&&t>0&&t<=budget,"bad cost row");
            if(op=='N'){
                require(n>=2&&bool(row>>p),"bad negative");
                auto& record=claims[{n,mode}];
                if(t>record.budget) record={t,p};
            }else if(op=='R'){
                int status;
                require(!answer&&mode=='C'&&n==target&&t==budget&&bool(row>>status)&&status==0,"unproved target");
                answer=true;
            }else require(bool(row>>d>>t),"bad witness row");
        }else{
            require(bool(row>>n)&&n>=2,"bad number");
            if(op=='P'){
                vector<Witness> witnesses;
                while(row>>ws&&!row.eof()){
                    require(bool(row>>p>>t>>d),"bad prime witness");
                    witnesses.emplace_back(p,t,d);
                }
                require(primes.certify(n,witnesses),"invalid prime witness");
            }else if(op=='F'){
                Z product=1; Factors factors;
                while(row>>ws&&!row.eof()){
                    require(bool(row>>p)&&primes.proved(p),"unproved prime factor");
                    factors.push_back(p);product*=p;
                }
                require(n==product,"incomplete factorization");
                fs[n]=move(factors);
            }else if(op=='H'){
                require(!supplied.count(n),"duplicate cone");
                auto& hits=supplied[n];
                while(row>>ws&&!row.eof()){
                    require(bool(row>>d>>t),"bad cone entry");
                    hits.emplace_back(d,t);
                }
            }else throw runtime_error("unknown opcode");
        }
        endrow(row);
    }
    require(answer,"missing answer");
    vector<Z> roots;
    for(const auto& entry:supplied)roots.push_back(entry.first);
    Cones actual;
    if(!roots.empty()) scan(db,roots,actual,1);
    require(actual==supplied,"incomplete divisor cone");
    auto bound=[&](const Z& n,char mode){
        auto it=verified.find({n,mode});
        return it==verified.end()?0:it->second.budget;
    };
    EligibleAtoms index(db,target);
    DigitBound digit(budget);
    ResidueBounds residue(depth);
    map<Z,int> cache;
    auto floor=[&](const Z& n){
        if(n<db.small.size())return db.small[n.get_ui()];
        auto [it,inserted]=cache.try_emplace(n);
        if(inserted){
            int b=db.floorCost(n);
            it->second=native?residue.lower(n,digit.lower(n,b)):b;
        }
        return it->second;
    };
    auto no=[&](const Z& n,int t){
        return t<1||floor(n)>t||bound(n,'C')>=t;
    };
    auto ano=[&](const Z& n,int t){
        return db.width(n,t)==0||bound(n,'A')>=t||(native&&residue.lower(n,t,true)>t);
    };
    for(const auto& [key,claim]:claims){
        const auto& [n,mode]=key;
        int t=claim.budget;
        const Z& pivot=claim.pivot;
        if(mode=='A'){
            int width=db.width(n,t);
            require(width<=small,"incomplete sum range");
            for(int a=1;a<=width;++a){
                if(regroup && covered_by_unit_split(db.small,a))continue;
                require(no(n-a,t-db.small[a]),"open sum");
            }
        }else{
            require(ano(n,t),"missing additive exclusion");
            Factors ds;
            if(pivot>=-1){
                require(fs.count(n)&&divisors(fs.at(n),ds,2000000),"missing factor list");
            }
            if(pivot<0){
                require(n>=db.medium[t],"outside atom coverage");
                Hits hits;
                if(native && pivot==-(n+1)){
                    hits=index.hits(n,t);
                }else if(pivot==-1){
                    for(auto& a:ds)if(a>1&&a<n){
                        int price=db.quote(a,true);
                        if(price!=INF)hits.emplace_back(a,price);
                    }
                }else{
                    Z root=-pivot;
                    require(actual.count(root)&&isDivisor(n,root),"missing ancestor");
                    for(auto& h:actual.at(root))
                        if(h.first<n&&isDivisor(h.first,n))hits.push_back(h);
                }
                for(auto& [a,i]:hits){
                    if(i<=t-2&&power(a,6)*db.p3[max(0,t-2*i)]>=power(n,3)*db.p3[max(0,2*i-t)])
                        require(no(n/a,t-i),"open light atom");
                }
            }else if(native&&pivot==n){
                vector<Z> ids;
                for(const auto& a:ds){
                    if(a<=1||a*a>n)continue;
                    Z b=n/a;
                    int left=max(floor(a),bound(a,'C')+1);
                    if(left+max(floor(b),bound(b,'C')+1)>t)continue;
                    ids.push_back(a);
                    require(ano(b,t-left),"open large additive atom");
                }
                sort(ids.begin(),ids.end());
                require(large_atom(n,ids),"unproved large atom");
            }else{
                require(pivot==0||find(fs.at(n).begin(),fs.at(n).end(),pivot)!=fs.at(n).end(),"invalid marked prime");
                for(auto& a:ds)if(a>1&&a<n&&(pivot==0||isDivisor(pivot,a))){
                    Z b=n/a;
                    int lo=max({2,floor(a),bound(a,'C')+1,bound(a,'A')+1});
                    int hi=t-max(floor(b),bound(b,'C')+1);
                    for(int i=lo;i<=hi;++i){
                        if(pivot==0&&power(a,6)*db.p3[max(0,t-2*i)]<power(n,3)*db.p3[max(0,2*i-t)])continue;
                        require(ano(a,i),"open product allocation");
                    }
                }
            }
        }
        verified.emplace(key,claim);
    }
    require(no(target,budget),"target has no verified lower bound");
    cout<<"VERIFIED C(2^"<<k<<") = "<<2*k<<" ("<<verified.size()<<" negative rows)\n";
} catch(const exception& e){cerr<<"REJECTED: "<<e.what()<<'\n';return 1;}
