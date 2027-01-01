#include <bits/stdc++.h>
#include <gmpxx.h>
using cpp_int=mpz_class;
using namespace std;using U=__uint128_t;U P[77];
struct Q{long long n,d;};Q mul(Q a,Q b){long long n=a.n*b.n,d=a.d*b.d,g=std::gcd(n,d);return{n/g,d/g};}Q add(Q a,Q b){long long n=a.n*b.d+a.d*b.n,d=a.d*b.d,g=std::gcd(n,d);return{n/g,d/g};}Q sub(Q a,Q b){return add(a,{-b.n,b.d});}bool lt(Q a,Q b){return (__int128)a.n*b.d<(__int128)b.n*a.d;}
Q E[]={{25,27},{25,27},{2,3},{323,729}};int MODE;
U floorScale(U a,Q b){return a/b.d*b.n+(a%b.d)*b.n/b.d;}
U ceilScale(U a,Q b){return floorScale(a,b)+((a%b.d)*b.n%b.d!=0);}
U ceildiv(U a,U b){return (a+b-1)/b;}U gcd128(U a,U b){while(b){U t=a%b;a=b;b=t;}return a;}int digit(U a){int m=0;while(a){m+=a%3;a/=3;}return m;}string str(U x){if(!x)return "0";string s;while(x){s.push_back('0'+x%10);x/=10;}reverse(s.begin(),s.end());return s;}
struct Odd{U u;int h;};struct Pair{U v,lo,hi;int k,l,mprod;};struct High{Odd x;vector<Pair> p;};vector<Odd> O,H;vector<High> jobs;uint64_t counts[9]={};vector<string> retained;
cpp_int big(U a){return cpp_int(str(a));}
cpp_int mod(cpp_int a,const cpp_int& b){a%=b;if(a<0)a+=b;return a;}
cpp_int inv(cpp_int a,cpp_int b){cpp_int x=b,y=a%b,s=0,t=1;while(y!=0){cpp_int q=x/y,v=x-q*y,z=s-q*t;x=y;y=v;s=t;t=z;}if(x!=1)throw runtime_error("inverse");return mod(s,b);}
bool row(U a,array<U,3> u,array<int,3> h,cpp_int R,bool first,array<cpp_int,3>& y){if(R<0)return false;cpp_int left=R;int small=-1;for(int i=0;i<3;i++){U v=a/u[i],m=P[h[i]-1];if(u[i]<=m){if(small!=-1)throw runtime_error("two small");small=i;continue;}y[i]=mod(R*inv(big(v),big(u[i])),big(u[i]));if(y[i]<(first?1:0)||y[i]>big(m)-(first?1:0))return false;left-=big(v)*y[i];}if(small<0)return left==0;U v=a/u[small],m=P[h[small]-1];if(left%big(v)!=0)return false;y[small]=left/big(v);return y[small]>=(first?1:0)&&y[small]<=big(m)-(first?1:0);}
void process(int d,int m,U b){counts[0]++;U a=P[d]-b;for(auto &j:jobs){U u=j.x.u;if(a%u)continue;counts[1]++;U a1=a/u;for(auto &p:j.p){if(a<p.lo)break;if(a>p.hi)continue;counts[2]++;U v=p.v;if(a1%v)continue;counts[3]++;U w=a1/v;if(w>floorScale(P[p.l],{1,1})||w*P[p.k]>v*P[p.l])continue;if(w<=3||w%2==0||gcd128(w,u)!=1||gcd128(w,v)!=1)continue;counts[4]++;int mass=digit(w);if(mass<3||mass>9||mass%2==0||p.mprod*mass<2*d+1-m)continue;auto cap=E[(mass-3)/2];if(w>floorScale(P[p.l],cap))continue;counts[5]++;
string r=to_string(d)+","+str(b)+","+str(u)+","+str(v)+","+str(w)+","+to_string(j.x.h)+","+to_string(p.k)+","+to_string(p.l);retained.push_back(r);array<U,3> us={u,v,w};array<int,3> hs={j.x.h,p.k,p.l};array<cpp_int,3> y,second;if(!row(a,us,hs,big(P[d-1]),true,y))continue;counts[6]++;
bool ok=true;for(int i=0;i<3;i++)if(3*big(a/us[i])*y[i]<big(P[hs[i]]-us[i])*big(P[d-hs[i]]))ok=false;if(!ok)continue;counts[7]++;
cpp_int cross=0;for(int i=0;i<3;i++)for(int k=i+1;k<3;k++)cross+=big(a/(us[i]*us[k]))*y[i]*y[k];if(row(a,us,hs,big(P[d-1])-3*cross,false,second))counts[8]++;
}}}
void gen(int d,int m,int j,int left,U b,U lo,U hi){if(j==0){if((left==1||left==2)&&b+left>=lo&&b+left<=hi)process(d,m,b+left);return;}if(left<1||left>2*(j+1)||b+(U)left*P[j]<lo||b+1>hi)return;for(int k=0;k<=min(2,left-1);k++){U v=b+(U)k*P[j];if(v<=hi)gen(d,m,j-1,left-k,v,lo,hi);}}
void checkLow(){
 vector<string> expected,got;
 for(auto a:O){if(a.h>9)continue;for(auto b:H){U u=a.u,v=b.u;int h=a.h,k=b.h;if(k>9||h==k||gcd128(u,v)!=1)continue;
 for(int l=2;l+h+k<=13;l++){int d=l+h+k;if(d<9||l==h||l==k||h+k==l||h+l==k||k+l==h)continue;
 for(U w=5;w<P[l];w+=2){int M=digit(w);if(w%3==0||M<3||M>9||M%2==0||w*P[k]>v*P[l]||gcd128(w,u*v)!=1||w>floorScale(P[l],E[(M-3)/2]))continue;
 U a=u*v*w,b=P[d]-a;int m=digit(b);if(m>6||m%2!=0)continue;
 if(u*P[k+l]+v*P[h+l]+w*P[h+k]<=2*P[d])continue;
 if(u*P[k+l]+v*w*P[h]<P[d]||v*P[h+l]+u*w*P[k]<P[d]||w*P[h+k]+u*v*P[l]<P[d])continue;
 expected.push_back(to_string(d)+","+str(b)+","+str(u)+","+str(v)+","+str(w)+","+to_string(h)+","+to_string(k)+","+to_string(l));
 }}}}
 for(auto &s:retained)if(stoi(s.substr(0,s.find(',')))<=13)got.push_back(s);
 sort(expected.begin(),expected.end());sort(got.begin(),got.end());if(expected!=got||got.size()!=(MODE?4:40))throw runtime_error("dense low depth mismatch");cerr<<got.size()<<" dense low-depth records match\n";
}
int main(int argc,char**argv){P[0]=1;for(int i=1;i<77;i++)P[i]=P[i-1]*3;MODE=argc>1?atoi(argv[1]):0;int start=argc>2?atoi(argv[2]):9,stop=argc>3?atoi(argv[3]):(MODE?76:61),M=stop-4;
 for(int h=2;h<=M;h++){set<U>s;for(int j=1;j<=min(h,2);j++)for(int i=j;i<=h;i++){U u=P[h-j]+P[h-i]+1;if(u%3&&u*27>4*P[h]&&u*9<=7*P[h])s.insert(u);}for(U u:s)if(!MODE||u*3>2*P[h])O.push_back({u,h});
 set<U> v;auto add=[&](U a,int m){if(a%3&&a*18>11*P[h]&&digit(a)==m&&a<=floorScale(P[h],m==7?Q{2,3}:Q{25,27}))v.insert(a);};
 if(!MODE){
 add(2*P[h-1]+1,3);
 for(int j=2;j<=h;j++)for(int i=j;i<=h;i++)add(2*P[h-1]+P[h-j]+P[h-i]+1,5);
 if(h==3)add(17,5);
 }else{
 for(int w=1;w<h;w++){int t=h-w;for(int u=1;u<=t;u++)add(P[h-1]+(P[t-1]+P[t-u]+1)*(P[w-1]+1),7);}
 }
 for(U a:v)H.push_back({a,h});
 }
 
 for(int h=2;h<=min(6,M);h++){
  set<U> brute,actual;auto add=[&](U a,int raw){if(a%P[raw-h])return;a/=P[raw-h];if(a>3&&a%3&&a%2&&a*18>11*P[h]&&digit(a)==7&&a*3<=2*P[h])brute.insert(a);};
  if(!MODE){for(U a=5;a<P[h];a+=2){int m=digit(a);if(a%3&&(m==3||m==5)&&a*18>11*P[h]&&a*27<=25*P[h])brute.insert(a);}}
  else for(int raw=h;raw<=h+1;raw++)for(int j=1;j<=raw;j++)for(int r=0;r<=raw-2;r++){
   for(int v=1;v+r+1<=raw;v++)for(int u=1;u<=v;u++)for(int w=1;r+v+w<=raw;w++)add(P[raw-j]+P[raw-r-v-w]*(P[v-1]+P[v-u]+1)*(P[w-1]+1),raw);
   for(int u=1;r+3*u<=raw;u++)for(int v=u;r+u+2*v<=raw;v++)for(int w=v;r+u+v+w<=raw;w++)add(P[raw-j]+P[raw-r-u-v-w]*(P[u-1]+1)*(P[v-1]+1)*(P[w-1]+1),raw);
  }
  for(auto a:H)if(a.h==h)actual.insert(a.u);if(brute!=actual)throw runtime_error("independent high origin mismatch");
 }

 cerr<<"menu "<<O.size()<<" "<<H.size()<<"\n";
 for(int d=start;d<=stop;d++){jobs.clear();
 // reverse precompute bound on O2 from which mass pair can still fit
 Q lower{1,1};for(int selected=MODE?7:3;selected<=(MODE?7:5);selected+=2)for(int mass=3;mass<=9;mass+=2){
  if(selected==7&&mass==9||selected==3&&mass==9)continue;int mp=selected==5&&mass==9?13:3*selected;if(mp*mass<2*d-5)continue;Q cap=E[(mass-3)/2],sel=E[(selected-3)/2];if(lt(sel,cap))cap=sel;
  Q l=sub({2,1},add(cap,sel));if(lt(l,lower))lower=l;
 }
 for(auto x:O){if(x.h>d-4||x.u<=floorScale(P[x.h],lower))continue;High job{x,{}};for(auto y:H){int l=d-x.h-y.h;if(l<2||x.h==y.h||x.h==l||y.h==l||x.h+y.h==l||x.h+l==y.h||y.h+l==x.h)continue;U p=P[x.h+y.h],u=x.u,v=y.u,T=P[l];U wmin=(2*p-u*P[y.h]-v*P[x.h])*T/p+1;
 wmin=max(wmin,ceildiv((p-u*v)*T,p));wmin=max(wmin,ceildiv((P[x.h]-u)*P[y.h]*T,P[x.h]*v));wmin=max(wmin,ceildiv((P[y.h]-v)*P[x.h]*T,P[y.h]*u));
 U wc=T/P[y.h]*v+(T%P[y.h])*v/P[y.h]; // floor(T*v/P[k]), remainder product <=3^d
 if(wmin>wc||wmin>floorScale(T,E[0]))continue;int mp=digit(u*v);U wmax=0;for(int mass=3;mass<=9;mass+=2){if(mp*mass<2*d-5)continue;wmax=max(wmax,min(wc,floorScale(T,E[(mass-3)/2])));}if(wmin>wmax||gcd128(u,v)!=1)continue;job.p.push_back({v,u*v*wmin,u*v*wmax,y.h,l,mp});}if(!job.p.empty()){sort(job.p.begin(),job.p.end(),[](auto a,auto b){return a.lo<b.lo;});jobs.push_back(std::move(job));}}
 for(int m=2;m<=6;m+=2){Q low{1,1},hi{0,1};for(int selected=MODE?7:3;selected<=(MODE?7:5);selected+=2)for(int mass=3;mass<=9;mass+=2){if(selected==7&&mass==9||selected==3&&mass==9)continue;int mp=selected==5&&mass==9?13:3*selected;if(mp*mass<2*d+1-m)continue;Q C[3]={{7,9},E[(selected-3)/2],E[(mass-3)/2]};if(lt(C[1],C[2]))C[2]=C[1];if(!lt({2,1},add(add(C[0],C[1]),C[2])))continue;Q h=mul(mul(C[0],C[1]),C[2]);if(lt(hi,h))hi=h;for(int j=0;j<3;j++){Q a=C[(j+1)%3],b=C[(j+2)%3],z=mul(mul(a,b),sub({2,1},add(a,b)));if(lt(z,low))low=z;}}if(hi.n==0||lt(hi,low))continue;U lo=P[d]-floorScale(P[d],hi),up=P[d]-ceilScale(P[d],low);gen(d,m,d-1,m,0,lo,up);}
 cerr<<d<<" "<<counts[0]<<" "<<counts[1]<<" "<<counts[2]<<" "<<counts[3]<<" "<<counts[4]<<" "<<counts[5]<<"\n";}
 if(start==9&&stop>=13)checkLow();cout<<"MENU "<<O.size()<<" "<<H.size()<<"\n";cout<<"COUNTS ";for(int i=0;i<9;i++)cout<<counts[i]<<" ";cout<<"\n";for(auto &r:retained)cout<<r<<"\n";if(start==9&&stop==(MODE?76:61)){uint64_t A[]={1368160,725424,146912761,2950,2348,67,8,3,0},B[]={1344949,8235,14423,37,31,4,0,0,0};for(int i=0;i<9;i++)if(counts[i]!=(MODE?B[i]:A[i]))throw runtime_error("full census mismatch");}
}
