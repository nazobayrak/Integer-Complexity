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


const dPack=JSON.parse(fs.readFileSync('cert.json','utf8'));
let verifiedD=0,addD=0,prodD=0,pD=0,lastD=0n;
const initialD=new Set(proven),expectedD=new Set;
for(const [s,fsD] of dPack.primes){
 const p=BigInt(s),seen=new Set;let z=1n;
 if(p<=2n||expectedD.has(p))throw Error('duplicate/invalid prime '+s);
 expectedD.add(p);
 for(const [q0,e,w0] of fsD){const q=BigInt(q0),w=BigInt(w0);
 if(!proven.has(q)||seen.has(q)||q>=p||!Number.isInteger(e)||e<1||w<=1n||
    powmod(w,p-1n,p)!==1n||gcd(powmod(w,(p-1n)/q,p)-1n,p)!==1n)throw Error('invalid witness '+s);
 seen.add(q);z*=q**BigInt(e);}
 if(z!==p-1n)throw Error('incomplete factorization p-1 for '+s);
 if(!proven.has(p)){proven.add(p);pD++;}
}
const lowD=n=>fineLower(n,lower(n));
for(const [s,b,ff0] of dPack.rows){
 const n=BigInt(s),ff=fac5(ff0,n);
 if(n<=BigInt(S)||n<=lastD||n>=hminus||!Number.isInteger(b)||b<2||b>255)throw Error('row scope '+s);
 let cap=0n;for(let i=1;2*i<=b;i++)if(E[i]+E[b-i]>=n&&E[i]>cap)cap=E[i];
 if(cap>BigInt(S))throw Error('cap exceeds small table '+s);
 for(let a=1n;a<=cap&&2n*a<=n;a++){if(lowD(a)+lowD(n-a)<=b)throw Error('open addition '+[s,b,a]);addD++;}
 for(const a of divisors(ff))if(a>1n&&a*a<=n){if(lowD(a)+lowD(n/a)<=b)throw Error('open product '+[s,b,a]);prodD++;}
 maps.set(n,Math.max(lowD(n),b+1));verifiedD++;lastD=n;
}
const Ddv=divisors(hminusfac),Dlow=new Map(Ddv.map(n=>[n,lowD(n)]));
const UCcache=new Map([[1n,0]]);
function UC(n){
 if(n<=BigInt(S))return n===1n?0:C[Number(n)];
 if(UCcache.has(n))return UCcache.get(n);
 let x=n,best=Infinity;
 for(const m of [2n,3n]){let v=x,s=0;while(v>=m){s+=Number(m+v%m);v/=m;}best=Math.min(best,s+Number(v));}
 for(const a of Ddv)if(a>1n&&a*a<=n&&n%a===0n)best=Math.min(best,UC(a)+UC(n/a));
 UCcache.set(n,best);return best;
}
function transferD(u){
 let z=Dlow.get(u),cause=[String(u),z,0];
 for(const v of Ddv)if(v>u&&v%u===0n){const L=Dlow.get(v),c=UC(v/u);if(L-c>z){z=L-c;cause=[String(v),L,c];}}
 return [z,cause];
}
const localD=finered.filter(v=>v[4]+v[5]<=255).map(([a,b,,,x,y])=>{
 const i=BigInt(a),j=BigInt(b);return [a,b,x,y,lowD(i),lowD(j),transferD(i),transferD(j)];});
const dp=localD.filter(r=>r[4]+r[5]>255),dp2=localD.filter(r=>r[6][0]+r[7][0]>255);
const unresolvedD=localD.filter(r=>r[6][0]+r[7][0]<=255);
console.log(JSON.stringify({verifiedD,pD,addD,prodD,direct:dp.length,viaTransfer:dp2.length-dp.length,remaining:unresolvedD.length,cleared:dp2,firstOpen:unresolvedD.slice(0,8)}));
fs.writeFileSync('replayed-frontier.json',JSON.stringify({all:localD,cleared:dp2,remaining:unresolvedD}));


const dependencyD=unresolvedD.map(([s,t,x,y])=>{
 const n=BigInt(t),b=255-x,ff=hminusfac.map(([p,max])=>{let j=0;while(j<max&&n%(p**BigInt(j+1))===0n)j++;return [p,j];}).filter(r=>r[1]>0);
 if(ff.reduce((v,[p,e])=>v*p**BigInt(e),1n)!==n)throw Error('incomplete family factorization '+t);
 let cap=0n;for(let i=1;2*i<=b;i++)if(E[i]+E[b-i]>=n&&E[i]>cap)cap=E[i];
 if(cap>BigInt(S))throw Error('cap beyond small table');
 const A=[],P=[];for(let a=1n;a<=cap&&2n*a<=n;a++){if(lowD(a)+lowD(n-a)<=b)A.push([String(a),String(n-a),lowD(a),lowD(n-a)]);}
 const ds=divisors(ff).filter(a=>a>1n&&a*a<=n);for(const a of ds){if(lowD(a)+lowD(n/a)<=b)P.push([String(a),String(n/a),lowD(a),lowD(n/a)]);}
 return {s,n:t,b,cap:String(cap),totalProducts:ds.length,A,P};
});
console.log(JSON.stringify({familyNodes:dependencyD.length,detail:dependencyD.map(q=>[q.s,q.b,q.cap,q.A.length,q.P.length]),bottom:dependencyD.at(-1)}));
fs.writeFileSync('dependency-frontier.json',JSON.stringify(dependencyD));

`;
Function('require',r.slice(0,idx)+p+r.slice(idx))(require);
