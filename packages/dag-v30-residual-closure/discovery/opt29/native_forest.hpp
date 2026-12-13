#pragma once
// Requires common.hpp. Discovery only: original or v24 independent replay required.
// Forest structure persists across rounds for the lifetime of the catalogue.
struct ConeForest24 {
    static constexpr size_t B=128;
    const Tables& db;
    size_t T=1,J=1,blocks=0;
    vector<Z> P,mn;
    explicit ConeForest24(const Tables& d):db(d){}
    void build(int threads,size_t want){
        if(!P.empty()&&blocks>=want)return;
        blocks=want;T=J=1;
        while(T<blocks)T*=2;while(J<128&&J<T)J*=2;
        P.assign(2*T,Z(1));mn.resize(2*T);
        #pragma omp parallel for num_threads(threads) schedule(dynamic,32)
        for(size_t j=0;j<blocks;++j){
            vector<Z>x;Z m=0;
            for(size_t k=j*B;k<min((j+1)*B,db.offsets.size());++k){auto a=db.atom(k);x.push_back(a.first);if(m==0||a.first<m)m=a.first;}
            while(x.size()>1){size_t s=0;for(size_t k=0;k+1<x.size();k+=2)x[s++]=x[k]*x[k+1];if(x.size()%2)x[s++]=x.back();x.resize(s);}
            P[T+j]=move(x[0]);mn[T+j]=move(m);
        }
        for(size_t step=T/2;step>=J;step/=2){
            #pragma omp parallel for num_threads(threads) schedule(dynamic,32)
            for(size_t j=step;j<2*step;++j){P[j]=P[2*j]*P[2*j+1];auto& x=mn[2*j];auto& y=mn[2*j+1];mn[j]=(x==0||(y!=0&&y<x))?y:x;}
        }
    }
    void scan(const vector<Z>& roots,Cones& out,int threads){
        if(roots.empty())return;
        if(db.offsets.empty()){for(auto& n:roots)out[n]={};return;}
        Z mx=0;for(const auto& n:roots)if(n>mx)mx=n;
        size_t want=(db.atomPrefix(mx/2)+B-1)/B;
        if(!want){for(auto& n:roots)out[n]={};return;}
        build(threads,want);
        size_t R=1;while(R<roots.size())R*=2;vector<Z>L(2*R,1);
        for(size_t i=0;i<roots.size();++i){L[R+i]=roots[i];out[roots[i]]={};}
        for(size_t step=R/2;step;step/=2){
            #pragma omp parallel for num_threads(threads) schedule(dynamic,32)
            for(size_t j=step;j<2*step;++j)mpz_lcm(L[j].get_mpz_t(),L[2*j].get_mpz_t(),L[2*j+1].get_mpz_t());
        }
        vector<vector<Atom>> candidates(threads);
        #pragma omp parallel for num_threads(threads) schedule(dynamic,1)
        for(size_t i=J;i<2*J;++i){int w=omp_get_thread_num();
            auto rec=[&](auto&& self,size_t j,const Z& g)->void{
                if(mn[j]==0||g<mn[j]||mn[j]>mx/2)return;Z h=gcdz(P[j],g);if(h<mn[j])return;
                if(j>=T){for(size_t k=(j-T)*B;k<min((j-T+1)*B,db.offsets.size());++k){auto a=db.atom(k);if(a.first<=h&&isDivisor(a.first,h))candidates[w].push_back(move(a));}return;}
                self(self,2*j,h);self(self,2*j+1,h);
            };rec(rec,i,L[1]);
        }
        vector<Atom> cand;for(auto& v:candidates)cand.insert(cand.end(),make_move_iterator(v.begin()),make_move_iterator(v.end()));
        vector<vector<pair<size_t,size_t>>> hits(threads);
        #pragma omp parallel for num_threads(threads) schedule(dynamic,16)
        for(size_t i=0;i<cand.size();++i){int w=omp_get_thread_num();auto& f=cand[i].first;
            auto route=[&](auto&& self,size_t j)->void{
                if(f>L[j]||!isDivisor(f,L[j]))return;
                if(j>=R){size_t k=j-R;if(k<roots.size()&&f<roots[k])hits[w].push_back({k,i});return;}
                self(self,2*j);self(self,2*j+1);
            };route(route,1);
        }
        for(auto& v:hits)for(auto [j,i]:v)out[roots[j]].push_back(cand[i]);
        for(auto& n:roots)sort(out[n].begin(),out[n].end());
    }
};
