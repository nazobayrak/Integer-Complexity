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


const newly=[343,625].map(m=>{
 const f='m'+m+'.txt', raw=fs.readFileSync(f), h=require('node:crypto').createHash('sha256').update(raw).digest('hex');
 const z=raw.toString().trim().split('\n').map(l=>l.trim().split(/\s+/).map(BigInt));
 if(z.length!==256||z.some(a=>a.length!==m))throw Error('bad added table');
 for(let b=0;b<=255;b++)for(let r=0;r<m;r++)if((z[b][r]!==0n&&z[b][r]%BigInt(m)!==BigInt(r))||(b>0&&z[b][r]<z[b-1][r]))throw Error('bad added shape '+m);
 return [m,z,h];
});
const xtra=n=>fineLower(n,lowD(n),newly);
const digcache=new Map, k3=[1n],k5=[1n],k4=[1n],k7=[1n],k8=[1n];
for(let i=1;i<=800;i++){k3.push(k3.at(-1)*3n);if(i<=20){k5.push(k5.at(-1)*125n);k4.push(k4.at(-1)*64n);k7.push(k7.at(-1)*343n);k8.push(k8.at(-1)*512n);}}
const dv=n=>{let c=0;for(;n>0n;n/=3n)c+=Number(n%3n);return c;};
const mca=new Map;
function md(u,v,w){
 const z=u+':'+v+':'+w;if(mca.has(z))return mca.get(z);let a=dv(2n**BigInt(u)*5n**BigInt(v)*7n**BigInt(w));
 if(u)a=Math.max(a,md(u-1,v,w));if(v)a=Math.max(a,md(u,v-1,w));if(w)a=Math.max(a,md(u,v,w-1));mca.set(z,a);return a;
}
function dgcan(n,b){
 // Bounded fast path, only for trial defect <= 7, so every count is <=70.
 const n3=n**3n;
 if(b>=7&&k3[b-7]>n3)return true;
 const key=n+'@'+b;if(digcache.has(key))return digcache.get(key);
 const d=dv(n),ok=(c,p,q=1n)=>b>=c?k3[b-c]*p>=n3*q:p>=k3[c-b]*n3*q;
 let yes=false;
 outer:for(let u=0;2*u<=b;u++){const up=8n**BigInt(u);if(!ok(2*u,up))break;
 for(let v=0;2*u+5*v<=b;v++){const vp=up*125n**BigInt(v),V=2*u+5*v;if(!ok(V,vp))break;
 for(let w=0;V+6*w<=b;w++){const wp=vp*343n**BigInt(w),W=V+6*w;if(!ok(W,wp))break;
 let a=0,cap=md(u,v,w);while(cap<d){cap*=2;a++;}
 if(a<=20&&a<b&&ok(W+a,wp*k8[a],k7[a])){yes=true;break outer;}
 // If a>20, conservatively keep the trial, independent of true number size.
 if(a>20){yes=true;break outer;}
 }}}
 digcache.set(key,yes);return yes;
}
function fullD(n){let b=xtra(n);while(n>BigInt(S)&&b<=255&&!dgcan(n,b))b++;return b;}
const O1730=79031475613256042784041249793633248n;
const F1730=fac5([['2',5],['10478826949496471',1],['235687985383986809',1]],O1730);
function screen1730(n,b,ff,lb){
 let cap=0n;for(let i=1;2*i<=b;i++)if(E[i]+E[b-i]>=n&&E[i]>cap)cap=E[i];
 if(cap>BigInt(S))throw Error('cap too large');
 const A=[],P=[];
 for(let a=1n;a<=cap&&a*2n<=n;a++)if(lb(a)+lb(n-a)<=b)A.push([String(a),String(n-a),lb(a),lb(n-a)]);
 for(const a of divisors(ff))if(a>1n&&a*a<=n&&lb(a)+lb(n/a)<=b)P.push([String(a),String(n/a),lb(a),lb(n/a)]);
 return {A,P,cap:String(cap)};
}
function n1730fam(lb){return unresolvedD.map(([s,t,x])=>{const n=BigInt(t),ff=hminusfac.map(([p,e])=>{let j=0;while(j<e&&n%p**BigInt(j+1)===0n)j++;return [p,j];}).filter(v=>v[1]);return [s,t,255-x,screen1730(n,255-x,ff,lb)];});}
const topoPre=unresolvedD.filter(([a,b])=>fullD(BigInt(a))+fullD(BigInt(b))<=255);
const baseN1730=screen1730(O1730,223,F1730,lowD),xN1730=screen1730(O1730,223,F1730,xtra),allN1730=screen1730(O1730,223,F1730,fullD);
const preD1730=n1730fam(fullD);
console.log(JSON.stringify({newly:newly.map(([m,,h])=>[m,h]),baseN1730,xN1730,allN1730,outer:topoPre.length,addBefore:dependencyD.reduce((a,b)=>a+b.A.length,0),addAfter:preD1730.reduce((a,b)=>a+b[3].A.length,0)}));
fs.writeFileSync('screen1730.json',JSON.stringify({newly:newly.map(([m,,h])=>[m,h]),baseN1730,xN1730,allN1730,outer:topoPre,preD1730}));


