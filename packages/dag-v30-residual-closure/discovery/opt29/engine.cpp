#include "factors.hpp"
#ifdef DYADIC_NATIVE
#include "../../../../native/bounds.hpp"
#include "../../../../native/unit_split.hpp"
#include "../../../../native/proposals.hpp"
#endif
#include "native_forest.hpp"
#include "ancestor26.hpp"
#include "direct27.hpp"
#include "maxroots28.hpp"
enum Result { NO=0,YES=1,UNKNOWN=2 };
#include "interval29.hpp"
struct Bound {
    int no=0,yes=INF;
    Z pivot=0,child=0;
    int cost=0;
};
struct Config {
    long nodes=300000,rho=300000,divs=200000;
    int scanThreads=0,threads=1,small=30000,rounds=20,sliceMs=0,forestMin=1024,cheapBits=0,refresh=0,directMax=32;
    double seconds=120;
    string hints,index,reuse,seed;
};
using Seed=map<pair<Z,char>,int>;
struct Solver {
    const Tables& db;const Config& opt;const Cones& cones;const Seed& seed;
    map<Z,Z> coneSource;map<Z,int> floorMemo;
    Ancestor26 ancestors;
    FactorPool pool;
    map<Z,Bound> C,A;
    map<Z,Factors> used;
    set<Z> missing;
    map<string,long> stats;
    map<pair<Z,int>,int> pending;
    Solver(const Tables& d,const Config& c,const Cones& cs,FactorPool f,const Seed& sd):db(d),opt(c),cones(cs),seed(sd),pool(move(f)){}
    bool over(){return stats["states"]>=opt.nodes||Clock::now()>=pool.deadline;}
    int seeded(const Z& n,char mode){auto i=seed.find({n,mode});return i==seed.end()?0:i->second;}
#ifdef DYADIC_NATIVE
    ResidueBounds residue{db.K};
    unique_ptr<EligibleAtoms> index;
    set<Z> unavailable;
    DigitBound digit{int(db.M.size())-1};
#endif
    int lower(const Z& n){
        auto it=floorMemo.find(n);int x;if(it==floorMemo.end()){x=max(db.floorCost(n),seeded(n,'C')+1);
#ifdef DYADIC_NATIVE
        if(n>=db.small.size())x=residue.lower(n,digit.lower(n,x));
#endif
        floorMemo.emplace(n,x);}else x=it->second;
        auto i=C.find(n);return max(x,i==C.end()?0:i->second.no+1);
    }
    Result add(const Z& n,int t){
        if(t<2||n<2||n>db.M[t]||t<=seeded(n,'A'))return NO;
#ifdef DYADIC_NATIVE
        if(residue.lower(n,t,true)>t)return NO;
#endif
        Bound& r=A[n];
        if(t<=r.no)return NO;
        if(t>=r.yes)return YES;
        if(over())return UNKNOWN;
        stats["states"]++;
        int w=db.width(n,t);
        bool un=w>=(int)db.small.size();
        if(un)stats["width_limit"]++;
        for(int j=1;j<=w&&j<(int)db.small.size();j++){
#ifdef DYADIC_NATIVE
            if(covered_by_unit_split(db.small,j))continue;
#endif
            if(over())return UNKNOWN;
            int l=db.small[j];if(l>=t)continue;
            Result z=possible(n-j,t-l);
            if(z==YES){r.yes=t;r.child=j;r.cost=l;return YES;}
            un|=z==UNKNOWN;
        }
        if(un)return UNKNOWN;
        r.no=t;return NO;
    }
    Result lightProduct(const Z& n,int t,Bound& r,const Hits* parent){
        Hits hits;Z source=0;Factors fs,ds;
#ifdef DYADIC_NATIVE
        if(parent){
            hits=index->quotient_hits(n,t,*parent);
            ++stats["quotient_scans_reused"];
        }else hits=index->hits(n,t);
        source=-(n+1);
#else
        auto it=coneSource.find(n);auto i=it==coneSource.end()?ancestors.find(n,cones):cones.find(it->second);
        if(i!=cones.end())coneSource[n]=i->first;
        if(i!=cones.end()){
            for(auto& a:i->second)if(a.first<n&&isDivisor(a.first,n))hits.push_back(a);
            source=-i->first;stats["cone_reuses"]++;
        }else if((pool.inherit(n,fs)||pool.pooled(n,fs)||(opt.cheapBits>0&&mpz_sizeinbase(n.get_mpz_t(),2)<=size_t(opt.cheapBits)&&pool.cheap(n,fs)))&&divisors(fs,ds,opt.divs)){
            for(auto& d:ds)if(d>1&&d<n){
                int c=db.quote(d,true);if(c!=INF)hits.emplace_back(d,c);
            }
            source=-1;used[n]=fs;stats["factored_light"]++;
        }else{missing.insert(n);return UNKNOWN;}
#endif
        bool un=false;
        for(auto& [d,c]:hits){
#ifdef DYADIC_NATIVE
            Result z=possible(n/d,t-c,&hits);
#else
            if(c>t-2)continue;
            int j=2*c-t;
            if(power(d,6)*db.p3[max(0,-j)]<power(n,3)*db.p3[max(0,j)])continue;
            Result z=possible(n/d,t-c);
#endif
            if(z==YES){r.child=d;r.cost=c;return YES;}
            un|=z==UNKNOWN;
        }
        if(un)return UNKNOWN;
        r.pivot=source;return NO;
    }
    // A flattened product has an additive factor carrying each marked prime.
    // Alternatively it has one factor of defect <= half its total defect.
    Result transfer(const Z& n,int t,Bound& r){
        Factors fs,ds;
        if(!pool.get(n,fs)){
#ifdef DYADIC_NATIVE
            if(over()||unavailable.count(n)||!external_factors(n,pool,fs)){
                unavailable.insert(n);stats["unfactored"]++;return UNKNOWN;
            }
#else
            stats["unfactored"]++;return UNKNOWN;
#endif
        }
        if(!divisors(fs,ds,opt.divs)){stats["divisor_limit"]++;return UNKNOWN;}
        used[n]=fs;stats["transfer"]++;
        if(n<db.cutoff(t,39,4))stats["above_9.75"]++;
#ifdef DYADIC_NATIVE
        vector<Z> ids;
        for(const auto& d:ds){
            if(d<=1 || d*d>n)continue;
            if(lower(d)+lower(n/d)<=t)ids.push_back(d);
        }
        sort(ids.begin(),ids.end());
        if(large_atom(n,ids)){
            bool closed=true;
            for(const auto& d:ids)
                if(add(n/d,t-lower(d))!=NO){closed=false;break;}
            if(closed){r.pivot=n;stats["divisor_pair_cuts"]++;return NO;}
        }
#endif
        struct Row {Z d,b;int lo,hi,half;};
        vector<Row> rows;
        map<Z,long> count;for(auto& p:fs)count[p]=0;
        long halfCount=0;
        for(auto& d:ds)if(d>1&&d<n){
            Z b=n/d;
            int hi=t-lower(b),lo=max(lower(d),seeded(d,'A')+1);
            if(auto it=A.find(d);it!=A.end())lo=max(lo,it->second.no+1);
            lo=max(lo,int(lower_bound(db.Amax.begin(),db.Amax.end(),d)-db.Amax.begin()));
            if(lo>hi)continue;
            int h=hi;
            Z f=power(d,3),g=power(b,3);
            while(h>=lo&&f*db.p3[max(0,t-2*h)]<g*db.p3[max(0,2*h-t)])h--;
            halfCount+=max(0,h-lo+1);
            for(auto& [p,m]:count)if(isDivisor(p,d))m+=hi-lo+1;
            rows.push_back({d,b,lo,hi,h});
            stats["before_filter"]+=hi-lo+1;
        }
        Z mark=0;long score=LONG_MAX;
        for(auto& [p,m]:count)if(m<score){score=m;mark=p;}
        if(halfCount<score)mark=0;
        stats[mark==0?"half":"marked"]++;
        if(score==0)stats["prime_cuts"]++;
        bool un=false;
        for(auto& [d,b,lo,hi,h]:rows){
            if(mark!=0&&!isDivisor(mark,d))continue;
            int chosen=0;
            Result z=interval29(lo,mark==0?h:hi,
                [&](int i){++stats["allocations"];return add(d,i);},
                [&](int i){return t-i<lower(b)?NO:possible(b,t-i);},
                [&](){return over();},[&](int i){chosen=i;});
            if(z==YES){r.child=d;r.cost=chosen;return YES;}
            un|=z==UNKNOWN;
        }
        if(un)return UNKNOWN;
        r.pivot=mark;return NO;
    }
    Result possible(const Z& n,int t,const Hits* parent=nullptr){
        if(t<1||n>db.M[t]||t<=seeded(n,'C'))return NO;
        if(n<db.small.size())return db.small[n.get_ui()]<=t?YES:NO;
#ifdef DYADIC_NATIVE
        if(lower(n)>t)return NO;
#endif
        if(t<=db.K&&n>=db.light[t])return db.lookup(n)<=t?YES:NO;
        Bound& r=C[n];
        if(t<=r.no)return NO;
        if(t>=r.yes)return YES;
        if(over())return UNKNOWN;
        auto key=make_pair(n,t);
        if(pending.count(key))return UNKNOWN;
        stats["states"]++;
        Result a=add(n,t);
        if(a==YES){r.yes=t;r.child=0;r.cost=0;return YES;}
        if(over())return UNKNOWN;
        Z old=r.pivot;
        Result z=t<=db.K&&n>=db.medium[t]?lightProduct(n,t,r,parent):transfer(n,t,r);
        if(z==YES){r.yes=t;return YES;}
        if(z==NO&&a==NO){r.no=t;return NO;}
        r.pivot=old;pending[key]=1;return UNKNOWN;
    }
};
struct Task {char mode; Z n; int t;};
struct Job { Task root; size_t start,end; bool truncated; };
int main(int argc,char** argv)try{
    Config cfg;
    for(int j=1;j<argc;j+=2){
        string s=argv[j];require(j+1<argc,"argument missing");string v=argv[j+1];
        if(s=="--threads")cfg.threads=stoi(v);
        else if(s=="--scan-threads")cfg.scanThreads=stoi(v);
        else if(s=="--forest-min")cfg.forestMin=stoi(v);
        else if(s=="--direct-max")cfg.directMax=stoi(v);
        else if(s=="--cheap-bits")cfg.cheapBits=stoi(v);
        else if(s=="--refresh")cfg.refresh=stoi(v);
        else if(s=="--small")cfg.small=stoi(v);
        else if(s=="--slice-ms")cfg.sliceMs=stoi(v);
        else if(s=="--seconds")cfg.seconds=stod(v);
        else if(s=="--rounds")cfg.rounds=stoi(v);
        else if(s=="--rho")cfg.rho=stol(v);
        else if(s=="--divisors")cfg.divs=stol(v);
        else if(s=="--nodes")cfg.nodes=stol(v);
        else if(s=="--index")cfg.index=v;
        else if(s=="--hints")cfg.hints=v;
        else if(s=="--reuse")cfg.reuse=v;
        else if(s=="--seed")cfg.seed=v;
        else throw runtime_error("bad flag "+s);
    }
    if(!cfg.scanThreads)cfg.scanThreads=cfg.threads;
    require(cfg.sliceMs>=0&&(!cfg.sliceMs||cfg.threads==1),"time slicing requires one recursive worker");
    require(cfg.scanThreads>=1&&cfg.scanThreads<=128,"scan threads");
    require(cfg.threads>=1&&cfg.threads<=128&&cfg.small>=4&&cfg.small<=3000000&&cfg.seconds>0&&cfg.seconds<=86400&&cfg.rounds>0&&cfg.nodes>0&&cfg.divs>=1&&cfg.rho>=0,"limits");
    char op;Z n;int t,K=0;vector<Task> inputs,tasks;
    while(cin>>op){
        require(bool(cin>>n>>t)&&(op=='A'||op=='C')&&n>=1&&t>=1&&t<=4096,"expected A|C positive_integer budget(1..4096)");
        inputs.push_back({op,n,t});K=max(K,t);
    }
    require(!inputs.empty()&&cin.eof(),"empty or malformed input");
    auto start=Clock::now();
    Tables db(K,cfg.small,cfg.index);
    Cones cones;ConeForest24 forest(db);
    // Discovery only. The verifier always rescans the full mathematical
    // catalogue for every H row, including those reused here.
    if(!cfg.reuse.empty()){
        ifstream old(cfg.reuse);string line,tag;int small,depth;
        require(bool(old>>tag>>small>>depth)&&tag=="IC18"&&depth==db.K&&depth>0,"cone index mismatch");
        while(getline(old,line))if(line.substr(0,2)=="H "){
            istringstream l(line);Z m,d;int c;
            require(bool(l>>tag>>m)&&m>=2&&!cones.count(m),"bad cone");Hits& h=cones[m];
            while(l>>d){
                require(bool(l>>c)&&d>1&&d<m&&isDivisor(d,m)&&db.quote(d,true)==c,"bad cone hit");
                h.emplace_back(d,c);
            }
        }
        cerr<<"discovery cones loaded "<<cones.size()<<" (replay required)"<<endl;
    }
    Seed seed;
    vector<string> inherited;
    if(!cfg.seed.empty()){
        ifstream old(cfg.seed);string tag,line;int small,depth;
        require(bool(old>>tag>>small>>depth)&&tag=="IC18"&&small==cfg.small&&depth==db.K,"seed header mismatch");
        require(cfg.reuse==cfg.seed,"seed must also be used as cone source");
        while(getline(old,line))if(line.size()>2){
            istringstream l(line);char op;l>>op;
            if(op=='N'){char m;Z n,p;int t;require(bool(l>>m>>n>>t>>p)&&n>=2&&t>=1&&t<=4096&&(m=='A'||m=='C'),"seed negative");seed[{n,m}]=max(seed[{n,m}],t);}
            // Preserve supporting rows. H rows are emitted from cones; R rows bind old targets and must not be copied.
            if(op=='P'||op=='F'||op=='N'||op=='Y')inherited.push_back(line);
        }
        cerr<<"discovery negative seed "<<seed.size()<<" (full replay required)"<<endl;
    }
    FactorPool base;base.remaining=cfg.rho;base.load(cfg.hints);base.buildPool();
    base.deadline=Clock::now()+chrono::milliseconds(long(1000*cfg.seconds));
    vector<Job> jobs;
    for(auto r:inputs){
        size_t first=tasks.size();bool trunc=false;
        if(r.mode=='C')tasks.push_back(r);
        else if(r.n>=2){
            int w=db.width(r.n,r.t);trunc=w>cfg.small;
            for(int i=1;i<=min(w,cfg.small);i++){
#ifdef DYADIC_NATIVE
                if(covered_by_unit_split(db.small,i))continue;
#endif
                if(db.small[i]<r.t)tasks.push_back({'C',r.n-i,r.t-db.small[i]});
            }
        }
        jobs.push_back({r,first,tasks.size(),trunc});
    }
    vector<unique_ptr<Solver>> engines;
    for(int i=0;i<cfg.threads;i++)engines.emplace_back(new Solver(db,cfg,cones,base,seed));
#ifdef DYADIC_NATIVE
    Z largest=0;
    for(const auto& task:inputs)largest=max(largest,task.n);
    for(auto& engine:engines)engine->index=make_unique<EligibleAtoms>(db,largest);
#endif
    vector<Result> results(tasks.size(),UNKNOWN);
    map<string,long> stats;
    for(int round=0;round<cfg.rounds;round++){
        for(auto& e:engines){e->pending.clear();e->missing.clear();e->ancestors.update(cones);if(cfg.refresh&&round)e->pool.buildPool();}
        bool sliced=false;
        if(cfg.sliceMs){
            // Time-box recursion so it cannot consume all time before discovery scans.
            auto& e=*engines[0];
            auto end=min(base.deadline,Clock::now()+chrono::milliseconds(cfg.sliceMs));
            size_t remaining=count(results.begin(),results.end(),UNKNOWN);
            for(size_t i=0;i<tasks.size()&&remaining;i++)if(results[i]==UNKNOWN){
                auto now=Clock::now();if(now>=end){sliced=true;break;}
                auto quantum=(end-now)/static_cast<long>(remaining);
                e.pool.deadline=min(end,now+max(quantum,chrono::duration_cast<Clock::duration>(chrono::milliseconds(1))));
                auto& a=tasks[i];results[i]=e.possible(a.n,a.t);
                sliced|=Clock::now()>=e.pool.deadline;remaining--;
            }
            e.pool.deadline=base.deadline;
        }else{
            #pragma omp parallel for schedule(static,1) num_threads(cfg.threads)
            for(size_t i=0;i<tasks.size();i++)if(results[i]==UNKNOWN){
                auto& a=tasks[i];results[i]=engines[omp_get_thread_num()]->possible(a.n,a.t);
            }
        }
        set<Z,greater<Z>> miss;for(auto& e:engines)miss.insert(e->missing.begin(),e->missing.end());
        if(round+1==cfg.rounds||Clock::now()>base.deadline)break;
        if(miss.empty()){if(sliced)continue;break;}
        MaxRoots28 maximal;
        for(auto& v:miss){maximal.add(v);if(maximal.roots.size()>=4096)break;}
        stats["maxroot_probes"]+=maximal.probes;stats["maxroot_filtered"]+=maximal.filtered;
        auto& roots=maximal.roots;
        cerr<<"cone pass "<<round+1<<" roots "<<roots.size()<<" queries "<<miss.size()<<endl;
        auto scanStart=Clock::now();if(cfg.directMax>0&&roots.size()<=size_t(cfg.directMax)&&mpz_sizeinbase(roots[0].get_mpz_t(),2)<=128){directScan27(db,roots,cones,cfg.scanThreads);stats["direct_passes"]++;}else if(cfg.forestMin>=0&&roots.size()>=size_t(cfg.forestMin)){forest.scan(roots,cones,cfg.scanThreads);stats["forest_passes"]++;}else scan(db,roots,cones,cfg.scanThreads);stats["scan_ms"]+=chrono::duration_cast<chrono::milliseconds>(Clock::now()-scanStart).count();stats["passes"]++;
    }
    Proofs primes;map<Z,Factors> factors;
    for(auto& e:engines){
        for(auto& [k,v]:e->stats)stats[k]+=v;
        for(auto& x:e->pool.failed)cerr<<"NEED "<<x<<"\n";
        stats["ancestor_probes"]+=e->ancestors.probes;stats["ancestor_filtered"]+=e->ancestors.filtered;stats["ancestor_queries"]+=e->ancestors.queries;stats["ancestor_miss_reuses"]+=e->ancestors.missReuses;
        stats["inherited"]+=e->pool.reused;stats["fresh"]+=e->pool.fresh;stats["pool_hits"]+=e->pool.poolHits;stats["pool_checks"]+=e->pool.poolChecks;
        primes.insert(e->pool.primes.begin(),e->pool.primes.end());
        factors.insert(e->used.begin(),e->used.end());
    }
#ifdef DYADIC_NATIVE
    cout<<"IC18D2 ";
#else
    cout<<"IC18 ";
#endif
    cout<<cfg.small<<" "<<db.K<<"\n";
    map<Z,string> oldPrime;vector<string> oldOther;
    for(auto& line:inherited){if(line[0]=='P'){istringstream l(line);char a;Z p;l>>a>>p;oldPrime[p]=line;}else oldOther.push_back(line);}
    for(auto& [p,a]:primes){ostringstream l;l<<"P "<<p;for(auto& [q,e,w]:a)l<<" "<<q<<" "<<e<<" "<<w;oldPrime[p]=l.str();}
    for(auto& [p,line]:oldPrime)cout<<line<<"\n";
    for(auto& line:oldOther)cout<<line<<"\n";
    for(auto& [m,f]:factors){cout<<"F "<<m;for(auto& x:f)cout<<" "<<x;cout<<"\n";}
    for(auto& [m,h]:cones){
        cout<<"H "<<m;for(auto& [x,c]:h)cout<<" "<<x<<" "<<c;cout<<"\n";
        stats["hits"]+=h.size();
    }
    for(auto& e:engines)for(char mode:string("AC")){
        for(auto& [m,b]:mode=='A'?e->A:e->C){
            if(b.no)cout<<"N "<<mode<<" "<<m<<" "<<b.no<<" "<<b.pivot<<"\n";
            if(b.yes<INF)cout<<"Y "<<mode<<" "<<m<<" "<<b.yes<<" "<<b.child<<" "<<b.cost<<"\n";
        }
    }
    bool complete=true;
    for(auto& j:jobs){
        auto r=j.root;Result z=j.truncated?UNKNOWN:NO;
        for(size_t i=j.start;i<j.end;i++){
            if(results[i]==YES){z=YES;break;}
            if(results[i]==UNKNOWN)z=UNKNOWN;
        }
        cout<<"R "<<r.mode<<" "<<r.n<<" "<<r.t<<" "<<int(z)<<"\n";
        cerr<<"RESULT "<<r.mode<<" "<<r.n<<" "<<r.t<<" "<<(z==YES?"YES":z==NO?"NO":"UNKNOWN")<<" tasks "<<j.end-j.start<<"\n";
        complete&=z!=UNKNOWN;
    }
    for(auto& e:engines){stats["cheap_tries"]+=e->pool.cheapTries;stats["cheap_hits"]+=e->pool.cheapHits;}
    stats["cones"]=cones.size();stats["threads"]=cfg.threads;stats["scan_threads"]=cfg.scanThreads;
    for(auto& [k,v]:stats)cerr<<k<<"="<<v<<" ";
    cerr<<"seconds="<<chrono::duration<double>(Clock::now()-start).count()<<"\n";
    cout.flush();require(bool(cout),"output failed");return complete?0:2;
}catch(exception& e){cerr<<e.what()<<"\n";return 1;}
