#include <bits/stdc++.h>
using namespace std; using U=__uint128_t;
U parse(string s){U n=0;for(char c:s)n=n*10+c-'0';return n;}string str(U n){if(!n)return "0";string s;while(n){s+=char('0'+n%10);n/=10;}reverse(s.begin(),s.end());return s;}
int main(int argc,char**argv){U n=parse(argv[1]);int t=atoi(argv[2]);vector<U> cut(t+1);for(int i=0;i<=t;i++){string x;cin>>x;cut[i]=parse(x);}int ca[]={0,1,2,3,4,5,5,6,6,6};map<U,int> hits; unsigned W=1; for(unsigned p: {2,3,5,7,11,13,17,19,23,29,31}) if(n%p && W*p<=500000)W*=p; vector<bool> good(W); for(unsigned j=0;j<W;j++)good[j]=std::gcd(j,W)==1; unsigned long long screened=0;unsigned long long reps=0,scaled=0,probes=0;int c;uint64_t lo,hi; // binary little-endian 8+8+1 records on a separate file
ifstream in(argv[3],ios::binary);while(in.read((char*)&lo,8)&&in.read((char*)&hi,8)){c=in.get();U v=(U(hi)<<64)|lo;reps++;if(v==1&&c==0){v=3;c=3;}for(U b=v,r=v%W;b<=n/2&&c<=t-3;){scaled++;for(int a=1;a<=9&&U(a)<=b;a++){if(b>=56&&a>4)break;int u=c+ca[a];if(u>t-2)continue;U f=b+a;if(f>n/2||f<cut[u])continue;if(!good[(unsigned(r)+a)%W]){screened++;continue;}probes++;if(n%f==0){auto it=hits.find(f);if(it==hits.end()||it->second>u)hits[f]=u;}}if(b>n/6)break;b*=3;r=(r*3)%W;c+=3;}}
// Literal 1+1 (all other small addends can use v=1 literal or catalogue)
if(n%2==0&&n>2)hits[2]=2;
for(auto [f,u]:hits)cout<<str(f)<<" "<<u<<"\n";cerr<<"representatives "<<reps<<" scaled values "<<scaled<<" divisibility probes "<<probes<<" wheel "<<W<<" screened "<<screened<<" hits "<<hits.size()<<"\n";
}
