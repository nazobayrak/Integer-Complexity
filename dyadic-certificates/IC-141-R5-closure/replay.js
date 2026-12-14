'use strict';
const fs=require('node:fs'),cr=require('node:crypto');
for(const [p,h] of [
 ['replay5.js','b57471d0ea12d6c24a189747fcc5dd3849f8bcc39b689c8c93fa17424b67c938'],
 ['r5-certificate.json','feff430622279f6a96a3144bdc270a8854d33b500aca8f5fa409c1e7f0357488']
])if(cr.createHash('sha256').update(fs.readFileSync(p)).digest('hex')!==h)throw Error('wrong R−5 input '+p);
const s=fs.readFileSync('replay5.js','utf8'), mark="\n\x60;\nFunction('require','payload5'";
if(!s.includes(mark))throw Error('missing R−5 payload');
const payloadK=String.raw`
if(process.argv.includes('--marginal')){
 for(const [m,hash] of [
  [125,'02508513eadba2818a12a3a12b14ab6b7a4e118023dc522b4aa8957d8f73f6ec'],
  [169,'5a92311e8067f2427c48f627812f0262beb40257f5e9c0c8d27b4288c8f363a6']
 ]){
  const raw=fs.readFileSync('m'+m+'.txt');
  if(require('node:crypto').createHash('sha256').update(raw).digest('hex')!==hash)throw Error('wrong optional table bytes');
  const rows=raw.toString().trim().split('\n').map(l=>l.trim().split(' ').map(BigInt));
  if(rows.length!==T+1||rows.some(r=>r.length!==m))throw Error('bad optional table shape');
  const l=n=>{let z=BigInt(n),r=Number(z%BigInt(m)),b=1;while(b<=T&&rows[b][r]<z)b++;return b;};
  for(const [name,B,A,P] of [['Y',256,final5.A,final5.P],['D',226,local5[3][2].A,local5[3][2].P]]){
   const checks=[...A,...P].map(([x,y,a,b])=>[x,y,a,b,l(x),l(y)]);
   const added=checks.filter(x=>x[4]>x[2]||x[5]>x[3]).length,excluded=checks.filter(x=>Math.max(x[4],x[2])+Math.max(x[5],x[3])>B).length;
   if(added||excluded||checks.length!==(name==='Y'?23:4))throw Error('unexpected marginal result');
   console.log(JSON.stringify({m,name,checked:checks.length,added,excluded}));
  }
 }
}
{


const useMods=process.argv.slice(2).filter(x=>x!=='--marginal').map(Number);
const lower0=lower;
const more=useMods.map(m=>{
 const h={125:'02508513eadba2818a12a3a12b14ab6b7a4e118023dc522b4aa8957d8f73f6ec',169:'5a92311e8067f2427c48f627812f0262beb40257f5e9c0c8d27b4288c8f363a6'}[m];
 const raw=fs.readFileSync('m'+m+'.txt');
 if(!h||require('node:crypto').createHash('sha256').update(raw).digest('hex')!==h)throw Error('invalid extra table');
 return [m,raw.toString().trim().split('\n').map(x=>x.trim().split(' ').map(BigInt))];
});
lower=function(n){let b=lower0(n);for(const [m,r] of more){const j=Number(n%BigInt(m));while(b<=T&&r[b][j]<n)b++;}return b;};
const extraData=JSON.parse(fs.readFileSync('Y-certificate.json','utf8'));
const primeStart=proven.size;
for(const [s,row] of extraData.primes){
 const n=BigInt(s),seen=new Set();let prod=1n;
 if(proven.has(n)||n<=2n)throw Error('duplicate new prime');
 for(const [p,e,u] of row){
  const q=BigInt(p),w=BigInt(u);
  if(!proven.has(q)||q>=n||seen.has(q)||!Number.isInteger(e)||e<1||
      powmod(w,n-1n,n)!==1n||gcd(powmod(w,(n-1n)/q,n)-1n,n)!==1n)throw Error('bad new prime '+s);
  seen.add(q);prod*=q**BigInt(e);
 }
 if(prod!==n-1n)throw Error('incomplete new prime '+s);proven.add(n);
}
let last12=0n,add12=0,pairs12=0;
for(const [s,b,ps] of extraData.rows){
 const n=BigInt(s),ff=fac5(ps,n);
 if(n<=last12||n<=BigInt(S)||n>cy5||!Number.isInteger(b)||b<2||b>(n===cy5?T+1:T))throw Error('bad extension row');
 const z=split(n,b,ff);
 if(!z.A||!z.P||z.A.length||z.P.length)throw Error(JSON.stringify([s,b,z]));
 maps.set(n,Math.max(lower(n),b+1));last12=n;
 add12+=Number(z.cap);pairs12+=divisors(ff).filter(x=>x>1n&&x*x<=n).length;
}
const need12=ns5.map((n,i)=>[String(n),lower(n),bs5[i]+1]);
const yy12=split(cy5,B5,ff5);
if(need12.some(x=>x[1]<x[2])||yy12.A.length||yy12.P.length||last12!==cy5||lower(cy5)!==257||C[5]!==5)throw Error('R−5 closure not established');
console.log(JSON.stringify({rows:extraData.rows.length,add12,pairs12,newPrimes:proven.size-primeStart,need12,Yafter:yy12.P.length,Ymin:Math.max(lower(cy5),Math.min(B5+1,...yy12.P.map(x=>x[2]+x[3]))),rem:yy12.P.map(x=>x[0])}));

}
`;
Function('require','payloadK',s.replace(mark,"\n\x60+payloadK;\nFunction('require','payload5'"))(require,payloadK);