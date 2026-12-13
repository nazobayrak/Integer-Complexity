#include <boost/multiprecision/cpp_int.hpp>
#include <vector>
#include <iostream>
#include <algorithm>
#include <stdexcept>
using namespace std; using I=boost::multiprecision::uint256_t; using V=vector<I>;
int K;
void put(V& v,const I& x){if(v.size()==K && x<=v.back())return;auto p=lower_bound(v.begin(),v.end(),x,greater<I>());if(p!=v.end()&&*p==x)return;v.insert(p,x);if(v.size()>K)v.pop_back();}
void combine(V& out,const V& a,const V& b,bool prod){if(a.empty()||b.empty())return;for(const auto& x:a){if(prod&&x==1)break;I z=prod?I(x*b[0]):I(x+b[0]);if(out.size()==K&&z<=out.back())break;for(const auto& y:b){if(prod&&y==1)break;I w=prod?I(x*y):I(x+y);if(out.size()==K&&w<=out.back())break;put(out,w);}}}
int main(int argc,char**argv){if(argc!=4)return 2;int m=stoi(argv[1]),L=stoi(argv[2]);K=stoi(argv[3]);if(m<1||m>128||L<1||L>300||K<1||K>128)throw runtime_error("range");using Row=vector<V>;vector<Row> D(L+1,Row(m)),A=D,P=D;D[1][1%m]={1};for(int l=2;l<=L;l++){A[l]=A[l-1];P[l]=P[l-1];D[l]=D[l-1];for(int i=1;i<=l/2;i++){int j=l-i;for(int r=0;r<m;r++)for(int s=0;s<m;s++){if(i==j&&r>s)continue;combine(A[l][(r+s)%m],D[i][r],D[j][s],false);combine(P[l][r*s%m],D[i][r],D[j][s],true);}}for(int r=0;r<m;r++){for(auto x:A[l][r])put(D[l][r],x);for(auto x:P[l][r])put(D[l][r],x);}}for(int l=1;l<=L;l++)for(int r=0;r<m;r++)for(int t=0;t<3;t++){auto&v=(t==0?D:t==1?A:P)[l][r];cout<<l<<' '<<r<<' '<<t;for(auto x:v)cout<<' '<<x;cout<<'\n';}}