const expectedExtra=[[343,'fc0fef007f531948f54942821f4351288a752506a42fa62846e75cc948fd3228'],[625,'fc3ccfc8b856cfaf4b023ebe5c8b096542f0bc2ebf850783ca39d97fed48ad08']];
if(JSON.stringify(newly.map(([m,,h])=>[m,h]))!==JSON.stringify(expectedExtra))throw Error('added table byte mismatch');
const pro=fs.readFileSync('m125.txt','utf8').trim().split('\n').map(l=>l.trim().split(/\s+/).map(BigInt)), sub=newly[1][1];
for(let b=0;b<=255;b++)for(let r=0;r<125;r++){let v=0n;for(let j=r;j<625;j+=125)if(sub[b][j]>v)v=sub[b][j];if(v!==pro[b][r])throw Error('625/125 projection bad');}
const certExtra=JSON.parse(fs.readFileSync('delta1730.json','utf8'));
let freshX=0,lastX=0n,addX=0,prodX=0;
for(const [s,fac] of certExtra.primes){
 const p=BigInt(s),seen=new Set;let z=1n;
 if(proven.has(p)||p<=2n)throw Error('duplicate prime '+s);
 for(const [q0,e,w0] of fac){const q=BigInt(q0),w=BigInt(w0);
 if(q>=p||!proven.has(q)||seen.has(q)||!Number.isInteger(e)||e<1||
    powmod(w,p-1n,p)!==1n||gcd(powmod(w,(p-1n)/q,p)-1n,p)!==1n)throw Error('invalid witness '+s);
 seen.add(q);z*=q**BigInt(e);}
 if(z!==p-1n)throw Error('incomplete prime factors '+s);
 proven.add(p);freshX++;
}
for(const [s,b,fs0] of certExtra.rows){
 const n=BigInt(s),ff=fac5(fs0,n);
 if(n<=lastX||n<=BigInt(S)||n>=hminus||!Number.isInteger(b)||b<2||b>255)throw Error('delta scope '+s);
 const r=screen1730(n,b,ff,fullD);
 if(r.A.length||r.P.length)throw Error(JSON.stringify({s,b,...r}));
 addX+=Number(r.cap);prodX+=divisors(ff).filter(a=>a>1n&&a*a<=n).length;
 maps.set(n,Math.max(fullD(n),b+1));lastX=n;
}
const nZ1730=632251804906048342272329998349065997n;
const ss=fullD(nZ1730-1n),zz=fullD(nZ1730),ee=fullD(2n*nZ1730);
const familyX=n1730fam(fullD);
const outstandingX=topoPre.filter(([a,b])=>fullD(BigInt(a))+fullD(BigInt(b))<=255);
const dischargedX=topoPre.filter(([a,b])=>fullD(BigInt(a))+fullD(BigInt(b))>255);
const rX={certRows:certExtra.rows.length,freshX,addX,prodX,Cchild:ss,Cbottom:zz,CtwiceBottom:ee,remaining:outstandingX.map(([a])=>a),discharged:dischargedX.map(([a])=>a),familyX};
console.log(JSON.stringify({...rX,familyX:undefined,openA:familyX.reduce((x,y)=>x+y[3].A.length,0)}));
fs.writeFileSync('next-frontier.json',JSON.stringify(rX));

