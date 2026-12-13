#include <gmpxx.h>
#include <fstream>
#include <iostream>
#include <vector>
using namespace std;
int main(int argc,char**argv){if(argc!=3)return 1;ifstream in(argv[1]),q(argv[2]);if(!in||!q)return 1;vector<pair<mpz_class,int>> atoms;mpz_class f,n;int c;while(in>>f>>c){if(f<2||c<1||(!atoms.empty()&&atoms.back().first>f))return 2;atoms.emplace_back(f,c);}if(!in.eof())return 2;while(q>>n){if(n<2)return 2;cout<<n;mpz_class h=n/2;for(auto&[v,c]:atoms){if(v>h)break;if(mpz_divisible_p(n.get_mpz_t(),v.get_mpz_t()))cout<<' '<<v<<' '<<c;}cout<<'\n';}return !q.eof()||!cout;}
