#pragma once
// Input is a set of distinct integers in decreasing numeric order.
// A distinct multiple of v is >=2v and contains every prime-power
// signature bit of v. Only exact divisibility accepts a covering root.
struct MaxRoots28 {
 vector<Z> roots;
 vector<uint64_t> masks;
 array<vector<size_t>,64> posts;
 long probes=0,filtered=0;
 bool add(const Z& v){
   Z twice=2*v;uint64_t m=signature(v);
   const vector<size_t>* p=nullptr;
   for(uint64_t s=m;s;s&=s-1){auto& q=posts[__builtin_ctzll(s)];if(!p||q.size()<p->size())p=&q;}
   auto test=[&](size_t j){if(m&~masks[j]){++filtered;return false;}++probes;return isDivisor(v,roots[j]);};
   if(p){for(size_t j:*p){if(roots[j]<twice)break;if(test(j))return false;}}
   else for(size_t j=0;j<roots.size()&&roots[j]>=twice;++j)if(test(j))return false;
   size_t j=roots.size();roots.push_back(v);masks.push_back(m);
   for(uint64_t s=m;s;s&=s-1)posts[__builtin_ctzll(s)].push_back(j);
   return true;
 }
};
