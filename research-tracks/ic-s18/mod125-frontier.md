# IC S18 — modulus 125 frontier test

Input: 059bdd064015b369b764980947e22ed210f788cc, dyadic-certificates/IC-141-R5/README.md and replay.js and r5-certificate.json. No divisor discovery. Horizon 255.

Define A[k,r] as the maximum positive value of residue r modulo 125 attainable with at most k ones, or zero for empty. Initialize A[1,1]=1. Copy previous row; for each i+j=k and nonempty residues a,b update the sum and product residue with the maximum of its current value and the sum/product of the two child maxima. Exact by induction: each update is witnessed by combining attainable maxima; any expression has a root split and monotonicity bounds it by the corresponding update, preserving residue. Symmetry permits i<=j. L(n) is the first row with A[k,n%125]>=n, or 256 if absent. This is a lower bound, not a witness.

Executed:
```cpp
#include <boost/multiprecision/cpp_int.hpp>
#include <iostream>
using namespace std; using boost::multiprecision::cpp_int; const int M=125,T=255; cpp_int a[T+1][M];
int main(){a[1][1]=1;for(int k=2;k<=T;k++){for(int r=0;r<M;r++)a[k][r]=a[k-1][r];for(int i=1;i<=k/2;i++)for(int r=0;r<M;r++)if(a[i][r]!=0)for(int s=0;s<M;s++)if(a[k-i][s]!=0){cpp_int v=a[i][r]+a[k-i][s];auto &x=a[k][(r+s)%M];if(v>x)x=v;v=a[i][r]*a[k-i][s];auto &y=a[k][r*s%M];if(v>y)y=v;}}for(int k=1;k<=T;k++)for(int r=0;r<M;r++)cout<<k<<' '<<r<<' '<<a[k][r]<<'\n';}
```
Save as s18.cpp; commands: g++ -O3 s18.cpp -o s18 && ./s18 > m125.txt; sha256sum m125.txt.
Computed table SHA256 a1b9288518a994de94ee2166203281159a8553401cd01424caff598c5279276f.

All 23 root pairs tested: smaller factors 2,3,4,6,9,12,18,27,36,54,81,108,162,243,324,486,729,972,1458,2187,2916,4374,8748; respective L values 2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,25. Every complementary L is 252 minus the smaller L. Each complementary lower bound from the pinned R5 rows (row budget+1) is strictly greater than its new L; smaller L is exact by construction using 2 and 3 and the magnitude bound. Therefore zero marginal eliminations and zero improved child bounds on these 23 pairs, conditional on the inherited certificate, not independently replayed here.

Residual frontier: exact four pairs not printed in README; replay wrapper computes them dynamically. I did not execute the full predecessor replay. The following exact-list hook is supplied but NOT executed. It tests only the existing lists, not a new divisor DAG. In a local copy of pinned R5 replay.js, insert the following inside payload5 immediately before the line starting const rootLower5=, after generating m125.txt in the replay directory and obtaining all pinned predecessor inputs as directed in R5 README:
```js
const t125=Array.from({length:256},()=>Array(125).fill(0n));
for(const line of fs.readFileSync('m125.txt','utf8').trim().split(/\n/)){
 const [k,r,v]=line.split(' ');t125[Number(k)][Number(r)]=BigInt(v);
}
const l125=n=>{n=BigInt(n);for(let k=1;k<=255;k++)if(t125[k][Number(n%125n)]>=n)return k;return 256;};
for(const [tag,b,rr] of [['Y',256,final5],['D',226,local5[3][2]]]){
 for(const [op,rows] of [['+',rr.A],['*',rr.P]])for(const [x,y,lx,ly] of rows){
 const u=l125(x),v=l125(y),s=Math.max(lx,u)+Math.max(ly,v);
 console.log(JSON.stringify({tag,op,x,y,lx,ly,u,v,s,excluded:s>b}));
 }
}
```
Run node replay.js after inserting hook. Check 23 Y rows and 4 D rows. The hook assumes the table generated above and uses old certified bounds from the existing replay. No new primality or divisor coverage claim. Residual marginal result not established; neither R−5 nor exponent 141 closed. No Drive or shared-index edits.
