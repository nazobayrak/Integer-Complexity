'use strict';
const fs5=require('node:fs'), h5=require('node:crypto');
for(const [f,h] of [
 ['replay6.js','0ca144a0cd2356a7f1e7a715aede7bea154c857f0e004697de048267f0f68151'],
 ['r6-certificate.json','babd1cd3600b395cf4df471db980e78be7243ef037dca725ac3eda189a6426c9']
])if(h5.createHash('sha256').update(fs5.readFileSync(f)).digest('hex')!==h)throw Error('wrong R−6 input '+f);
const a6=fs5.readFileSync('replay6.js','utf8'), sig='\x60;\nFunction';
const o6=a6.indexOf(sig,a6.indexOf('const r6=String.raw'));
if(o6<0)throw Error('wrong R−6 insertion point');
const payload5=String.raw`
const d5=JSON.parse(fs.readFileSync('r5-certificate.json','utf8'));
const cy5=R-5n, B5=256, p5=new Set(), p50=proven.size;
for(const [s,row] of d5.primes){
 const n=BigInt(s),seen=new Set();let z=1n;
 if(p5.has(n))throw Error('duplicate prime row');
 for(const [q0,e,w0] of row){
  const q=BigInt(q0),w=BigInt(w0);
  if(!proven.has(q)||q>=n||seen.has(q)||!Number.isInteger(e)||e<1||
      powmod(w,n-1n,n)!==1n||gcd(powmod(w,(n-1n)/q,n)-1n,n)!==1n)throw Error('invalid R−5 prime '+s);
  seen.add(q);z*=q**BigInt(e);
 }
 if(z!==n-1n||n<=2n)throw Error('incomplete R−5 prime '+s);
 p5.add(n);proven.add(n);
}
const fac5=(ps,n)=>{
 const ff=ps.map(([q,e])=>[BigInt(q),e]);
 if(new Set(ff.map(([p])=>p)).size!==ff.length||ff.some(([p,e])=>!proven.has(p)||!Number.isInteger(e)||e<1)
 ||ff.reduce((z,[p,e])=>z*p**BigInt(e),1n)!==n)throw Error('invalid R−5 factorization '+n);
 return ff;
};
if(T!==255||C[5]!==5)throw Error('R−5 scope');
const ff5=fac5(d5.target,cy5), total5=divisors(ff5).filter(x=>x>1n&&x*x<=cy5).length;
if(total5!==191)throw Error('R−5 product coverage');
const pre5=split(cy5,B5,ff5);
let last5=0n,prod5=0,add5=0;
for(const [s,b,ps] of d5.rows){
 const n=BigInt(s),ff=fac5(ps,n);
 if(n<=BigInt(S)||n<=last5||n>cy5||!Number.isInteger(b)||b<2||b>(n===cy5?B5:T))throw Error('bad R−5 budget or row order');
 const r=split(n,b,ff);
 if(!r.A||!r.P||r.A.length||r.P.length)throw Error(JSON.stringify([s,b,r]));
 maps.set(n,Math.max(lower(n),b+1));last5=n;
 add5+=Number(r.cap);prod5+=divisors(ff).filter(x=>x>1n&&x*x<=n).length;
}
const final5=split(cy5,B5,ff5);
const K5=cy5/8748n;
if(cy5%8748n||growth(8748n)!==25||8748n!==4n*3n**7n)throw Error('least smaller-complement scope');
const kf5=ff5.filter(([p])=>p!==2n&&p!==3n);
const f41=[[41n,1],[103n,1],[26449n,1],[27008159n,1],[51897749n,1],[1009616048807n,1]];
const ns5=[K5,K5-1n,(K5-1n)/2n,(K5-1n)/4n];
const bs5=[231,230,228,226];
const fsx5=[kf5,[[2n,2],...f41],[[2n,1],...f41],f41];
const local5=ns5.map((n,i)=>[String(n),bs5[i],split(n,bs5[i],fac5(fsx5[i].map(([p,e])=>[String(p),e]),n))]);
const minComplement5=final5.P.reduce((z,x)=>z===null||BigInt(x[1])<BigInt(z[1])?x:z,null);
if(pre5.A.length||pre5.P.length!==191||final5.A.length||final5.P.length!==23||minComplement5?.[0]!=='8748' ||
    local5[0][2].A.map(x=>x[0]).join(',')!=='1'||local5[0][2].P.length||
    local5.map(r=>r[2].A.length+':'+r[2].P.length).join(',')!=='1:0,0:20,0:9,1:3')
    throw Error('R−5 result differs from expected report');
const rootLower5=Math.min(B5+1,...[...final5.A,...final5.P].map(x=>x[2]+x[3]));
if(rootLower5<lower(cy5))throw Error('inconsistent root lower bound');
maps.set(cy5,rootLower5);
console.log(JSON.stringify({minComplement5,local5,rootLower5}));
const unresolved5=[...final5.A.map(x=>['+',x]),...final5.P.map(x=>['*',x])];
const children5=unresolved5.flatMap(([op,[x,y,lx,ly]])=>[[x,B5-ly,lx,op,y],[y,B5-lx,ly,op,x]])
 .filter(([x])=>BigInt(x)>BigInt(S))
 .sort((a,b)=>BigInt(a[0])<BigInt(b[0])?-1:BigInt(a[0])>BigInt(b[0])?1:a[1]-b[1]);
if(!final5.A.length&&!final5.P.length)maps.set(cy5,Math.max(B5+1,lower(cy5)));
console.log(JSON.stringify({Rminus5:String(cy5),total5,pre5,final5,smallestUnknown:children5[0],rows5:d5.rows.length,prod5,add5,checkedPrimes:p5.size,newPrimes:proven.size-p50,CY:lower(cy5)}));
`;
Function('require','payload5',a6.slice(0,o6)+'\x60+payload5;\nFunction'+a6.slice(o6+sig.length))(require,payload5);
