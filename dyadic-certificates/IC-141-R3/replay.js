'use strict';
const f3=require('node:fs'),cr3=require('node:crypto');
if(process.argv.slice(2).join(',')!=='125,169')throw Error('use arguments 125 169');
for(const [p,h] of [['replay4.js','cf7488a399a76f0b0ad14cb3934aa64a69d433aebeb9c120c70d4c08c563bb15'],['X-certificate.json','5401f1e0bb00f57492a7dbcc9047133fbb06eba797e4b2487c0cd590b7fb5c41']]){
 if(cr3.createHash('sha256').update(f3.readFileSync(p)).digest('hex')!==h)throw Error('wrong pinned predecessor '+p);
}
const s3=f3.readFileSync('replay4.js','utf8'),i3=s3.lastIndexOf('\n\x60;\n');
if(i3<0)throw Error('predecessor insertion point');
const v3=String.raw`

if(!proved4||lower4!==258)throw Error('R−4 not closed');
maps.set(target4,lower4);
E[257]=2n*3n**85n;
let exact257=0n;for(let i=1;i*2<=257;i++)for(const t of [E[i]+E[257-i],E[i]*E[257-i]])if(t>exact257)exact257=t;
if(exact257!==E[257]||lower(R-5n)<257||C[1]!==1||C[2]!==2||C[3]!==3)throw Error('horizon');
const X3=R-3n,H3=X3/2n,B3=258;
const data3=JSON.parse(fs.readFileSync('R3-certificate.json','utf8'));
const countBefore3=proven.size;
for(const [ss,row] of data3.primes){
 const n=BigInt(ss),seen=new Set;let v=1n;if(proven.has(n)||n<=2n)throw Error('bad new prime');
 for(const [s,k,w0] of row){
  const p=BigInt(s),w=BigInt(w0);
  if(!proven.has(p)||p>=n||seen.has(p)||!Number.isInteger(k)||k<1||powmod(w,n-1n,n)!==1n||
     gcd(powmod(w,(n-1n)/p,n)-1n,n)!==1n)throw Error('invalid prime witness '+ss);
  seen.add(p);v*=p**BigInt(k);
 }
 if(v!==n-1n)throw Error('incomplete witness '+ss);proven.add(n);
}
const ff3=fac5(data3.target,X3),hh3=ff3.map(([p,k])=>[p,k-(p===2n?1:0)]).filter(([,k])=>k>0);
const pre3=split4(X3,B3,ff3),ph3=split4(H3,256,hh3);
if(pre3.cap!=='12'||pre3.A.length||pre3.P.map(x=>x[0]).sort().join()!=='11,2,22'||
   ph3.cap!=='12'||ph3.A.map(x=>x[0]).join()!=='1,2,6'||ph3.P.length!==1)throw Error('baseline scope changed');
// Only H may need a budget above 255 as a descendant of X3: two exceptional
// additive partners are already excluded, and the selected proper factor is 2.
let prev3=0n,sum3=0,prod3=0;
for(const [s,b,F] of data3.rows){
 const n=BigInt(s),fac=fac5(F,n);
 if(n<=prev3||n<=BigInt(S)||n>=X3||!Number.isInteger(b)||b<2||b>(n===H3?256:255))throw Error('bad budget or order');
 const z=split4(n,b,fac);if(!z.A||!z.P||z.A.length||z.P.length)throw Error(JSON.stringify({n:s,b,z}));
 maps.set(n,Math.max(lower(n),b+1));prev3=n;sum3+=Number(z.cap);prod3+=divisors(fac).filter(x=>x>1n&&x*x<=n).length;
}
const top3=split4(X3,B3,ff3),half3=split4(H3,256,hh3);
if(!top3.A||!top3.P||!half3.A||!half3.P||data3.closed!==(top3.A.length+top3.P.length===0))throw Error('scope');
const low3=Math.min(259,...[...top3.A,...top3.P].map(q=>q[2]+q[3]));
console.log(JSON.stringify({primes:proven.size-countBefore3,rows:data3.rows.length,sum3,prod3,pre3,ph3,top3,half3,low3,outer3:low3+C[3]}));
`;
Function('require',s3.slice(0,i3)+v3+s3.slice(i3))(require);
