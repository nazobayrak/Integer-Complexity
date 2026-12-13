#pragma once
#include "common.hpp"
// Complete small-batch scan with native unsigned 128-bit arithmetic.
// No factorisation or modular heuristic; every accepted hit is exact.
using U128=__uint128_t;
static U128 to128(const Z& n){uint64_t x[2]={};size_t count=0;require(mpz_sizeinbase(n.get_mpz_t(),2)<=128,"native scan range");mpz_export(x,&count,-1,8,0,0,n.get_mpz_t());return (U128(x[1])<<64)|x[0];}
static Z from128(U128 x){uint64_t a[2]={uint64_t(x),uint64_t(x>>64)};Z z;mpz_import(z.get_mpz_t(),2,-1,8,0,0,a);return z;}
static void directScan27(const Tables& db,const vector<Z>& roots,Cones& out,int threads){
    vector<U128> ns;U128 mx=0;for(auto& n:roots){ns.push_back(to128(n));mx=max(mx,ns.back());}
    vector<Hits> hits(roots.size());
    // Numeric sorted order permits an exact prefix cut at max(root)/2.
    Z cap=from128(mx/2);auto end=upper_bound(db.offsets.begin(),db.offsets.end(),cap,[&](const Z& z,size_t off){Z a;mpz_import(a.get_mpz_t(),db.w,1,1,0,0,&db.bytes[off]);return z<a;});
    size_t cnt=end-db.offsets.begin();vector<pair<U128,int>> atoms;atoms.reserve(cnt);
    for(size_t j=0;j<cnt;j++){size_t off=db.offsets[j];U128 a=0;for(int b=max(0,db.w-16);b<db.w;b++)a=(a<<8)|db.bytes[off+b];require(a>1&&a<=mx/2,"direct atom bounds");atoms.emplace_back(a,db.cost(off));}
    #pragma omp parallel for schedule(dynamic,1) num_threads(threads)
    for(size_t i=0;i<ns.size();i++){
        U128 n=ns[i];bool small=n<=UINT64_MAX;
        for(auto& [a,c]:atoms){if(a>n/2)break;bool ok=small?uint64_t(n)%uint64_t(a)==0:n%a==0;if(ok)hits[i].emplace_back(from128(a),c);}
    }
    for(size_t i=0;i<roots.size();i++)out[roots[i]]=move(hits[i]);
}
