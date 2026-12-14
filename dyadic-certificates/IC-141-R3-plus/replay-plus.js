'use strict';
const f=require('node:fs'),c=require('node:crypto');
const hash=x=>c.createHash('sha256').update(f.readFileSync(x)).digest('hex');
if(hash('replay3.js')!=='1dad7a08a358b4662051bd09371648bbf7b3646844184449297b818a8e2a0e04'||hash('R3-certificate.json')!=='e762d258a7d223a7f5dfd3da9add41166b6aca3bee4689a0234cf3f48c5eabd4')throw Error('wrong R3 predecessor');
const r=f.readFileSync('replay3.js','utf8'),idx=r.lastIndexOf('\n\x60;\n');
if(idx<0)throw Error('insert marker');
const p=String.raw`
if(low3!==258||top3.P.length!==3)throw Error('not the pinned open frontier');
const prior4=new Set(proven),r4=JSON.parse(fs.readFileSync('R3-plus.json','utf8'));
let rowsPlus=0, addsPlus=0, productsPlus=0, lastPlus=0n;
const providedPlus=new Set;
for(const [s,factors] of r4.primes){
 const n=BigInt(s),seen=new Set;let product=1n;
 if(providedPlus.has(n)||n<=2n)throw Error('duplicate/invalid prime '+s);
 providedPlus.add(n);
 for(const [q0,k,w0] of factors){
  const q=BigInt(q0),w=BigInt(w0);
  if(!proven.has(q)||q>=n||seen.has(q)||!Number.isInteger(k)||k<1||w<=1n||
     powmod(w,n-1n,n)!==1n||gcd(powmod(w,(n-1n)/q,n)-1n,n)!==1n)throw Error('invalid witness '+s);
  seen.add(q);product*=q**BigInt(k);
 }
 if(product!==n-1n)throw Error('incomplete witnesses '+s);
 proven.add(n);
}
for(const [s,b,f] of r4.rows){
 const n=BigInt(s),ff=fac5(f,n);
 if(n<=lastPlus||n<=BigInt(S)||n>H3||!Number.isInteger(b)||b<2||b>255)throw Error('bad row '+s);
 const t=split4(n,b,ff);if(!t.A||!t.P||t.A.length||t.P.length)throw Error(JSON.stringify({n:s,b,t}));
 maps.set(n,Math.max(lower(n),b+1));
 lastPlus=n;rowsPlus++;addsPlus+=Number(t.cap);productsPlus+=divisors(ff).filter(x=>x>1n&&x*x<=n).length;
}
const Pplus=X3/22n, Nplus=1904593247010368766597225490894500461n;
const f2plus=fac5([['2',1],[String(Pplus),1]],2n*Pplus),d2plus=split4(2n*Pplus,250,f2plus);
if(!d2plus.A||!d2plus.P||d2plus.A.length||d2plus.P.length||lower(Pplus)<249||lower(Nplus)<231||
 lower(Nplus/13n)<224||lower(Nplus-1n)<231)throw Error('requested bound failed');
maps.set(2n*Pplus,Math.max(lower(2n*Pplus),251));
const outerPlus=split4(X3,258,ff3),halfPlus=split4(H3,256,hh3);
if(outerPlus.A.length||outerPlus.P.length!==1||outerPlus.P[0][0]!=='2'||halfPlus.P.length||
 halfPlus.A.length!==1||halfPlus.A[0][0]!=='1'||lower(H3-1n)!==255)throw Error('unexpected frontier');
const hminus=H3-1n,hminusfac=fac5([['2',1],['3',7],['199',1],['28447',1],['55373',1],['2016984102829313540027113',1]],hminus);
const hmview=split4(hminus,255,hminusfac);
console.log(JSON.stringify({rowsPlus,newPrimes:proven.size-prior4.size,addsPlus,productsPlus,CLowerP:lower(Pplus),CLower2P:lower(2n*Pplus),CLowerN:lower(Nplus),outerPlus,halfPlus,hmAdd:hmview.A,hmProducts:hmview.P.length,hmSmallest:hmview.P.slice(0,3)}));
`;
Function('require',r.slice(0,idx)+p+r.slice(idx))(require);
