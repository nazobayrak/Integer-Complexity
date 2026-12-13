// Independent ordinary integer complexity DP, exact through 250000.
// g++ -O3 -march=native prime_hypergraph_scan.cpp -o scan && ./scan
#include <bits/stdc++.h>
using namespace std;
int main(){
 const int N=250000; vector<int>C(N+1,1000000); C[1]=1;
 for(int n=2;n<=N;n++){
  int b=1+C[n-1];
  for(int a=2;a<=n/2;a++) b=min(b,C[a]+C[n-a]);
  for(int a=2;a*a<=n;a++) if(n%a==0) b=min(b,C[a]+C[n/a]);
  C[n]=b;
 }
 vector<long long>E(80);E[1]=1;
 for(int k=2;k<=40;k++)for(int a=1;a<k;a++) E[k]=max({E[k],E[a]+E[k-a],E[a]*E[k-a]});
 int p[]={5,11,29,47}; int tests=0;
 for(int s=1;s<16;s++){
  int n=1;for(int i=0;i<4;i++)if(s>>i&1)n*=p[i];
  int c=C[n];assert(E[c-1]<=N);
  for(int j=n;j<=E[c-1];j+=n){assert(C[j]>=c);tests++;}
  cout<<s<<" "<<n<<" "<<c<<" "<<E[c-1]/n<<"\n";
 }
 cout<<"DP through "<<N<<"; "<<tests<<" exclusions; PASS\n";
}

