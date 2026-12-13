#include <bits/stdc++.h>
using namespace std;
enum Result { NO=0,YES=1,UNKNOWN=2 };
#include "interval29.hpp"
int main(){long long checks=0; for(int n=1;n<=7;n++)for(int L=0;L<=n;L++)for(int R=-1;R<n;R++)for(int mx=0;mx<(1<<n);mx++)for(int my=0;my<(1<<n);my++){
 auto l=[&](int i){return (mx>>i)&1?UNKNOWN:i>=L?YES:NO;};auto r=[&](int i){return (my>>i)&1?UNKNOWN:i<=R?YES:NO;};int hit=-1;Result z=interval29(0,n-1,l,r,[](){return false;},[&](int i){hit=i;});
 if(z==NO&&L<=R)throw runtime_error("false NO");if(z==YES&&!(hit>=L&&hit<=R&&l(hit)==YES&&r(hit)==YES))throw runtime_error("false YES");
 if(mx==0&&my==0&&z!=(L<=R?YES:NO))throw runtime_error("incomplete exact oracle");++checks;}
 cout<<"PASS "<<checks<<" exhaustive threshold/mask cases\n";
 // All known, one boundary pair. Compare calls to linear scan.
 int calls=0;int hit=-1;auto z=interval29(0,4095,[&](int i){++calls;return i>=2048?YES:NO;},[&](int i){++calls;return i<=2048?YES:NO;},[](){return false;},[&](int i){hit=i;});if(z!=YES||hit!=2048)throw runtime_error("boundary");cout<<"4096 allocations, one feasible: "<<calls<<" oracle calls vs 2050 linear\n";
}
