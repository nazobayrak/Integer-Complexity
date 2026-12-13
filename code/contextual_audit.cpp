#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main(){int n=10000;vector<int> c(n+1);c[1]=1;for(int i=2;i<=n;i++){c[i]=i;for(int j=1;j<=i/2;j++) c[i]=min(c[i],c[j]+c[i-j]);for(int j=2;j*j<=i;j++)if(i%j==0)c[i]=min(c[i],c[j]+c[i/j]);}for(int g=0;g>=-2;--g){int first=-1,mc=999;for(int i=2;i<=n;i+=2)if(c[i]-c[i/2]<=g){if(first<0)first=i;mc=min(mc,c[i]);}cout<<g<<" "<<first<<" "<<mc<<endl;}cout<<"gain1 cost<=12:";for(int i=2;i<=n;i+=2)if(c[i]<=12&&c[i]-c[i/2]==1)cout<<" "<<i;cout<<endl;for(int b:{2,3,5,13,107,729,1486}){int A=0,B=0,tot=0;for(int a=0;a<b;a++){tot+=c[a];A=max(A,c[a]+c[b-1-a]);if(a>0) B=max(B,c[a]+c[b-a]);}cout<<"radix "<<b<<" "<<A<<" "<<B<<" "<<tot<<endl;}for(int i:{41,46,547,1094,2188})cout<<i<<":"<<c[i]<<endl;}
