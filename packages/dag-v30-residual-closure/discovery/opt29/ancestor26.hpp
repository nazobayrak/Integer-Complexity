#pragma once
// Immutable numeric keys in the cone map have stable addresses. New cones
// are appended to postings, never removed. Signature bits are necessary
// divisibility conditions only; accepted ancestors are verified exactly.
struct Ancestor26 {
 struct Entry { const Z* n; uint64_t mask; };
 vector<Entry> entries;
 array<vector<size_t>,64> postings;
 set<Z> seen;
 map<Z,pair<size_t,uint64_t>> misses;
 long probes=0,filtered=0,queries=0,missReuses=0;
 void update(const Cones& cs){
  for(auto& [n,h]:cs)if(seen.insert(n).second){
   uint64_t m=signature(n);size_t j=entries.size();entries.push_back({&n,m});
   for(uint64_t s=m;s;s&=s-1)postings[__builtin_ctzll(s)].push_back(j);
  }
 }
 Cones::const_iterator find(const Z& n,const Cones& cs){
  ++queries;
  auto direct=cs.find(n);if(direct!=cs.end())return direct;
  auto [it,newkey]=misses.try_emplace(n,make_pair(size_t(0),uint64_t(0)));
  auto& [begin,m]=it->second;
  if(newkey)m=signature(n);else ++missReuses;
  const vector<size_t>* p=nullptr;
  for(uint64_t s=m;s;s&=s-1){auto& v=postings[__builtin_ctzll(s)];if(!p||v.size()<p->size())p=&v;}
  const Z* best=nullptr;
  auto test=[&](size_t j){auto& e=entries[j];if(*e.n<n||(best&&*e.n>=*best)||(m&~e.mask)){++filtered;return;}
   ++probes;if(isDivisor(n,*e.n))best=e.n;};
  if(p){for(auto k=lower_bound(p->begin(),p->end(),begin);k!=p->end();++k)test(*k);}
  else for(size_t j=begin;j<entries.size();++j)test(j);
  if(best){misses.erase(it);return cs.find(*best);}
  begin=entries.size();return cs.end();
 }
};
