'use strict';
const f=require('node:fs'), crypto=require('node:crypto');
const a=f.readFileSync('replay7.js','utf8');
for(const [file,h] of [
 ['replay7.js','a4cd6744d59acb19a89e43e09eeac6cc907e677a199a5b76bf261d9cf52f50c1'],
 ['r7-certificate.json','612d117ec2df7fa0254c6e54f45ad7a155c36bc8cc978b9ab938ec4e1c4292ca']
])if(crypto.createHash('sha256').update(f.readFileSync(file)).digest('hex')!==h)throw Error('unverified R−7 input '+file);
const end="Function('require',inputFs.readFileSync('base.js','utf8')+overlay+r7)(require);";
if(!a.trimEnd().endsWith(end))throw Error('unrecognized R−7 terminal call');
const r6=String.raw`
const pkg=JSON.parse(fs.readFileSync('r6-certificate.json','utf8'));
const before6=proven.size;
for(const [s,row] of pkg.primes){
 const n=BigInt(s),seen=new Set();let prod=1n;
 for(const [p,e,u] of row){
  const q=BigInt(p),w=BigInt(u);
  if(!proven.has(q)||q>=n||seen.has(q)||!Number.isInteger(e)||e<1||
      powmod(w,n-1n,n)!==1n||gcd(powmod(w,(n-1n)/q,n)-1n,n)!==1n)
    throw Error('invalid prime witness '+s);
  seen.add(q);prod*=q**BigInt(e);
 }
 if(prod!==n-1n||proven.has(n))throw Error('incomplete or duplicate witness '+s);
 proven.add(n);
}
const target6=R-6n;
if(T!==255)throw Error('unexpected residue-table horizon');
// At root budget T+1=256, both children have positive cost and are bounded by T.
// The cap's E[B-i] index is <=T. A screen lower bound of T+1 for a child
// is valid if it exceeds all T-leaf values in that residue.
const args6=([s,b,ps])=>{
 const n=BigInt(s),ff=ps.map(([q,e])=>[BigInt(q),e]);
 if(n<=BigInt(S)||!Number.isInteger(b)||b<2||b>(n===target6?T+1:T)||
   new Set(ff.map(([p])=>p)).size!==ff.length||
   ff.some(([p,e])=>!proven.has(p)||!Number.isInteger(e)||e<1)||
   ff.reduce((z,[p,e])=>z*p**BigInt(e),1n)!==n)throw Error('invalid row '+s);
 return [n,b,ff];
};
const preliminary6=split(...args6(pkg.rows.at(-1)));
let last6=0n,adds6=0,pairs6=0;
for(const row of pkg.rows){
 const [n,b,ff]=args6(row);if(n<=last6)throw Error('unsorted certificate');
 const z=split(n,b,ff);
 if(!z.A||!z.P||z.A.length||z.P.length)throw Error(JSON.stringify([row,z]));
 adds6+=Number(z.cap);pairs6+=divisors(ff).filter(x=>x>1n&&x*x<=n).length;
 maps.set(n,Math.max(lower(n),b+1));last6=n;
}
if(last6!==target6||pkg.rows.at(-1)[1]!==256||C[6]!==5||lower(target6)!==257||
   preliminary6.A.length!==0||preliminary6.P.length!==7)throw Error('missing closure or preliminary scope mismatch');
console.log(JSON.stringify({rows6:pkg.rows.length,adds6,pairs6,newPrimes:proven.size-before6,
   primeCount:proven.size,initialProductPairs:preliminary6.P.length,CZ:lower(target6),outer6:lower(target6)+C[6]}));
`;
Function('require','r6',a.trimEnd().slice(0,-end.length)+
 "Function('require',inputFs.readFileSync('base.js','utf8')+overlay+r7+r6)(require);")(require,r6);
