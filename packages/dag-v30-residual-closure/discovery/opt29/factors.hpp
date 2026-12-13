#pragma once
#include "common.hpp"
using Witness=tuple<Z,int,Z>;
using Proofs=map<Z,vector<Witness>>;
struct FactorPool {
    Proofs primes;
    map<Z,Factors> cones;
    set<Z> failed, cheapFailed;
    long cheapHits=0,cheapTries=0;
    long remaining;
    Clock::time_point deadline;
    long reused=0,fresh=0,poolHits=0,poolChecks=0;
    vector<Z> known,tree; size_t leaf=1;
    void buildPool(){
        set<Z> ps; for(auto& [p,w]:primes)ps.insert(p);
        for(auto& [n,fs]:cones)ps.insert(fs.begin(),fs.end());
        known.assign(ps.begin(),ps.end());leaf=1;while(leaf<known.size())leaf*=2;
        tree.assign(2*leaf,Z(1));for(size_t i=0;i<known.size();++i)tree[leaf+i]=known[i];
        for(size_t i=leaf-1;i>0;--i)tree[i]=tree[2*i]*tree[2*i+1];
    }
    void stripNode(Z& m,const Z& g,size_t i,Factors& out){
        if(g==1)return;
        if(i>=leaf){require(i-leaf<known.size(),"pool index");const Z& p=known[i-leaf];
            while(isDivisor(p,m)){m/=p;out.push_back(p);}return;}
        Z l=gcdz(g,tree[2*i]);stripNode(m,l,2*i,out);stripNode(m,g/l,2*i+1,out);
    }
    bool pooled(const Z& n,Factors& out){
        if(tree.empty())return false;
        ++poolChecks;Z m=n;Factors fs;
        Z g=gcdz(m,tree[1]);stripNode(m,g,1,fs);
        if(m!=1)return false;
        out=move(fs);++poolHits;return true;
    }
    static bool tiny(const Z& n){
        if(n<2||n>=100000)return false;
        static const auto P=[](){array<bool,100000> a{};a.fill(true);a[0]=a[1]=false;for(int p=2;p*p<100000;p++)if(a[p])for(int j=p*p;j<100000;j+=p)a[j]=false;return a;}();
        return P[n.get_ui()];
    }
    static const vector<unsigned>& trialPrimes(){static const auto p=[](){vector<unsigned> a;for(unsigned i=2;i<=997;i++)if(tiny(Z(i)))a.push_back(i);return a;}();return p;}
    bool proved(const Z& p)const{return p<100000?tiny(p):primes.count(p);}
    bool certify(const Z& n,const vector<Witness>& rows){
        if(n<100000)return tiny(n);
        Z F=1;set<Z> seen;
        for(auto& [p,e,a]:rows){
            if(p<2||p>=n||!proved(p)||e<1||e>100000||!seen.insert(p).second)return false;
            F*=power(p,e);
            if(!isDivisor(F,n-1)||modpow(a,n-1,n)!=1||gcdz(modpow(a,(n-1)/p,n)-1,n)!=1)return false;
        }
        if(F*F<=n)return false;
        primes[n]=rows;return true;
    }
    void load(string file){
        if(file.empty())return;
        ifstream in(file);require(bool(in),"hints missing");
        string s;while(getline(in,s)){
            istringstream l(s);char type;Z n;require(bool(l>>type>>n)&&n>=2,"bad hint");
            if(type=='P'){
                vector<Witness> rows;Z p,a;int e;
                while(l>>p){require(bool(l>>e>>a),"bad witness");rows.push_back({p,e,a});}
                require(certify(n,rows),"unproved prime hint "+n.get_str());
            }else if(type=='F'){
                Z x,prod=1;Factors fs;while(l>>x){require(proved(x),"unproved factor");prod*=x;fs.push_back(x);}
                require(prod==n,"hint product");sort(fs.begin(),fs.end());cones[n]=fs;
            }else throw runtime_error("hint type");
        }
    }
    Z split(const Z& n){
        for(int c=1;c<=12&&remaining>0;c++){
            Z x=2,y=2,g=1;
            for(int j=0;j<65536&&remaining>0;j+=64){
                if(Clock::now()>deadline)return 0;
                Z prod=1;
                for(int i=0;i<64;i++){
                    x=(x*x+c)%n;y=(y*y+c)%n;y=(y*y+c)%n;
                    prod=prod*(x-y)%n;
                }
                remaining-=64;g=gcdz(prod,n);
                if(g==n)break;
                if(g>1)return g;
            }
        }
        return 0;
    }
    bool prime(const Z& n){
        if(proved(n))return true;
        if(n<100000||!mpz_probab_prime_p(n.get_mpz_t(),16))return false;
        // Probable primality only selects the attempt. Every accepted prime
        // has a complete Pocklington chain ending at trial division.
        Factors f;bool complete=factor(n-1,f,false);
        (void)complete; // a partial factorization can already suffice
        map<Z,int> mult;for(auto& p:f)mult[p]++;
        vector<Witness> rows;Z F=1;
        for(auto& [p,e]:mult){
            for(int a=2;a<=64;a++)if(modpow(a,n-1,n)==1&&gcdz(modpow(a,(n-1)/p,n)-1,n)==1){
                rows.push_back({p,e,a});F*=power(p,e);break;
            }
            if(F*F>n)return certify(n,rows);
        }
        return false;
    }
    bool inherit(const Z& n,Factors& out){
        auto pos=cones.find(n);
        if(pos!=cones.end()){out=pos->second;reused++;return true;}
        // Ancestor lookup is optional. Cap misses on large independent jobs.
        int probes=0;
        for(auto it=cones.upper_bound(n);it!=cones.end()&&probes++<512;++it)if(isDivisor(n,it->first)){
            Z m=n;for(auto& p:it->second)if(isDivisor(p,m)){m/=p;out.push_back(p);}
            require(m==1,"factor inheritance");reused++;return true;
        }
        return false;
    }
    bool factor(Z n,Factors& out,bool ancestors=true){
        if(n==1)return true;
        if(ancestors&&inherit(n,out))return true;
        if(!tree.empty()){Z g=gcdz(n,tree[1]);stripNode(n,g,1,out);if(n==1){++poolHits;return true;}}
        for(unsigned p:trialPrimes()){
            if(n==1)break;
            if(n<100000&&n<p*p){out.push_back(n);return true;}
            while(mpz_divisible_ui_p(n.get_mpz_t(),p)){out.push_back(Z(p));n/=p;}
        }
        if(n==1)return true;
        if(Clock::now()>deadline)return false;
        if(prime(n)){out.push_back(n);return true;}
        Z d=split(n);if(!d)return false;
        return factor(d,out,false)&&factor(n/d,out,false);
    }
    bool cheap(const Z& n,Factors& f){
        if(cheapFailed.count(n)||Clock::now()>deadline)return false;
        ++cheapTries;long save=remaining;remaining=0;
        bool ok=factor(n,f,false);remaining=save;
        if(!ok){f.clear();if(Clock::now()<deadline)cheapFailed.insert(n);return false;}
        Z prod=1;for(auto& p:f){require(proved(p),"unproved cheap factor");prod*=p;}
        require(prod==n,"cheap product");sort(f.begin(),f.end());cones[n]=f;++cheapHits;return true;
    }
    bool get(const Z& n,Factors& f){
        if(inherit(n,f))return true;
        if(pooled(n,f)){cones[n]=f;reused++;return true;}
        if(failed.count(n))return false;
        if(!factor(n,f,false)){if(Clock::now()<deadline)failed.insert(n);f.clear();return false;}
        Z v=1;for(auto& p:f){require(proved(p),"unproved");v*=p;}
        require(v==n,"factor product");sort(f.begin(),f.end());cones[n]=f;fresh++;return true;
    }
};
bool divisors(const Factors& fs,Factors& D,size_t cap){
    map<Z,int> count;for(auto& p:fs)count[p]++;
    D={1};for(auto& [p,e]:count){
        size_t k=D.size();if(k>cap/(1+e))return false;
        Z a=1;for(int j=1;j<=e;j++){a*=p;for(size_t i=0;i<k;i++)D.push_back(a*D[i]);}
    }
    return true;
}
