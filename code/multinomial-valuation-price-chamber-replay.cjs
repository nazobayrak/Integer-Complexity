'use strict';
// Grouped multinomial finite-precision inverse and price-cell matched controls.
{
// Signed tropical leading-digit and unit-trinomial carry-strip controls.
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assertion')};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},pow=(p,h)=>BigInt(p)**BigInt(h),mod=(x,m)=>(x%m+m)%m;
function val(x,p){if(!x)return Infinity;let q=BigInt(p),v=0;while(x%q===0n){x/=q;v++;}return v;}
function eg(a,b){if(!b)return[a,1n,0n];let[g,x,y]=eg(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){let[g,x]=eg(a,m);assert(g===1n);return mod(x,m);}
function bin(j,l){if(l<0||l>j)return 0n;let v=1n;for(let i=1;i<=l;i++)v=v*BigInt(j-i+1)/BigInt(i);return v;}
function sparseInverse(F,u,v,p,a,b){let M=pow(p,a+b),I=inv(u,M),z=new Map([[0,v]]),out=new Map(z);for(let j=1;j<a+b;j++){let n=new Map;for(let[x,w]of z)for(let[y,c]of F){let e=x+y,r=mod((n.get(e)||0n)-w*c*I,M);if(r)n.set(e,r);else n.delete(e);}z=n;for(let[x,w]of z){let r=mod((out.get(x)||0n)+w,M);if(r)out.set(x,r);else out.delete(x);}if(!z.size)break;}return out;}
let S={fixtures:0,countVectors:0,weightedCandidates:0,groups:0,firstPriceNonzero:0,groupedMinNonzero:0,groupedStrictGain:0,precisionChecks:0,laterGain:0,forbidden:0,certifiedAbsent:0,normalizedComparisons:0,carryTerms:0};
let seed=420123;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;}
function unit(p,max){let z=1n+BigInt(rnd(Number(max)));while(z%BigInt(p)===0n)z--;return z;}
function multinomial(n){let t=0,c=1n;for(let x of n){c*=bin(t+x,x);t+=x;}return c;}
for(let test=0;test<700;test++){
let p=[2,3,5][rnd(3)],h=2+rnd(5),k=1+rnd(2*h),cap=h+k,r=2+rnd(3),a=[],f=[],d=[],P=BigInt(p),M=pow(p,cap);while(a.length<r){let x=1+rnd(9);if(!a.includes(x))a.push(x);}
for(let i=0;i<r;i++){let z=Math.ceil(h/3)+rnd(h-Math.ceil(h/3)+1);f.push(z);d.push(unit(p,pow(p,h-z)));}let u=unit(p,pow(p,h)-1n),v=unit(p,pow(p,k)-1n),F=a.map((x,i)=>[x,pow(p,f[i])*d[i]]),G=sparseInverse(F,u,v,p,h,k),invU=inv(u,M),groups=new Map;
let N=3*(2+1); // normalized lower price 1/3, k/h <= 2: finite candidate vectors with length <=9.
// Actual inverse may be higher precision but any price below h+k satisfies this candidate bound.
function rec(n,used){if(n.length===r){S.countVectors++;let price=n.reduce((z,x,i)=>z+x*f[i],0),L=n.reduce((z,x)=>z+x,0),y=n.reduce((z,x,i)=>z+x*a[i],0);if(price>=cap)return;S.weightedCandidates++;let coef=multinomial(n),carry=val(coef,p),nu=price+carry;if(carry)S.carryTerms++;let eta=mod(v*mod((-invU)**BigInt(L),M)*(coef/pow(p,carry))*n.reduce((z,x,i)=>mod(z*d[i]**BigInt(x),M),1n),M);if(!groups.has(y))groups.set(y,[]);groups.get(y).push({price,nu,eta,carry});return;}for(let j=0;j<=N-used;j++)rec([...n,j],used+j)}
rec([],0);S.fixtures++;for(let [y,A]of groups){S.groups++;let W=Math.min(...A.map(a=>a.price)),nu=Math.min(...A.map(a=>a.nu)),old=mod(A.filter(x=>x.price===W&&x.carry===0).reduce((s,x)=>s+x.eta,0n),P),z=G.get(y)||0n;if(old)S.firstPriceNonzero++;if(nu>=cap){assert(z===0n,'all terms vanish');continue;}let top=mod(A.filter(x=>x.nu===nu).reduce((s,x)=>s+x.eta,0n),P);if(top){S.groupedMinNonzero++;if(!old)S.groupedStrictGain++;assert(val(z,p)===nu,'min');}else if(old)throw Error('old digit nonzero lost');
let earlier=false;for(let mm=1;mm<=3;mm++){let m=Math.min(mm,cap-nu),q=pow(p,m),res=0n;for(let x of A){let delta=x.nu-nu;
 // Compare normalized affine forms using exact common denominator h.
 assert((BigInt(delta)<BigInt(m))===(BigInt(x.nu)-BigInt(nu)<BigInt(m)));S.normalizedComparisons++;
 if(delta<m)res=mod(res+x.eta*pow(p,delta),q);}
assert(mod(z/pow(p,nu),q)===res,'layer');S.precisionChecks++;if(res){let w=nu+val(res,p);assert(val(z,p)===w);if(!earlier&&mm>1)S.laterGain++;if(w>k&&!earlier)S.forbidden++;earlier=true;}else if(nu+m===cap){assert(!z);S.certifiedAbsent++;}}
}for(let [y,z]of G)assert(groups.has(y),'candidate bound insufficient');}
if(JSON.stringify(S)!=="{\"fixtures\":700,\"countVectors\":224455,\"weightedCandidates\":15506,\"groups\":10006,\"firstPriceNonzero\":8183,\"groupedMinNonzero\":9189,\"groupedStrictGain\":1006,\"precisionChecks\":28287,\"laterGain\":128,\"forbidden\":4349,\"certifiedAbsent\":243,\"normalizedComparisons\":44616,\"carryTerms\":4242}")throw Error('grouped inverse count mismatch');console.log(JSON.stringify(S));
}
{
// Signed tropical leading-digit and unit-trinomial carry-strip controls.
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assertion')};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},pow=(p,h)=>BigInt(p)**BigInt(h),mod=(x,m)=>(x%m+m)%m;
function val(x,p){if(!x)return Infinity;let q=BigInt(p),v=0;while(x%q===0n){x/=q;v++;}return v;}
function eg(a,b){if(!b)return[a,1n,0n];let[g,x,y]=eg(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){let[g,x]=eg(a,m);assert(g===1n);return mod(x,m);}
function bin(j,l){if(l<0||l>j)return 0n;let v=1n;for(let i=1;i<=l;i++)v=v*BigInt(j-i+1)/BigInt(i);return v;}
function sparseInverse(F,u,v,p,a,b){let M=pow(p,a+b),I=inv(u,M),z=new Map([[0,v]]),out=new Map(z);for(let j=1;j<a+b;j++){let n=new Map;for(let[x,w]of z)for(let[y,c]of F){let e=x+y,r=mod((n.get(e)||0n)-w*c*I,M);if(r)n.set(e,r);else n.delete(e);}z=n;for(let[x,w]of z){let r=mod((out.get(x)||0n)+w,M);if(r)out.set(x,r);else out.delete(x);}if(!z.size)break;}return out;}
function cells(){
let states=0,repeat=0,compare=0,changed=0,cells=new Map,seed=351;const rnd=n=>{seed=(Math.imul(seed,1103515245)+12345)>>>0;return(seed>>>8)%n};
let counts=[];for(let i=0;i<=9;i++)for(let j=0;j<=9-i;j++){let N=i+j,M=bin(N,i);counts.push({n:[i,j],y:i+3*j,lambda:val(M,3),M});}
for(let t=0;t<3000;t++){let h=2+rnd(12),k=1+rnd(2*h),f=[Math.ceil(h/3)+rnd(h-Math.ceil(h/3)+1),Math.ceil(h/3)+rnd(h-Math.ceil(h/3)+1)],P=3n,u=1n,v=2n,d=[1n,2n],F=[[1,pow(3,f[0])*d[0]],[3,pow(3,f[1])*d[1]]],G=sparseInverse(F,u,v,3,h,k),key=[],trace=[];
let groups=new Map;for(let n of counts){if(!groups.has(n.y))groups.set(n.y,[]);let price=n.n[0]*f[0]+n.n[1]*f[1]+n.lambda;groups.get(n.y).push({...n,price});}
for(let [y,N]of [...groups].sort((a,b)=>a[0]-b[0])){let mu=Math.min(...N.map(z=>z.price)),mins=N.filter(z=>z.price===mu);if(mu>=h+k){key.push('X');trace.push('0');assert(!G.get(y));continue;}
let m=Math.min(3,h+k-mu),sign=Math.sign(mu-k);let sig=N.map(z=>{let delta=(z.n[0]-mins[0].n[0])*f[0]+(z.n[1]-mins[0].n[1])*f[1]+z.lambda-mins[0].lambda;assert(delta===z.price-mu);compare++;return Math.min(m,delta);}).join(',');key.push([m,sign,sig].join(':'));trace.push(String(mod((G.get(y)||0n)/pow(3,mu),pow(3,m))));}
let s=key.join(';'),p=[h,k,...f].join(',');if(cells.has(s)){let old=cells.get(s);assert(old.trace===trace.join(','),'cell residue invariance');repeat++;if(old.param!==p)changed++;}else cells.set(s,{trace:trace.join(','),param:p});states++;}
return{states,distinct:cells.size,repeat,changed,compare};}
let z=cells();if(JSON.stringify(z)!=="{\"states\":3000,\"distinct\":731,\"repeat\":2269,\"changed\":1504,\"compare\":45884}")throw Error('cell count mismatch');console.log(JSON.stringify(z));
}
