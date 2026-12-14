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
const fHash=p=>require('node:crypto').createHash('sha256').update(fs.readFileSync(p)).digest('hex');
if(fHash('m512.txt')!=='87efb7d2c549a45d89abecf395cbba47d9efd829e164043c5b16074404606371'||fHash('m729.txt')!=='adeb33ecd75e98fc380afbf141137207c750259a7f68e7683afe5accb301f5c3')throw Error('wrong fine table bytes');
const fine=[[512,128],[729,243]].map(([M,m])=>{
 const tab=fs.readFileSync('m'+M+'.txt','utf8').trim().split('\n').map(x=>x.trim().split(' ').map(BigInt));
 const coarse=fs.readFileSync('m'+m+'.txt','utf8').trim().split('\n').map(x=>x.trim().split(' ').map(BigInt));
 if(tab.length!==400||coarse.length!==256||tab.some(r=>r.length!==M))throw Error('new table shape');
 for(let j=0;j<=255;j++)for(let r=0;r<m;r++){let v=0n;for(let s=r;s<M;s+=m)if(tab[j][s]>v)v=tab[j][s];if(v!==coarse[j][r])throw Error('projection');}
 return [M,tab];
});
function fineLower(n,l,ff=fine){
 for(const [m,d] of ff){const r=Number(n%BigInt(m));while(l<=255&&d[l][r]<n)l++;}
 return l;
}
for(const item of fine){const single=hmview.P.filter(([a,b,x,y])=>fineLower(BigInt(a),x,[item])+fineLower(BigInt(b),y,[item])>255);console.log(JSON.stringify({single:item[0],excluded:single.length}));}
const finered=hmview.P.map(([a,b,x,y])=>[a,b,x,y,fineLower(BigInt(a),x),fineLower(BigInt(b),y)]);
const outFine=finered.filter(a=>a[4]+a[5]>255);
if(finered.length!==114||outFine.length!==28)throw Error('fine frontier changed');
console.log(JSON.stringify({count:finered.length,stronger:finered.filter(a=>a[4]>a[2]||a[5]>a[3]).length,excluded:outFine,remaining:finered.length-outFine.length}));

const G2P=Object.fromEntries([128,243].map(m=>{
 const r=fs.readFileSync('../t'+m+'.txt','utf8').trim().split('\n').map(l=>l.trim().split(' ').map(BigInt));
 if(r.length!==800||r.some(a=>a.length!==m))throw Error('gap shape');
 const base=fs.readFileSync('m'+m+'.txt','utf8').trim().split('\n').map(l=>l.trim().split(' ').map(BigInt));
 for(let b=0;b<=255;b++)for(let j=0;j<m;j++)if(r[b][j]!==base[b][j])throw Error('first rank mismatch');
 return [m,r];
}));
function gapLower(n,b,mods){while(b<=255&&mods.some(m=>{const a=G2P[m],r=Number(n%BigInt(m));return n>a[b][r]||n<a[b][r]&&n>a[b+400][r];}))b++;return b;}
const p2p=finered.filter(a=>a[4]+a[5]<=255),el2p=[];
for(const [a,b,,,x,y] of p2p){const costs=[128,243].map(m=>gapLower(BigInt(a),x,[m])+gapLower(BigInt(b),y,[m]));const newx=gapLower(BigInt(a),x,[128,243]),newy=gapLower(BigInt(b),y,[128,243]);if(newx+newy>255)el2p.push({a,b,x,y,newx,newy,costs});}
console.log(JSON.stringify({frontierStart:p2p.length,frontierEnd:p2p.length-el2p.length,el2p}));

`;
Function('require',r.slice(0,idx)+p+r.slice(idx))(require);
