#include <iostream>
#include <vector>
#include <array>
#include <algorithm>
using namespace std;
int main(){
 const int N=19682; vector<int> c(N+1); c[1]=1;
 for(int n=2;n<=N;++n){ int v=c[n-1]+1; for(int a=2;a<=n/2;++a)v=min(v,c[a]+c[n-a]); for(int a=2;a*a<=n;++a)if(n%a==0)v=min(v,c[a]+c[n/a]);c[n]=v; }
 long long count[10][10]={}, save[10][10]={}; int rect=0,miss=0,nonrect=0,printed=0,threebad=0;
 for(int n=2;n<=N;++n){int x=n,p=0; vector<int> t; bool all=true;while(x){int a=x%3;if(a==2){all=false;break;}if(a)t.push_back(p);x/=3;++p;}if(!all||t.size()<2)continue; int d=t.size(),h=t.back();int s=3*h+d-1-c[n]; if(s<0){cerr<<"Horner failure\n";return 1;}++count[d][h]; if(s)++save[d][h]; if(d==3&&s)++threebad; if(d==4){bool r=t[0]+t[3]==t[1]+t[2];if(r){++rect;if(!s)++miss;}else if(s){++nonrect;if(printed++<12)cout<<"nonrectangle "<<n<<" positions "<<t[0]<<","<<t[1]<<","<<t[2]<<","<<t[3]<<" saving "<<s<<"\n";}} }
 cout<<"three-digit savings: "<<threebad<<"; four-digit rectangles: "<<rect<<"; missed: "<<miss<<"; nonrectangle savings: "<<nonrect<<"\n";
 for(int d=2;d<=7;++d){long long a=0,b=0;for(int h=0;h<=8;++h){a+=count[d][h];b+=save[d][h];}cout<<"digits "<<d<<" total "<<a<<" saving "<<b<<"\n";}
 return miss||threebad;
}

