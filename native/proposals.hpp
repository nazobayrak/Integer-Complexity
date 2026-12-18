#pragma once
// Use GNU coreutils for bounded proposals in the solver's <=141-bit domain.
// Every proposed prime still needs a checked Pocklington witness.
inline bool external_list(const Z& n, Factors& out){
    if(n<2||mpz_sizeinbase(n.get_mpz_t(),2)>141)return false;
    string cmd="timeout 0.25s factor "+n.get_str();
    FILE* file=popen(cmd.c_str(),"r");
    if(!file)return false;
    string line;
    char buf[512];
    while(fgets(buf,sizeof(buf),file))line+=buf;
    if(pclose(file)!=0)return false;
    istringstream input(line);string label;
    if(!(input>>label)||label!=n.get_str()+":")return false;
    Z p,product=1;
    while(input>>p){
        if(p<2||p>n)return false;
        product*=p;out.push_back(p);
    }
    return input.eof()&&!out.empty()&&product==n;
}
inline bool verify_proposal_prime(const Z& n,FactorPool& pool){
    if(pool.proved(n))return true;
    if(n<100000)return false;
    Factors factors;
    if(!external_list(n-1,factors))return false;
    map<Z,int> counts;
    for(auto& q:factors)++counts[q];
    vector<Witness> witnesses;
    for(auto& [q,e]:counts){
        if(!verify_proposal_prime(q,pool))return false;
        for(int w=2;w<=64;++w){
            if(modpow(w,n-1,n)==1&&gcdz(modpow(w,(n-1)/q,n)-1,n)==1){
                witnesses.emplace_back(q,e,w);break;
            }
        }
    }
    return pool.certify(n,witnesses);
}
inline bool external_factors(const Z& n,FactorPool& pool,Factors& out){
    Factors proposal;
    if(!external_list(n,proposal))return false;
    for(auto& p:proposal)if(!verify_proposal_prime(p,pool))return false;
    sort(proposal.begin(),proposal.end());
    pool.cones[n]=proposal;out=move(proposal);return true;
}
