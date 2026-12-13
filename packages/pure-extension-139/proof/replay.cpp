// Independent replay of integer-complexity inequalities. Compile as GNU C++17.
// The driver constructs the tables and supplies proven primes above 2^32.
#include <bits/stdc++.h>
using namespace std;
using U = __uint128_t;
constexpr int S = 2000000;
constexpr U BIG = U(1) << 32;
struct Hash {
    size_t operator()(U x) const {
        uint64_t a = x ^ (x >> 64);
        a = (a ^ (a >> 30)) * 0xbf58476d1ce4e5b9ULL;
        a = (a ^ (a >> 27)) * 0x94d049bb133111ebULL;
        return a ^ (a >> 31);
    }
};
using Table = unordered_map<U, int, Hash>;
Table core, claim;
unordered_set<U, Hash> primes;
vector<int> trial;
U M[301], roots[301];
int small[S+1], budget;
long long rows=0, sumPairs=0, prodPairs=0;
void require(bool test, string_view why) {
    if (!test) {
        cerr << "REJECTED near row " << rows << " (" << why << ")\n";
        exit(1);
    }
}
U number(const string& s, bool saturate=false) {
    U n=0;
    require(!s.empty(), "missing numeral");
    for(char c:s) {
        unsigned d=c-'0';
        require(d<=9, "invalid digit");
        if(n>(~U(0)-d)/10) {
            require(saturate, "integer out of range");
            return ~U(0);
        }
        n=n*10+d;
    }
    return n;
}
void load() {
    ifstream in("bounds");
    string a,b;
    for(int j=0;j<=300;j++) {
        require(bool(in>>a>>b),"missing integer bounds");
        M[j]=number(a,true); roots[j]=number(b,true);
    }
    ifstream cat("catalog.dat");
    require(bool(cat),"no catalogue");
    int c;
    core.reserve(1700000);
    while(cat>>a>>c) core.emplace(number(a),c);
    require(cat.eof() && !cat.bad(),"catalogue read error");
    ifstream ps("large.dat");
    require(bool(ps),"missing prime table");
    while(ps>>a) primes.insert(number(a));
    vector<bool> sieve(65536,true);
    for(int p=2;p<65536;++p) if(sieve[p]) {
        trial.push_back(p);
        for(int j=2*p;j<65536;j+=p) sieve[j]=false;
    }
}
void provePrime(U p) {
    if(primes.count(p)) return;
    require(p>=2 && p<BIG,"prime factor without a proof");
    for(int d:trial) {
        if(uint64_t(d)*d>p) break;
        require(p%d!=0,"composite factor");
    }
    primes.insert(p);
}
// For n=x+y, x<=y, and cost <=t, the budget i of x must
// permit y>=ceil(n/2) and x+y<=M[i]+M[t-i]. Avoid wraparound.
int width(U n,int t) {
    U best=0;
    for(int i=1;i<t && M[t-i]>=n/2+n%2;i++) {
        if(M[i]>=n || M[t-i]>=n-M[i]) best=M[i];
    }
    best=min(best,n/2);
    require(best<=S,"increase the small table");
    return (int)best;
}
void buildSmall() {
    fill(small,small+S+1,1000);
    small[1]=1;
    for(int n=2;n<=S;n++) {
        int v=min(small[n],1+small[n-1]);
        int w=width(n,v-1);
        for(int a=2;a<=w;a++) v=min(v,small[a]+small[n-a]);
        small[n]=v;
        // Each unordered factor pair updates its product once.
        for(int j=2;j<=n && j<=S/n;j++)
            small[n*j]=min(small[n*j],v+small[j]);
    }
}
int lower(U n) {
    if(n<=S) return small[(int)n];
    auto it=claim.find(n);
    if(it!=claim.end()) return abs(it->second);
    int c=min<int>(budget,lower_bound(roots+1,roots+301,n)-roots+3);
    int z=0;
    while(n%3==0) { n/=3; z+=3; }
    if(n==1) return z;
    auto j=core.find(n);
    return j==core.end()?c:min(c,j->second+z);
}
// Enumerate divisors up to sqrt(n) using the complete prime powers.
// All partial products divide n, by the prior check using exact divisions.
void products(U n,int bound,const vector<pair<U,int>>& f,int i,U d) {
    if(d>n/d) return;
    if(i==(int)f.size()) {
        if(d>1) {
            prodPairs++;
            require(lower(d)+lower(n/d)>=bound,"uncovered product");
        }
        return;
    }
    auto [p,e]=f[i];
    for(int j=0;j<=e;j++) {
        products(n,bound,f,i+1,d);
        if(j<e) d*=p;
    }
}
// For many-divisor rows, share lower-bound lookups across a full
// divisor lattice. The proof is the same pair test as products().
// A negative entry means the product checks were already completed.
struct Lattice {
    int size;
    U n;
    vector<pair<U,int>> factor;
};
vector<Lattice> pending;
void checkLattices() {
    sort(pending.begin(),pending.end(),[](const auto& a,const auto& b) {
        return a.size>b.size;
    });
    for(const auto& box:pending) {
        if(claim.at(box.n)<0) continue;
        vector<U> d(box.size);
        d[0]=1;
        int len=1;
        for(auto [p,e]:box.factor) {
            for(int j=len;j<len*(e+1);j++) d[j]=d[j-len]*p;
            len*=e+1;
        }
        require(len==box.size && d.back()==box.n,"lattice construction");
        vector<int> price(len), part(len);
        for(int i=1;i<len;i++) price[i]=lower(d[i]);
        for(int i=1;i<len;i++) {
            auto it=claim.find(d[i]);
            if(it==claim.end() || it->second<0) continue;
            // Each index is an exponent tuple in mixed radix. Enumerate
            // all coordinatewise subtuples. The complement has index i-j.
            part[0]=0;
            int size=1, stride=1;
            for(auto [p,e]:box.factor) {
                int digit=(i/stride)%(e+1);
                for(int j=size;j<size*(digit+1);j++)
                    part[j]=part[j-size]+stride;
                size*=digit+1;
                stride*=e+1;
            }
            require(part[size-1]==i,"bad subtuple");
            for(int k=1;k<size-1 && part[k]<=i/2;k++) {
                int j=part[k];
                prodPairs++;
                require(price[j]+price[i-j]>=price[i],"uncovered lattice product");
            }
            it->second=-it->second;
        }
    }
}
void checkRow(const string& s,U target) {
    istringstream line(s);
    string a,b;
    require(bool(line>>a>>b),"short row");
    U n=number(a), h=number(b);
    require(n>S && n<=target && h>0 && h<=U(budget),"invalid claim");
    require(claim.at(n)==int(h),"inconsistent row");
    U r=n;
    vector<pair<U,int>> f;
    while(line>>a) {
        U p=number(a);
        provePrime(p);
        require(r%p==0,"factor mismatch");
        r/=p;
        if(!f.empty() && p==f.back().first) f.back().second++;
        else {
            require(f.empty() || p>f.back().first,"unsorted prime list");
            f.emplace_back(p,1);
        }
    }
    require(r==1,"incomplete factorization");
    int size=1;
    for(auto [p,e]:f) if(size<=1000000) size*=e+1;
    if(512<=size && size<=1000000) pending.push_back({size,n,f});
    else {
        products(n,int(h),f,0,1);
        claim.at(n)=-int(h);
    }
    int w=width(n,int(h)-1);
    for(int x=1;x<=w;x++) {
        sumPairs++;
        require(small[x]+lower(n-x)>=int(h),"uncovered sum");
    }
    rows++;
}
int main(int argc,char**argv) {
    require(argc==4,"usage: replay k previous-range proof.txt");
    int k=stoi(argv[1]), prev=stoi(argv[2]);
    require(21<=k && k<=150 && 0<=prev && prev<min(k,128),"bad endpoint");
    budget=2*k;
    U target=(k>=128 ? ~U(0) : U(1)<<k);
    load();
    buildSmall();
    for(int i=21;i<=prev;++i) claim[U(1)<<i]=2*i;
    // Read all proposed bounds. Strict decrease of child values ensures that
    // simultaneous certification is well founded regardless of row order.
    ifstream in(argv[3]);
    require(bool(in),"no proof");
    string line,a,b;
    while(getline(in,line)) {
        istringstream row(line);
        require(bool(row>>a>>b),"truncated claim");
        U n=number(a), h=number(b);
        require(n>S && n<=target && h>0 && h<=U(budget),"bad row");
        require(claim.emplace(n,int(h)).second,"duplicate rows");
    }
    require(in.eof() && !in.bad(),"input error");
    in.clear(); in.seekg(0);
    while(getline(in,line)) checkRow(line,target);
    require(in.eof() && !in.bad() && rows+max(0,prev-20)==(long long)claim.size(),"missing rows");
    checkLattices();
    if(k>=128) {
        // M(0) is unused. The width for 2^128-1 covers every split
        // of 2^128 as the required large side still has size >=2^127.
        require(lower(U(1)<<127)>=254,"missing predecessor");
        int w=width(target,255);
        for(int x=1;x<=w;++x) {
            require(small[x]+lower(target-(x-1))>=256,"uncovered endpoint sum");
            sumPairs++;
        }
        cout<<"Endpoint width "<<w<<". Predecessor covers every proper exponent.\n";
    } else require(lower(target)>=2*k,"endpoint missing");
    if(k>=129) {
        ifstream pairs("pairs.dat");
        require(bool(pairs),"missing frontier");
        int t, count=0;
        auto bound=[](U v){
            int i=lower_bound(M+1,M+301,v)-M;
            return max(lower(v),i);
        };
        while(pairs>>a>>b>>t){
            require(bound(number(a))+bound(number(b))>t,"outer product");
            count++;
        }
        require((k>129 || count==16066) && pairs.eof() && !pairs.bad(),"incomplete frontier");
    }
    cout<<"VERIFIED C(2^"<<k<<") = "<<2*k;
    if(prev) cout<<" assuming equality through "<<prev;
    cout<<"\nRows "<<rows<<", additive pairs "<<sumPairs
        <<", product pairs "<<prodPairs<<".\n";
    return 0;
}
