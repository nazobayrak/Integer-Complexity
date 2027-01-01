#include <bits/stdc++.h>
#include <gmpxx.h>
using cpp_int=mpz_class;
using namespace std;using U=__uint128_t;U P[60];
struct Q{long long n,d;};Q mul(Q a,Q b){long long n=a.n*b.n,d=a.d*b.d,g=std::gcd(n,d);return{n/g,d/g};}Q add(Q a,Q b){long long n=a.n*b.d+a.d*b.n,d=a.d*b.d,g=std::gcd(n,d);return{n/g,d/g};}Q sub(Q a,Q b){return add(a,{-b.n,b.d});}bool lt(Q a,Q b){return (__int128)a.n*b.d<(__int128)b.n*a.d;}
Q E[]={ {2,3},{8,9},{26,27},{80,81},{566,729}};U ceildiv(U a,U b){return (a+b-1)/b;}U gcd128(U a,U b){while(b){U t=a%b;a=b;b=t;}return a;}int digit(U a){int m=0;while(a){m+=a%3;a/=3;}return m;}string str(U x){if(!x)return "0";string s;while(x){s.push_back('0'+x%10);x/=10;}reverse(s.begin(),s.end());return s;}
struct Odd{U u;int h;};struct Pair{U v,lo,hi;int k,l;};struct High{Odd x;vector<Pair> p;};vector<Odd> O,H;vector<High> jobs;uint64_t counts[9]={};vector<string> retained;
cpp_int big(U a){return cpp_int(str(a));}
cpp_int mod(cpp_int a,const cpp_int& b){a%=b;if(a<0)a+=b;return a;}
cpp_int inv(cpp_int a,cpp_int b){cpp_int x=b,y=a%b,s=0,t=1;while(y!=0){cpp_int q=x/y,v=x-q*y,z=s-q*t;x=y;y=v;s=t;t=z;}if(x!=1)throw runtime_error("inverse");return mod(s,b);}
bool row(U a,array<U,3> u,array<int,3> h,cpp_int R,bool first,array<cpp_int,3>& y){if(R<0)return false;cpp_int left=R;int small=-1;for(int i=0;i<3;i++){U v=a/u[i],m=P[h[i]-1];if(u[i]<=m){if(small!=-1)throw runtime_error("two small");small=i;continue;}y[i]=mod(R*inv(big(v),big(u[i])),big(u[i]));if(y[i]<(first?1:0)||y[i]>big(m)-(first?1:0))return false;left-=big(v)*y[i];}if(small<0)return left==0;U v=a/u[small],m=P[h[small]-1];if(left%big(v)!=0)return false;y[small]=left/big(v);return y[small]>=(first?1:0)&&y[small]<=big(m)-(first?1:0);}
void process(int d,int m,U b){counts[0]++;U a=P[d]-b;for(auto &j:jobs){U u=j.x.u;if(a%u)continue;counts[1]++;U a1=a/u;for(auto &p:j.p){if(a<p.lo||a>p.hi)continue;counts[2]++;U v=p.v;if(a1%v)continue;counts[3]++;U w=a1/v;if(w<=3||w%2||gcd128(w,u)!=1||gcd128(w,v)!=1)continue;counts[4]++;int mass=digit(w);if(mass<2||mass>10||mass%2||9*mass<2*d+1-m)continue;auto cap=E[mass/2-1];if(w*cap.d>P[p.l]*cap.n)continue;counts[5]++;
string r=to_string(d)+","+str(b)+","+str(u)+","+str(v)+","+str(w)+","+to_string(j.x.h)+","+to_string(p.k)+","+to_string(p.l);retained.push_back(r);array<U,3> us={u,v,w};array<int,3> hs={j.x.h,p.k,p.l};array<cpp_int,3> y,second;if(!row(a,us,hs,big(P[d-1]),true,y))continue;counts[6]++;
bool ok=true;for(int i=0;i<3;i++)if(3*big(a/us[i])*y[i]<big(P[hs[i]]-us[i])*big(P[d-hs[i]]))ok=false;if(!ok)continue;counts[7]++;
cpp_int cross=0;for(int i=0;i<3;i++)for(int k=i+1;k<3;k++)cross+=big(a/(us[i]*us[k]))*y[i]*y[k];if(row(a,us,hs,big(P[d-1])-3*cross,false,second))counts[8]++;
}}}
void gen(int d,int m,int j,int left,U b,U lo,U hi){if(j==0){if((left==1||left==2)&&b+left>=lo&&b+left<=hi)process(d,m,b+left);return;}if(left<1||left>2*(j+1)||b+(U)left*P[j]<lo||b+1>hi)return;for(int k=0;k<=min(2,left-1);k++){U v=b+(U)k*P[j];if(v<=hi)gen(d,m,j-1,left-k,v,lo,hi);}}
void checkLow(){
 vector<Odd> Q;for(int h=2;h<=9;h++)for(U u=5;u<P[h];u+=2)if(u%3&&digit(u)==3&&9*u<=7*P[h]&&81*u>19*P[h])Q.push_back({u,h});
 vector<string> expected,got;
 for(auto a:Q)for(auto b:Q){U u=a.u,v=b.u;int h=a.h,k=b.h;if(u*P[k]<v*P[h]||h==k||gcd128(u,v)!=1)continue;
 for(int l=2;l+h+k<=13;l++){int d=l+h+k;if(d<9||l==h||l==k||h+k==l||h+l==k||k+l==h)continue;
 for(U w=4;w<P[l];w+=2){int M=digit(w);if(w%3==0||M>10||M%2||gcd128(w,u*v)!=1||w*E[M/2-1].d>P[l]*E[M/2-1].n)continue;
 U a=u*v*w,b=P[d]-a;int m=digit(b);if(m>7||m%2!=1)continue;
 if(u*P[k+l]+v*P[h+l]+w*P[h+k]<=2*P[d])continue;
 if(u*P[k+l]+v*w*P[h]<P[d]||v*P[h+l]+u*w*P[k]<P[d]||w*P[h+k]+u*v*P[l]<P[d])continue;
 expected.push_back(to_string(d)+","+str(b)+","+str(u)+","+str(v)+","+str(w)+","+to_string(h)+","+to_string(k)+","+to_string(l));
 }}}
 for(auto &s:retained)if(stoi(s.substr(0,s.find(',')))<=13)got.push_back(s);
 sort(expected.begin(),expected.end());sort(got.begin(),got.end());if(expected!=got||got.size()!=46)throw runtime_error("dense low depth mismatch");cerr<<"46 dense low-depth records match\\n";
}
int main(int argc,char**argv){P[0]=1;for(int i=1;i<60;i++)P[i]=P[i-1]*3;int start=argc>1?atoi(argv[1]):9,stop=argc>2?atoi(argv[2]):48;
 for(int h=2;h<=44;h++){set<U>s;for(int i=1;i<=h;i++){U u=P[h-1]+P[h-i]+1;if(u%3&&u*81>19*P[h]&&u*9<=7*P[h])s.insert(u);}if(h>=3){U u=2*P[h-2]+1;if(u*81>19*P[h])s.insert(u);}for(U u:s){O.push_back({u,h});if(u*81>41*P[h])H.push_back({u,h});}}
 for(int d=start;d<=stop;d++){jobs.clear();for(auto x:H){if(x.h>d-4)continue;High job{x,{}};for(auto y:O){int l=d-x.h-y.h;if(l<2||x.h==y.h||x.h==l||y.h==l||x.h+y.h==l||x.h+l==y.h||y.h+l==x.h)continue;if(x.u*P[y.h]<y.u*P[x.h]||gcd128(x.u,y.u)!=1)continue;U p=P[x.h+y.h],u=x.u,v=y.u,T=P[l];U wmin=(2*p-u*P[y.h]-v*P[x.h])*T/p+1;
 wmin=max(wmin,ceildiv((p-u*v)*T,p));wmin=max(wmin,ceildiv((P[x.h]-u)*P[y.h]*T,P[x.h]*v));wmin=max(wmin,ceildiv((P[y.h]-v)*P[x.h]*T,P[y.h]*u));
 U wmax=80*T/81;if(wmin>wmax)continue;job.p.push_back({v,u*v*wmin,u*v*wmax,y.h,l});}if(!job.p.empty())jobs.push_back(std::move(job));}
 for(int m=1;m<=7;m+=2){Q low{1,1},hi{0,1};for(int i=0;i<5;i++){if(9*(2*i+2)<2*d+1-m)continue;Q C[3]={{7,9},{7,9},E[i]};if(lt(add(add(C[0],C[1]),C[2]),{2,1}))continue;Q h=mul(mul(C[0],C[1]),C[2]);if(lt(hi,h))hi=h;for(int j=0;j<3;j++){Q a=C[(j+1)%3],b=C[(j+2)%3],z=mul(mul(a,b),sub({2,1},add(a,b)));if(lt(z,low))low=z;}}if(hi.n==0||lt(hi,low))continue;U lo=P[d]-P[d]*hi.n/hi.d,up=P[d]-(P[d]*low.n+low.d-1)/low.d;gen(d,m,d-1,m,0,lo,up);}
 cerr<<d<<" "<<counts[0]<<" "<<counts[1]<<" "<<counts[2]<<" "<<counts[3]<<" "<<counts[4]<<" "<<counts[5]<<"\n";}
 if(start==9&&stop>=13)checkLow();cout<<"MENU "<<O.size()<<" "<<H.size()<<"\n";cout<<"COUNTS ";for(int i=0;i<9;i++)cout<<counts[i]<<" ";cout<<"\n";for(auto &r:retained)cout<<r<<"\n";struct Assert{int a,b;array<uint64_t,9> c;};vector<Assert> expected={{9,48,{3190739,1349695,21785614,86362,67677,126,7,0,0}},{9,20,{64231,26822,77055,1088,861,120,7,0,0}},{21,30,{411739,174357,1065370,7565,5951,6,0,0,0}},{31,36,{689313,291640,2485702,12464,9755,0,0,0,0}},{37,40,{669121,283187,3408838,14756,11583,0,0,0,0}},{41,44,{558201,236060,5684818,19630,15332,0,0,0,0}},{45,46,{365371,155016,4015987,13950,11025,0,0,0,0}},{47,48,{432763,182613,5047844,16909,13170,0,0,0,0}}};for(auto& z:expected)if(start==z.a&&stop==z.b){for(int i=0;i<9;i++)if(counts[i]!=z.c[i])throw runtime_error("completed census mismatch");}
}
