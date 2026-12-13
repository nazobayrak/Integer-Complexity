// Independent exact atom-incidence checker: no GCD tree or factorization.
#include <bits/stdc++.h>
using namespace std;using U=__uint128_t;
U parse(const string&s){U n=0;for(char c:s){if(c<'0'||c>'9'||n>(~U(0)-(c-'0'))/10)throw runtime_error("bad integer");n=10*n+c-'0';}return n;}
int main(int argc,char**argv){if(argc!=3)return 1;ifstream in(argv[1]),q(argv[2]);if(!in||!q)return 1;vector<pair<U,int>> atoms;string s;int c;while(in>>s>>c)atoms.emplace_back(parse(s),c);if(!in.eof())return 1;while(q>>s){U n=parse(s);cout<<s;for(auto [f,c]:atoms){if(f>n/2)break;if(n%f==0){ // Print atom index and cost using exact original value.
 string a;do{a+=char('0'+f%10);f/=10;}while(f);reverse(a.begin(),a.end());cout<<' '<<a<<' '<<c;
 }}cout<<'\n';}return !q.eof()||!cout;}
