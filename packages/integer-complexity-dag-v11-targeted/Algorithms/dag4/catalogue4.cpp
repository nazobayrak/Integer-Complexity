// Exact GMP port of mixed.catalogue(limit,3,1); preserves constructive padding.
#include <gmpxx.h>
#include <iostream>
#include <vector>
#include <map>
#include <set>
#include <algorithm>
using namespace std; using Z=mpz_class;
int main(int argc,char**argv){if(argc!=2)return 1;int L=stoi(argv[1]);if(L<3)return 2;
vector<Z> p(L+1,1),cut(L+1);for(int i=1;i<=L;i++)p[i]=3*p[i-1];for(int i=0;i<=L;i++){if(!mpz_root(cut[i].get_mpz_t(),p[max(0,i-3)].get_mpz_t(),3))++cut[i];}
vector<vector<Z>> reps(L+1),atoms(L+1);map<Z,int> costs{{1,0}};vector<pair<Z,int>> simple{{3,3}};
for(int m=2;m<=L;m++){
 set<Z,greater<Z>> adds,products;
 if(m<=4)adds.insert(m);
 for(int a=1;a<=min(m/2,4);a++){int j=m-a;if(j%3==0&&p[j/3]+a>=cut[m])adds.insert(p[j/3]+a);
 for(int b=j;b>=2;b-=3){const Z& scale=p[(j-b)/3];for(const Z& v:reps[b]){Z n=v*scale+a;if(n<cut[m])break;adds.insert(move(n));}}}
 for(int i=2;i<m-1;i++){const auto& ys=reps[m-i];if(ys.empty())continue;for(const Z& x:atoms[i]){if(x*ys[0]<cut[m])break;for(const Z& y:ys){Z n=x*y;if(n<cut[m])break;products.insert(move(n));}}}
 adds.insert(products.begin(),products.end());for(const Z& n:adds){Z z=n;int c=m;auto it=costs.find(z);while(it==costs.end()&&mpz_divisible_ui_p(z.get_mpz_t(),3)){z/=3;c-=3;it=costs.find(z);}if(it!=costs.end()&&it->second<=c)continue;costs[n]=m;reps[m].push_back(n);if(!products.count(n)){atoms[m].push_back(n);simple.emplace_back(n,m);}}
}
sort(simple.begin(),simple.end());for(auto& [n,c]:costs)cout<<"R "<<n<<' '<<c<<'\n';for(auto& [n,c]:simple)cout<<"A "<<n<<' '<<c<<'\n';return !cout;}
