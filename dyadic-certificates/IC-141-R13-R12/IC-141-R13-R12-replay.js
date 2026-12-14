"use strict";
const assert=require("node:assert/strict");
const R=5530938789318110898198342825557629341761n;
const Q=(2n**141n-1n)/7n;
assert(7n*Q===2n**141n-1n && Q===72n*R+1n);
const U=(R-13n)/4n,V=(R-13n)/2n,B=(R-14n)/3n;
assert(U*4n===R-13n && V===2n*U && B*3n===R-14n);
const data=`
3: 2/1/2
5: 2/2/2
7: 2/1/3, 3/1/2
11: 2/1/2, 5/1/2
13: 2/2/2, 3/1/2
17: 2/4/3
19: 2/1/2, 3/2/2
23: 2/1/5, 11/1/2
29: 2/2/2, 7/1/2
31: 2/1/3, 3/1/3, 5/1/2
37: 2/2/2, 3/2/2
41: 2/3/3, 5/1/2
43: 2/1/2, 3/1/3, 7/1/2
53: 2/2/2, 13/1/2
59: 2/1/2, 29/1/2
61: 2/2/2, 3/1/2, 5/1/2
67: 2/1/2, 3/1/2, 11/1/2
83: 2/1/2, 41/1/2
101: 2/2/2, 5/2/2
103: 2/1/3, 3/1/2, 17/1/2
107: 2/1/2, 53/1/2
109: 2/2/2, 3/3/3
113: 2/4/3, 7/1/2
127: 2/1/3, 3/2/3, 7/1/2
149: 2/2/2, 37/1/2
163: 2/1/2, 3/4/2
167: 2/1/5, 83/1/2
181: 2/2/2, 3/2/2, 5/1/2
211: 2/1/2, 3/1/2, 5/1/2, 7/1/2
227: 2/1/2, 113/1/2
233: 2/3/3, 29/1/2
311: 2/1/11, 5/1/2, 31/1/2
409: 2/3/7, 3/1/2, 17/1/2
461: 2/2/2, 5/1/2, 23/1/2
467: 2/1/2, 233/1/2
509: 2/2/2, 127/1/2
809: 2/3/3, 101/1/2
947: 2/1/2, 11/1/2, 43/1/2
1321: 2/3/7, 3/1/2, 5/1/2, 11/1/3
2003: 2/1/2, 7/1/3, 11/1/2, 13/1/2
2473: 2/3/5, 3/1/2, 103/1/2
4091: 2/1/2, 5/1/2, 409/1/2
5237: 2/2/2, 7/1/3, 11/1/2, 17/1/2
5743: 2/1/3, 3/2/2, 11/1/2, 29/1/2
6271: 2/1/3, 3/1/11, 5/1/2, 11/1/2, 19/1/2
8627: 2/1/2, 19/1/2, 227/1/2
15649: 2/5/11, 3/1/2, 163/1/2
16987: 2/1/2, 3/1/3, 19/1/2, 149/1/2
98327: 2/1/5, 211/1/2, 233/1/2
105503: 2/1/5, 17/1/2, 29/1/2, 107/1/2
106367: 2/1/5, 13/1/2, 4091/1/2
401993: 2/3/3, 109/1/2, 461/1/2
854921: 2/3/3, 5/1/2, 11/1/2, 29/1/2, 67/1/2
900241: 2/4/7, 3/1/2, 5/1/2, 11/2/2, 31/1/2
1895191: 2/1/3, 3/1/2, 5/1/2, 11/1/3, 5743/1/2
2556503: 2/1/5, 13/1/2, 98327/1/2
2700517: 2/2/2, 3/1/2, 7/1/2, 13/1/2, 2473/1/2
9729479: 2/1/7, 11/1/2, 467/1/2, 947/1/2
10802069: 2/2/2, 2700517/1/2
12452441: 2/3/3, 5/1/2, 7/1/2, 11/1/2, 13/1/2, 311/1/2
13896313: 2/3/5, 3/1/2, 37/1/2, 15649/1/2
36939662526197: 2/2/2, 854921/1/2, 10802069/1/2
157163583541007: 2/1/5, 7/1/2, 509/1/2, 8627/1/2, 2556503/1/2
23240660165879029: 2/2/2, 3/1/2, 1321/1/2, 105503/1/2, 13896313/1/2
3570888599728927033: 2/3/5, 3/1/3, 16987/1/2, 900241/1/2, 9729479/1/2
528545879765189314194469: 2/2/2, 3/1/3, 1895191/1/2, 23240660165879029/1/2
70828420779119308051149422659: 2/1/2, 3/1/2, 53/1/2, 167/1/2, 809/1/2, 2003/1/2, 5237/1/2, 157163583541007/1/2
4297543736843909011809124184582462581: 2/2/2, 3/2/2, 5/1/3, 181/1/2, 36939662526197/1/2, 3570888599728927033/1/2
`;
function modpow(b,e,m){let r=1n;while(e>0n){if(e%2n)r=r*b%m;e/=2n;b=b*b%m;}return r;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
const primes=new Set([2n]);
for(const line of data.trim().split("\n")){
 const [n0,right]=line.split(": "),n=BigInt(n0),seen=new Set();let F=1n;
 for(const w of right.split(", ")){
   const [q,e,b]=w.split("/").map(BigInt);
   assert(q<n && primes.has(q) && !seen.has(q) && e>0n && (n-1n)%q===0n);
   seen.add(q); F*=q**e;
   assert(modpow(b,n-1n,n)===1n && gcd(modpow(b,(n-1n)/q,n)-1n,n)===1n);
 }
 assert(F===n-1n); primes.add(n);
}
const atoms=[17n,59n,61n,106367n,401993n,528545879765189314194469n];
const tail=[11n,13n,4297543736843909011809124184582462581n];
const table=[
 [B,249,[3n,...tail]],[R-14n,252,[3n,3n,...tail]],
 [U,249,atoms],[V,251,[2n,...atoms]],
 [R-13n,253,[2n,2n,...atoms]],[R-12n,254,[6271n,12452441n,70828420779119308051149422659n]]
];
const L=3000,T=254,C=[0,1], E=Array(T+1).fill(0n);
for(let n=2;n<=L;n++){
 let z=n;
 for(let j=1;j*2<=n;j++)z=Math.min(z,C[j]+C[n-j]);
 for(let j=2;j*j<=n;j++)if(n%j===0)z=Math.min(z,C[j]+C[n/j]);
 C[n]=z;
}
E[1]=1n;
for(let t=2;t<=T;t++)for(let i=1;2*i<=t;i++){
 const x=E[i],y=E[t-i];
 if(x+y>E[t])E[t]=x+y;
 if(x*y>E[t])E[t]=x*y;
}
function pairs(n,fs){
 assert(fs.every(p=>primes.has(p))&&fs.reduce((a,b)=>a*b,1n)===n);
 let d=new Set([1n]);
 for(const p of fs)d=new Set([...d,...[...d].map(x=>x*p)]);
 return [...d].filter(x=>x>1n&&x*x<=n).map(x=>[x,n/x]);
}
function splits(n,t){
 let cap=0n;
 for(let i=1;i<t;i++)if(2n*E[t-i]>=n && E[i]>cap)cap=E[i];
 assert(cap<=BigInt(L));const out=[];
 for(let a=1;a<=Number(cap)&&2n*BigInt(a)<=n;a++){
  const x=BigInt(a),b=n-x;
  if(t>C[a]&&E[t-C[a]]>=b)out.push([x,b]);
 }
 return out;
}
const obs=table.map(([n,t,fs])=>({n,t,adds:splits(n,t),muls:pairs(n,fs)}));
const values=new Set(obs.flatMap(w=>[...w.adds,...w.muls].flat()));
const lower=new Map([...values].map(n=>{
 const k=E.findIndex(x=>x>=n);
 return [n,n<=BigInt(L)?C[Number(n)]:(k<0?T+1:k)];
}));
const moduli=[11,17,48,81];
for(const m of moduli){
 const M=BigInt(m),D=Array.from({length:T+1},()=>Array(m).fill(0n));
 const sums=[],prds=[];
 for(let a=0;a<m;a++)for(let b=0;b<m;b++){
   sums[a*m+b]=(a+b)%m;prds[a*m+b]=a*b%m;
 }
 D[1][1]=1n;
 for(let t=2;t<=T;t++){
   const row=D[t]=D[t-1].slice();
   for(let i=1;2*i<=t;i++){
     const A=D[i],B=D[t-i];
     for(let a=0;a<m;a++)if(A[a])for(let b=0;b<m;b++)if(B[b]){
       const s=A[a]+B[b],p=A[a]*B[b],k=a*m+b;
       if(s>row[sums[k]])row[sums[k]]=s;
       if(p>row[prds[k]])row[prds[k]]=p;
     }
   }
 }
 for(const [n,k] of lower){
   if(n<=BigInt(L))continue;
   const r=Number(n%M);let h=k;
   while(h<=T&&D[h][r]<n)h++;
   lower.set(n,h);
 }
}
for(const {n,t,adds,muls} of obs){
 const remain=arr=>arr.filter(([a,b])=>lower.get(a)+lower.get(b)<=t);
 const bad=[...remain(adds),...remain(muls)];
 assert(bad.length===0,`Open splits at ${n}: ${bad.map(x=>x.join("+")).join(";")}`);
 lower.set(n,Math.max(lower.get(n)??0,t+1));
 console.log(`Verified C(${n}) >= ${t+1}; ${adds.length} additive candidates, ${muls.length} product pairs.`);
}
assert(C[12]===7 && C[13]===8);
console.log("Outer R: additive splits 12 and 13 cost at least 262.");
console.log("Verified C(R-13) >= 254 and C(R-12) >= 255.");

