'use strict';
const inputFs=require('node:fs'),crypto=require('node:crypto');
const digest=x=>crypto.createHash('sha256').update(x).digest('hex');
const blob=x=>crypto.createHash('sha1').update(Buffer.concat([Buffer.from('blob '+x.length+'\x00'),x])).digest('hex');
const inputs=[
 ['r8.js','3de3e46782fddb79df93c8bc318c7385f15ba108'],
 ['r8-certificate.json','2776cbb962572567310204676642482c0a2612d8'],
 ['base.js','d1c3ff2c459250a1697dd87e60b8762b34fe498b'],
 ['certificate.json','d78cc2f3347acdec066fe5b947e0290b3ab84eba']
];
for(const [p,h] of inputs)if(blob(inputFs.readFileSync(p))!==h)throw Error('wrong Git input '+p);
for(const [m,h] of [[128,'05661e0896b317170ccb204054acc29e3f67541569cf4ef909c63168c5c5e6c3'],[243,'4ca32c7d2398c914d6568fe0d0c9f67e702e157391ed85aa9bc542610b0a595c']])
 if(digest(inputFs.readFileSync('m'+m+'.txt'))!==h)throw Error('wrong residue data '+m);
const overlay=JSON.parse(inputFs.readFileSync('r8.js','utf8').match(/const overlay=("(?:[^"\\]|\\.)*");/s)[1]);
const r7=String.raw`
const data7=JSON.parse(fs.readFileSync('r7-certificate.json','utf8'));
const originalSize=proven.size;
for(const [s,row] of data7.primes){
 const n=BigInt(s),seen=new Set();let pr=1n;
 for(const [p,e,u] of row){
  const q=BigInt(p),w=BigInt(u);
  if(!proven.has(q)||q>=n||seen.has(q)||!Number.isInteger(e)||e<1||
    powmod(w,n-1n,n)!==1n||gcd(powmod(w,(n-1n)/q,n)-1n,n)!==1n)
    throw Error('invalid prime witness '+s);
  seen.add(q);pr*=q**BigInt(e);
 }
 if(pr!==n-1n||proven.has(n))throw Error('incomplete or duplicate prime witness '+s);
 proven.add(n);
}
const target7=R-7n, top7=255;
const checkRow7=([s,b,p])=>{
 const n=BigInt(s),f=p.map(([q,e])=>[BigInt(q),e]);
 if(n<=BigInt(S)||!Number.isInteger(b)||b<2||b>T||
    new Set(f.map(([q])=>q)).size!==f.length||
    f.some(([q,e])=>!proven.has(q)||!Number.isInteger(e)||e<1)||
    f.reduce((a,[q,e])=>a*q**BigInt(e),1n)!==n)throw Error('invalid proof row '+s);
 return [n,b,f];
};
const preliminary7=split(...checkRow7(data7.rows.at(-1)));
const checked7=[];let last7=0n,prodChecks7=0,addChecks7=0;
for(const rec of data7.rows){
 const [n,b,f]=checkRow7(rec);if(n<=last7)throw Error('rows not sorted');
 const z=split(n,b,f);
 if(!z.A||!z.P||z.A.length||z.P.length)throw Error(JSON.stringify([rec,z]));
 const ds=divisors(f).filter(x=>x>1n&&x*x<=n).length;
 prodChecks7+=ds;addChecks7+=Number(z.cap);
 maps.set(n,Math.max(lower(n),b+1));last7=n;
 checked7.push([String(n),b+1,z.cap,ds]);
}
if(last7!==target7||data7.rows.at(-1)[1]!==top7||lower(target7)!==256||C[7]!==6||
   preliminary7.A.length!==0||preliminary7.P.map(x=>x[0]).join(',')!=='2,31,62')
 throw Error('final result or preliminary scope mismatch');
console.log(JSON.stringify({checked7,prodChecks7,addChecks7,certifiedNewPrimes:proven.size-originalSize,allPrimes:proven.size,preliminary7,CY:lower(target7),outer7:C[7]+lower(target7)}));
`;
Function('require',inputFs.readFileSync('base.js','utf8')+overlay+r7)(require);
