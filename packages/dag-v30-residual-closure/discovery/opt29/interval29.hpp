#pragma once
// YES/NO/UNKNOWN enum defined by caller. At index i, left(i) is
// nondecreasing in feasibility and right(i) is nonincreasing.
// UNKNOWN is not evidence; only certified NO prunes a half interval.
template<class Left,class Right,class Stop,class Hit>
Result interval29(int lo,int hi,Left left,Right right,Stop stop,Hit hit){
 if(lo>hi)return NO;
 bool unknown=false;
 std::vector<std::pair<int,int>> pending{{lo,hi}};
 while(!pending.empty()){
  if(stop())return UNKNOWN;
  auto [a,b]=pending.back();pending.pop_back();
  if(a>b)continue;
  int i=a+(b-a)/2;
  Result x=left(i);
  if(x==NO){if(i<b)pending.emplace_back(i+1,b);continue;}
  Result y=right(i);
  if(y==NO){if(a<i)pending.emplace_back(a,i-1);continue;}
  if(x==YES&&y==YES){hit(i);return YES;}
  unknown=true;
  // Search the half where the uncertified inequality is weaker first.
  if(x==YES){if(i<b)pending.emplace_back(i+1,b);if(a<i)pending.emplace_back(a,i-1);}
  else {if(a<i)pending.emplace_back(a,i-1);if(i<b)pending.emplace_back(i+1,b);}
 }
 return unknown?UNKNOWN:NO;
}