// Higher-cutoff screen. Derive the finite atom alphabet using the exact small root recurrence.
const C16=[0,1];for(let i=2;i<=16;i++){let v=i;for(let j=1;2*j<=i;j++)v=Math.min(v,C16[j]+C16[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)v=Math.min(v,C16[j]+C16[i/j]);C16.push(v);}
const at16=[];for(let i=2;i<=16;i++)if(i!==3&&!Array.from({length:i-1},(_,j)=>j+2).some(p=>p*p<=i&&i%p===0&&C16[p]+C16[i/p]===C16[i]))at16.push(i);
if(at16.join(',')!=='2,5,7,11,13')throw Error('atom alphabet');
const by16=new Map, dc16=new Map,p16=[],p17=[];
for(let j=0;j<=20;j++){p16.push(16n**BigInt(3*j));p17.push(17n**BigInt(3*j));}
function m16(count,x){const k=count.join(',');if(by16.has(k))return by16.get(k);
 let ans=dv(x);
 for(let j=0;j<count.length;j++)if(count[j]){count[j]--;ans=Math.max(ans,m16(count,x/BigInt(at16[j])));count[j]++;}by16.set(k,ans);return ans;
}
function d16can(n,b){
 const n3=n**3n;if(b>=7&&k3[b-7]>n3)return true;
 const K=n+'@'+b;if(dc16.has(K))return dc16.get(K);
 const digits=dv(n),c=at16.map(()=>0),ok=(i,p,q=1n)=>b>=i?k3[b-i]*p>=n3*q:p>=k3[i-b]*n3*q;
 function rec(i,paid,x,x3){
  if(i===at16.length){let a=0,M=m16(c,x);while(M<digits){a++;M*=2;}if(a>20)return true;
   return a<b&&ok(paid+a,x3*p17[a],p16[a]);}
  const p=BigInt(at16[i]),p3=p**3n,D=C16[at16[i]];
  for(let j=0;paid<=b&&ok(paid,x3);j++,paid+=D,x*=p,x3*=p3){c[i]=j;if(rec(i+1,paid,x,x3))return true;}
  c[i]=0;return false;
 }
 const pass=rec(0,0,1n,1n);dc16.set(K,pass);return pass;
}
function fullZ(n){let b=fullD(n);while(n>BigInt(S)&&b<=255&&!d16can(n,b))b++;return b;}


// Higher-cutoff screen. Derive the finite atom alphabet using the exact small root recurrence.
const C45=[0,1];for(let i=2;i<=45;i++){let v=i;for(let j=1;2*j<=i;j++)v=Math.min(v,C45[j]+C45[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)v=Math.min(v,C45[j]+C45[i/j]);C45.push(v);}
const at45=[];for(let i=2;i<=45;i++)if(i!==3&&!Array.from({length:i-1},(_,j)=>j+2).some(p=>p*p<=i&&i%p===0&&C45[p]+C45[i/p]===C45[i]))at45.push(i);
if(at45.join(',')!=='2,5,7,11,13,17,19,23,29,31,37,41,43')throw Error('atom alphabet');
const by45=new Map, dc45=new Map,p45=[],p46=[];
for(let j=0;j<=20;j++){p45.push(45n**BigInt(3*j));p46.push(46n**BigInt(3*j));}
function m45(count,x){const k=count.join(',');if(by45.has(k))return by45.get(k);
 let ans=dv(x);
 for(let j=0;j<count.length;j++)if(count[j]){count[j]--;ans=Math.max(ans,m45(count,x/BigInt(at45[j])));count[j]++;}by45.set(k,ans);return ans;
}
function d45can(n,b){
 const n3=n**3n;if(b>=7&&k3[b-7]>n3)return true;
 const K=n+'@'+b;if(dc45.has(K))return dc45.get(K);
 const digits=dv(n),c=at45.map(()=>0),ok=(i,p,q=1n)=>b>=i?k3[b-i]*p>=n3*q:p>=k3[i-b]*n3*q;
 function rec(i,paid,x,x3){
  if(i===at45.length){let a=0,M=m45(c,x);while(M<digits){a++;M*=2;}if(a>20)return true;
   return a<b&&ok(paid+a,x3*p46[a],p45[a]);}
  const p=BigInt(at45[i]),p3=p**3n,D=C45[at45[i]];
  for(let j=0;paid<=b&&ok(paid,x3);j++,paid+=D,x*=p,x3*=p3){c[i]=j;if(rec(i+1,paid,x,x3))return true;}
  c[i]=0;return false;
 }
 const pass=rec(0,0,1n,1n);dc45.set(K,pass);return pass;
}
function fullW(n){let b=fullZ(n);while(n>BigInt(S)&&b<=255&&!d45can(n,b))b++;return b;}

const rootsZ=JSON.parse(fs.readFileSync('roots-primes.json','utf8'));
let independently=0, chkZ=new Set([2n]);
for(const [s,fac] of rootsZ.primes){
 const p=BigInt(s),seen=new Set;let z=1n;
 if(chkZ.has(p)||p<=2n)throw Error('duplicate prime '+s);
 for(const [q0,e,w0] of fac){const q=BigInt(q0),w=BigInt(w0);
 if(q>=p||!chkZ.has(q)||seen.has(q)||!Number.isInteger(e)||e<1||
    powmod(w,p-1n,p)!==1n||gcd(powmod(w,(p-1n)/q,p)-1n,p)!==1n)throw Error('invalid witness '+s);
 seen.add(q);z*=q**BigInt(e);}
 if(z!==p-1n)throw Error('incomplete prime factors '+s);
 chkZ.add(p);proven.add(p);independently++;
}
const outZ=[];
let localZ;

for(const [n0,b] of [
 ['5690266244154435080450969985141593971',236],
 ['1896755414718145026816989995047197990',234]]){
 const n=BigInt(n0);
 const f0=n%2n?[[ '629293958889809509',1],['9042302351341673719',1]]:rootsZ.roots[n0];
 if(n%2n===0n&&f0.some(p=>!chkZ.has(BigInt(p[0]))))throw Error('unverified independent factors');
 const ff=fac5(f0,n);
 const pre=screen1730(n,b,ff,fullD),post=screen1730(n,b,ff,fullZ);
 if(n%2n){if(post.A.length||post.P.length)throw Error('S40 child still open');maps.set(n,b+1);}
 const after45=n%2n?post:screen1730(n,b,ff,fullW);outZ.push({after45,n:n0,b,log:dlogStub(n),countDivisors:divisors(ff).filter(a=>a>1n&&a*a<=n).length,pre,post});
}
function dlogStub(n){let b=0;while(k3[b]<n**3n)b++;return b;}

const deltaZ=JSON.parse(fs.readFileSync('delta-next.json','utf8'));
if(deltaZ.primes.length)throw Error('unexpected prime material');
let lastZ=0n, addsZ=0, productsZ=0;
for(const [s,b,f] of deltaZ.rows){
 const n=BigInt(s),ff=fac5(f,n);
 if(n<=lastZ||n<=BigInt(S)||n>=hminus||!Number.isInteger(b)||b<2||b>255)throw Error('delta-next scope '+s);
 const rr=screen1730(n,b,ff,fullZ);
 if(rr.A.length||rr.P.length)throw Error(JSON.stringify({s,b,...rr}));
 addsZ+=Number(rr.cap);productsZ+=divisors(ff).filter(a=>a>1n&&a*a<=n).length;
 maps.set(n,Math.max(fullZ(n),b+1));lastZ=n;
}

const nOpen=1896755414718145026816989995047197990n;
localZ=screen1730(nOpen,234,fac5(rootsZ.roots[String(nOpen)],nOpen),fullW);

const thirdZ=JSON.parse(fs.readFileSync('delta-cut45.json','utf8'));
if(thirdZ.primes.length)throw Error('unexpected additional prime material');
let lastW=0n, addsW=0,prodsW=0;
for(const [s,b,f] of thirdZ.rows){
 const n=BigInt(s),ff=fac5(f,n);
 if(n<=lastW||n<=BigInt(S)||n>=hminus||!Number.isInteger(b)||b<2||b>255)throw Error('delta45 scope '+s);
 const rr=screen1730(n,b,ff,fullW);
 if(rr.A.length||rr.P.length)throw Error(JSON.stringify({s,b,...rr}));
 addsW+=Number(rr.cap);prodsW+=divisors(ff).filter(a=>a>1n&&a*a<=n).length;
 maps.set(n,Math.max(fullW(n),b+1));lastW=n;
}
const inheritedPost=n1730fam(fullW).filter(([d,t,b,r])=>fullW(BigInt(t))<=b&&!r.A.length&&!r.P.length);
const quotientZ=[];
for(const [d,t,x] of [...unresolvedD].reverse()){
 const n=BigInt(t),b=255-x,ff=hminusfac.map(([p,e])=>{let j=0;while(j<e&&n%p**BigInt(j+1)===0n)j++;return [p,j];}).filter(v=>v[1]);
 if(fullW(n)>b)continue;
 const rr=screen1730(n,b,ff,fullW);
 if(!rr.A.length&&!rr.P.length){maps.set(n,b+1);quotientZ.push([d,t,b+1]);}
}
if(fullW(nOpen)!==235)throw Error('expected local closure');
const famZ=n1730fam(fullW);
const pairsZ=topoPre.filter(([a,b])=>fullW(BigInt(a))+fullW(BigInt(b))<=255);
const out1830={independently,newRows:deltaZ.rows.length,addsZ,productsZ,localZ,thirdRows:thirdZ.rows.length,addsW,prodsW,quotientZ,gapChild:fullW(nOpen),rows:outZ,remaining:pairsZ.map(a=>a[0]),openAdds:famZ.reduce((x,y)=>x+y[3].A.length,0),fam:famZ};
console.log(JSON.stringify(out1830));
fs.writeFileSync('next-1830-complete.json',JSON.stringify(out1830)+'\n');

const s42=[["3",[[2,1,2]]],["19",[[2,1,2],[3,2,2]]],["7",[[2,1,3],[3,1,2]]],["5",[[2,2,2]]],["41",[[2,3,3],[5,1,2]]],["83",[[2,1,2],[41,1,2]]],["167",[[2,1,5],[83,1,2]]],["457",[[2,3,5],[3,1,3],[19,1,2]]],["13",[[2,2,2],[3,1,2]]],["11",[[2,1,2],[5,1,2]]],["23",[[2,1,5],[11,1,2]]],["47",[[2,1,5],[23,1,2]]],["1223",[[2,1,5],[13,1,2],[47,1,2]]],["38377",[[2,3,5],[3,2,2],[13,1,2],[41,1,2]]],["37",[[2,2,2],[3,2,2]]],["113",[[2,4,3],[7,1,2]]],["1583",[[2,1,5],[7,1,2],[113,1,2]]],["17",[[2,4,3]]],["29",[[2,2,2],[7,1,2]]],["59",[[2,1,2],[29,1,2]]],["1063",[[2,1,3],[3,2,2],[59,1,2]]],["137",[[2,3,3],[17,1,2]]],["214817",[[2,5,3],[7,2,2],[137,1,2]]],["206224321",[[2,6,11],[3,1,3],[5,1,2],[214817,1,2]]],["7453359409583",[[2,1,5],[17,1,2],[1063,1,2],[206224321,1,2]]],["39289564258081730371",[[2,1,2],[3,2,2],[5,1,2],[37,1,2],[1583,1,2],[7453359409583,1,2]]],["3940627592904733435215353175305813",[[2,2,2],[7,1,2],[167,1,2],[457,1,2],[1223,1,2],[38377,1,2],["39289564258081730371",1,2]]]];
const seed42=new Set([2n]);
for(const [p0,rows] of s42){const p=BigInt(p0);let P=1n;const seen=new Set;for(const [q0,e,w0] of rows){const q=BigInt(q0),w=BigInt(w0);if(q>=p||seen.has(q)||!seed42.has(q)||powmod(w,p-1n,p)!==1n||gcd(powmod(w,(p-1n)/q,p)-1n,p)!==1n||!Number.isInteger(e)||e<1)throw Error('bad S42 proof '+p);seen.add(q);P*=q**BigInt(e);}if(P!==p-1n||seed42.has(p))throw Error('bad S42 product');seed42.add(p);proven.add(p);}
const n42=5690266244154435080450969985141593972n,f42=fac5([['2',2],['19',2],['3940627592904733435215353175305813',1]],n42);

const proof1930=JSON.parse(fs.readFileSync('delta-second.json','utf8'));
let prevP=2n,Pchecked=0;
for(const [n,f] of proof1930.primes){
 const p=BigInt(n),seen=new Set;let z=1n;
 if(p<=prevP)throw Error('unordered primes');
 for(const [q0,e,w0] of f){const q=BigInt(q0),w=BigInt(w0);
  if(q>=p||!proven.has(q)||seen.has(q)||!Number.isInteger(e)||e<1||powmod(w,p-1n,p)!==1n||gcd(powmod(w,(p-1n)/q,p)-1n,p)!==1n)throw Error('invalid prime '+p);
  seen.add(q);z*=q**BigInt(e);
 }
 if(z!==p-1n)throw Error('incomplete prime '+p);
 proven.add(p);prevP=p;Pchecked++;
}
let prevN=0n,rows1930=0,add1930=0,prod1930=0;
for(const [s,b,ff] of proof1930.rows){
 const n=BigInt(s);
 if(n<=prevN||n<=BigInt(S)||n>=hminus||!Number.isInteger(b)||b<2||b>255)throw Error('out of scope '+n);
 const f=fac5(ff,n),u=screen1730(n,b,f,fullW);
 if(u.A.length||u.P.length)throw Error(JSON.stringify({s,b,u}));
 rows1930++;add1930+=Number(u.cap);prod1930+=divisors(f).filter(a=>a>1n&&a*a<=n).length;
 maps.set(n,Math.max(fullW(n),b+1));prevN=n;
}
const checkedRoot=[];
for(const [s,b,ff] of proof1930.roots){
 const n=BigInt(s),f=fac5(ff,n),o=screen1730(n,b,f,fullW);
 if(!o.A.length&&!o.P.length)maps.set(n,Math.max(fullW(n),b+1));
 checkedRoot.push({n:s,b,bound:fullW(n),f:ff,o});
}
const disp=[];
for(const [d,t,x] of [...unresolvedD].reverse()){
 const n=BigInt(t),b=255-x,ff=hminusfac.map(([p,e])=>{let j=0;while(j<e&&n%p**BigInt(j+1)===0n)j++;return [p,j];}).filter(v=>v[1]);
 if(fullW(n)>b)continue;
 const rr=screen1730(n,b,ff,fullW);
 if(!rr.A.length&&!rr.P.length){maps.set(n,b+1);disp.push([d,t,b+1]);}
}
const next=n1730fam(fullW),remain=topoPre.filter(([a,b])=>fullW(BigInt(a))+fullW(BigInt(b))<=255);
const rs={Pchecked,rows1930,add1930,prod1930,checkedRoot,disp,remaining:remain.map(x=>x[0]),openA:next.reduce((a,b)=>a+b[3].A.length,0),next};
fs.writeFileSync('frontier-second.json',JSON.stringify(rs)+'\n');console.log(JSON.stringify({...rs,next:undefined}));

`;
Function('require',r.slice(0,idx)+p+r.slice(idx))(require);
