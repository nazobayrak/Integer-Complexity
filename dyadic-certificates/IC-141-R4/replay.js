'use strict';
const f4=require('node:fs'),c4=require('node:crypto');
if(process.argv.slice(2).join(',')!=='125,169')throw Error('expected arguments 125 169');
for(const [file,h] of [
 ['replayY.js','f4949d9c12aad03c89c4855f9ad80299a27c057bd9021fc17e770d46574eab57'],
 ['Y-certificate.json','3a082d2fe90de00ddd1c136a6bb08ffdb129866eeee3ce9f6ac6931787748dac']
])if(c4.createHash('sha256').update(f4.readFileSync(file)).digest('hex')!==h)throw Error('wrong R−5 closure bytes');
const previous4=f4.readFileSync('replayY.js','utf8'), mark4='\n}\n\x60;\nFunction';
if(!previous4.includes(mark4))throw Error('wrong closure insertion point');
const proof4=String.raw`

E[256]=4n*3n**84n;
function split4(n,B,ps){
 let cap=0n;for(let i=1;i*2<=B;i++)if(E[i]+E[B-i]>=n&&E[i]>cap)cap=E[i];
 if(cap>BigInt(S))return {cap:String(cap),A:null,P:null};
 const A=[],P=[];for(let a=1n;a<=cap&&2n*a<=n;a++)if(lower(a)+lower(n-a)<=B)A.push([String(a),String(n-a),lower(a),lower(n-a)]);
 for(const a of divisors(ps))if(a>1n&&a*a<=n&&lower(a)+lower(n/a)<=B)P.push([String(a),String(n/a),lower(a),lower(n/a)]);
 return {cap:String(cap),A,P};
}

const p4=JSON.parse(fs.readFileSync('X-certificate.json','utf8'));
let fresh4=0;
for(const [s,row] of p4.primes){
 const n=BigInt(s), used=new Set;let product=1n;
 if(n<=2n||proven.has(n))throw Error('invalid new prime');
 for(const [q0,i,w0] of row){
  const q=BigInt(q0),w=BigInt(w0);
  if(!proven.has(q)||used.has(q)||q>=n||!Number.isInteger(i)||i<1||
    powmod(w,n-1n,n)!==1n||gcd(powmod(w,(n-1n)/q,n)-1n,n)!==1n)throw Error('invalid witness '+s);
  used.add(q);product*=q**BigInt(i);
 }
 if(product!==n-1n)throw Error('incomplete witnesses '+s);
 proven.add(n);fresh4++;
}
const target4=R-4n, B4=257, ff4=fac5(p4.target,target4);
let exactE4=0n;
for(let i=1;i*2<=256;i++)exactE4=[exactE4,E[i]+E[256-i],E[i]*E[256-i]].reduce((a,b)=>a>b?a:b);
if(T!==255||C[4]!==4||C[257]!==17||lower(R-5n)!==257||exactE4!==E[256])throw Error('wrong horizon or base');
const pre4=split4(target4,B4,ff4);
if(pre4.cap!=='9'||pre4.A.length||pre4.P.length!==15||
 divisors(ff4).filter(x=>x>1n&&x*x<=target4).length!==15)throw Error('root scope mismatch');
let last4=0n,adds4=0,products4=0;
for(const [s,b,ps] of p4.rows){
 const n=BigInt(s),fac=fac5(ps,n);
 if(n<=last4||n<=BigInt(S)||n>=target4||!Number.isInteger(b)||b<2||b>T)throw Error('bad descendant row');
 const t=split4(n,b,fac);
 if(!t.A||!t.P||t.A.length||t.P.length)throw Error(JSON.stringify({n:s,b,t}));
 maps.set(n,Math.max(lower(n),b+1));last4=n;
 adds4+=Number(t.cap);products4+=divisors(fac).filter(x=>x>1n&&x*x<=n).length;
}
const post4=split4(target4,B4,ff4);
if(!post4.A||post4.A.length||!post4.P)throw Error('unexpected root scope');
const proved4=post4.P.length===0, lower4=Math.min(258,...post4.P.map(v=>v[2]+v[3]));
if(proved4!==(p4.result==='closed'))throw Error('wrong final status');
console.log(JSON.stringify({rows:p4.rows.length,primes:fresh4,adds4,products4,initialPairs:pre4.P.length,post4,lower4,outer4:lower4+C[4]}));
`;

const at4=previous4.indexOf(mark4);
Function('require',previous4.slice(0,at4)+proof4+previous4.slice(at4))(require);
