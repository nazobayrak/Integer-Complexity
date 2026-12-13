#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>
#include <iomanip>
#include <limits>
int main(int argc, char**argv){
 int N=argc>1?std::stoi(argv[1]):20000;
 std::vector<int> C(N+1); C[1]=1;
 for(int n=2;n<=N;++n){
  int b=1+C[n-1];
  for(int a=2;a<=n/2;++a) b=std::min(b,C[a]+C[n-a]);
  for(int a=2;a<=n/a;++a) if(n%a==0) b=std::min(b,C[a]+C[n/a]);
  C[n]=b;
 }
 int first=0,count=0,count_high=0, first_high=0, bestn=0, besthigh=0;double best=1e9,besth=1e9;
 const double kap=3/std::log2(3.0), d5=5-kap*std::log2(5.0);
 for(int n=2;n<=N;n+=2)if(C[n]<=C[n/2]){
  ++count;if(!first)first=n;
  double d=C[n]-kap*std::log2(n); int v=__builtin_ctz((unsigned)n);
  if(d<best){best=d;bestn=n;}
  if(v>=3){++count_high;if(!first_high)first_high=n;if(d<besth){besth=d;besthigh=n;}}
 }
 double c=1-kap*std::log2(double(first)/(first-1));double theta=c+6-kap*std::log2(7.0);
 for(int x:{1486,2188,10936})if(x<=N)std::cout<<"witness="<<x<<" C="<<C[x]<<" half_C="<<C[x/2]<<"\n";
 int low=0;std::cout<<std::setprecision(15)<<"N="<<N<<" first="<<first<<" count="<<count<<" first_v2_ge3="<<first_high<<" count_v2_ge3="<<count_high<<" min_defect="<<best<<" at "<<bestn<<" min_high_defect="<<besth<<" at "<<besthigh<<" c="<<c<<" theta="<<theta<<'\n';
 for(int n=2;n<=N;n+=2)if(C[n]<=C[n/2] && C[n]-kap*std::log2(n)<theta){
  ++low; int u=n,b=0;while(u%3==0){u/=3;++b;}
  auto exp3=[](int z){if(z<1)return -1;int m=0;while(z>1 && z%3==0){z/=3;++m;}return z==1?m:-1;};
  int m=exp3(u-1), type=1;
  if(m<1 && u%5==0){m=exp3(u/5-1);type=2;}
  if(m<1 && (u-1)%5==0){m=exp3((u-1)/5);type=3;}
  if(m<1) {std::cerr<<"CLASSIFICATION FAILURE "<<n<<'\n';return 1;}
  std::cout<<"low="<<n<<" C="<<C[n]<<" half_C="<<C[n/2]<<" type="<<type<<" b="<<b<<" m="<<m<<" defect="<<C[n]-kap*std::log2(n)<<'\n';
 }
 std::cout<<"low_count="<<low<<'\n';
}
