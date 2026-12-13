"use strict";
// No dependencies besides Node.js. Data and proof target are defined below.
const assert = require("node:assert/strict");
const R = 5530938789318110898198342825557629341761n;
const p = 4297543736843909011809124184582462581n;
const N = R - 14n, B = N / 3n;
const data = `
3: 2/1/2
5: 2/2/2
7: 2/1/3, 3/1/2
11: 2/1/2, 5/1/2
13: 2/2/2, 3/1/2
17: 2/4/3
19: 2/1/2, 3/2/2
29: 2/2/2, 7/1/2
31: 2/1/3, 3/1/3, 5/1/2
37: 2/2/2, 3/2/2
43: 2/1/2, 3/1/3, 7/1/2
67: 2/1/2, 3/1/2, 11/1/2
103: 2/1/3, 3/1/2, 17/1/2
149: 2/2/2, 37/1/2
181: 2/2/2, 3/2/2, 5/1/2
233: 2/3/3, 29/1/2
467: 2/1/2, 233/1/2
947: 2/1/2, 11/1/2, 43/1/2
2473: 2/3/5, 3/1/2, 103/1/2
16987: 2/1/2, 3/1/3, 19/1/2, 149/1/2
854921: 2/3/3, 5/1/2, 11/1/2, 29/1/2, 67/1/2
900241: 2/4/7, 3/1/2, 5/1/2, 11/2/2, 31/1/2
2700517: 2/2/2, 3/1/2, 7/1/2, 13/1/2, 2473/1/2
9729479: 2/1/7, 11/1/2, 467/1/2, 947/1/2
10802069: 2/2/2, 2700517/1/2
36939662526197: 2/2/2, 854921/1/2, 10802069/1/2
3570888599728927033: 2/3/5, 3/1/3, 16987/1/2, 900241/1/2, 9729479/1/2
4297543736843909011809124184582462581: 2/2/2, 3/2/2, 5/1/3, 181/1/2, 36939662526197/1/2, 3570888599728927033/1/2
`;
function power(a,e,m){let z=1n;for(;e;e>>=1n,a=a*a%m)if(e&1n)z=z*a%m;return z;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
const primes=new Set([2n]);
for(const line of data.trim().split("\n")){
 const [lhs,rhs]=line.split(": "), n=BigInt(lhs), used=new Set();
 let F=1n;
 for(const row of rhs.split(", ")){
  const [q,e,b]=row.split("/").map(BigInt);
  assert(q<n && primes.has(q) && !used.has(q) && e>0n && (n-1n)%q===0n);
  used.add(q);F*=q**e;
  assert(power(b,n-1n,n)===1n);
  assert(gcd(power(b,(n-1n)/q,n)-1n,n)===1n);
 }
 assert(F===n-1n);
 primes.add(n);
}
const nf=[3n,3n,11n,13n,p], bf=[3n,11n,13n,p];
function divisors(n,fs){
 assert(fs.every(q=>primes.has(q))&&fs.reduce((a,b)=>a*b,1n)===n);
 let D=new Set([1n]);
 for(const q of fs)D=new Set([...D,...[...D].map(x=>x*q)]);
 return [...D].filter(x=>x>1n&&x*x<=n).map(x=>[x,n/x]);
}
const nPairs=divisors(N,nf), bPairs=divisors(B,bf);
assert(nPairs.length===11&&bPairs.length===7);
const C=[0,1],T=252;
for(let n=2;n<=3000;n++){let c=n;for(let a=1;2*a<=n;a++)c=Math.min(c,C[a]+C[n-a]);for(let a=2;a*a<=n;a++)if(n%a===0)c=Math.min(c,C[a]+C[n/a]);C.push(c);}
const E=Array(T+1).fill(0n);E[1]=1n;
for(let t=2;t<=T;t++)for(let i=1;i<t;i++){const a=E[i], b=E[t-i];if(a+b>E[t])E[t]=a+b;if(a*b>E[t])E[t]=a*b;}
function splits(n,t){
 let cap=0n;
 for(let i=1;i<t;i++)if(2n*E[t-i]>=n&&E[i]>cap)cap=E[i];
 assert(cap<=3000n);
 const out=[];
 for(let a=1;a<=cap&&2n*BigInt(a)<=n;a++){const b=n-BigInt(a);if(E[t-C[a]]>=b)out.push([a,b,t-C[a]]);}
 return out;
}
const checks=[{n:N,t:252,s:splits(N,252)},{n:B,t:249,s:splits(B,249)}];
const lower=new Map();
for(const [x,y] of [...nPairs,...bPairs])for(const z of [x,y])if(!lower.has(z))lower.set(z,z<=3000n?C[Number(z)]:E.findIndex(e=>e>=z));
for(const m of [5,7,11,13,17,27,31,32,48,63]){
 const M=BigInt(m),D=Array.from({length:T+1},()=>Array(m).fill(0n)),s=[],p=[];
 D[1][1]=1n;
 for(let a=0;a<m;a++)for(let b=0;b<m;b++){s[a*m+b]=(a+b)%m;p[a*m+b]=a*b%m;}
 for(let t=2;t<=T;t++){const d=D[t]=[...D[t-1]];for(let i=1;2*i<=t;i++){
  const A=D[i],B=D[t-i];
  for(let a=0;a<m;a++)if(A[a])for(let b=0;b<m;b++)if(B[b]){
   const x=A[a]+B[b],y=A[a]*B[b],u=s[a*m+b],v=p[a*m+b];if(x>d[u])d[u]=x;if(y>d[v])d[v]=y;
  }
 }}
 for(const z of checks)z.s=z.s.filter(([a,b,t])=>D[t][Number(b%M)]>=b);
 for(const [n,l] of lower){if(n<=3000n)continue;const r=Number(n%M);let b=l;while(b<=T&&D[b][r]<n)b++;if(b>l)lower.set(n,b);}
}
assert(checks.every(z=>z.s.length===0));
assert(bPairs.every(([x,y])=>lower.get(x)+lower.get(y)>=250));
const fail=nPairs.filter(([x,y])=>lower.get(x)+lower.get(y)<=252);
assert(fail.every(([x,y])=>x===3n&&y===B));
assert(C[3]===3);
// Replace the modular lower bound for B by the now-proved unrestricted bound 250.
lower.set(B,Math.max(250,lower.get(B)));
assert(nPairs.every(([x,y])=>lower.get(x)+lower.get(y)>=253));
console.log("Verified terminal primes:", primes.size, "| factor pairs for B / R-14:", bPairs.length, "/", nPairs.length);
console.log("Verified C((R-14)/3) >= 250 and C(R-14) >= 253.");
