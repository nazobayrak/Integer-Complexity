'use strict';
// Exact tests of the symmetric four-term almost-unit theorem and shape census.
const assert=(c,m)=>{if(!c)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const Q=(n,d=1n)=>{let g=gcd(n,d);return [n/g,d/g]};
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const one=[1n,1n],zero=[0n,1n],eq=(a,b)=>cmp(a,b)===0,sub=(a,b)=>plus(a,neg(b));
let grid=0,feasiblePrefixes=0,terminalHits=0,longHits=0,prefixTests=0;
for(let D=2n;D<=40n;D++)for(let b=1n;b<D;b++)for(let X=1n;X<D;X++){
 let beta=Q(b,D),x=Q(X,D),alpha=sub(one,times(x,beta)),y=sub(one,beta),C=div(one,plus(alpha,x));grid++;
 let v=one;
 for(let m=2;m<=25;m++){
   prefixTests++;
   let terminal=plus(times(x,v),times(beta,y));
   if(eq(terminal,one)){
     terminalHits++;assert(cmp(v,C)>0,'fixed point lower bound');assert(m%2===0,'parity');
     if(m>=4)longHits++;
     assert(m===2,'late renewal');
   }
   v=div(sub(one,times(x,v)),alpha);
   if(cmp(v,zero)<=0||cmp(v,one)>0)break;
   feasiblePrefixes++;
 }
}
// Exact forward forced-cofactor recursion on arbitrary symmetric A, no LSM.
let polynomials=0,forcedSteps=0,validProducts=0,firstUnitProducts=0,otherProducts=0;
for(let D=2n;D<=5n;D++)for(let a=1n;a<D;a++)for(let b=1n;b<D;b++)for(let x=1n;x<=D;x++)for(let y=1n;y<=D;y++)for(let s=1;s<=3;s++)for(let t=s+1;t<=7;t++){
 let A=[[0,Q(a,D)],[s,Q(x,D)],[t,Q(y,D)],[s+t,one]],B=[Q(b,D)];polynomials++;
 for(let j=1;j<=24;j++){
   let cross=zero;for(let [e,c] of A.slice(1))if(j>=e)cross=plus(cross,times(c,B[j-e]));
   let v=eq(cross,zero)?zero:div(sub(one,cross),A[0][1]);forcedSteps++;
   if(cmp(v,zero)<0||cmp(v,one)>0)break;B.push(v);
   if(!eq(v,one))continue;
   const H=Array.from({length:j+s+t+1},()=>zero);
   for(let [e,c] of A)for(let k=0;k<=j;k++)H[e+k]=plus(H[e+k],times(c,B[k]));
   if(H.slice(1).some(c=>!eq(c,zero)&&!eq(c,one)))continue;
   validProducts++;if(x===D)firstUnitProducts++;else otherProducts++;
   assert(H.every((c,k)=>k%s===0?!eq(c,zero):eq(c,zero)),'noninterval support');
   assert(t===2*s&&j===s&&x!==D,'classified binomial opponent');
 }
}
let constructed=0;
for(let D=2n;D<=20n;D++)for(let b=1n;b<D;b++)for(let s=1;s<=6;s++){
 let beta=Q(b,D),y=sub(one,beta),x=sub(one,times(beta,y)),alpha=sub(one,times(x,beta));
 let A=[alpha,x,y,one],B=[beta,one],H=Array.from({length:5},()=>zero);
 for(let i=0;i<4;i++)for(let j=0;j<2;j++)H[i+j]=plus(H[i+j],times(A[i],B[j]));
 assert(H.slice(1).every(c=>eq(c,one))&&eq(H[0],times(alpha,beta)),'constructed classification');constructed++;
}
function sh(p){function t(i){return '('+p.map((v,j)=>v===i?t(j):'').filter(Boolean).sort().join('')+')'}return p.map((v,i)=>v<0?t(i):'').filter(Boolean).sort().join('')}
let lists={};for(let n=3;n<=5;n++){let H=new Map();function rec(p){if(p.length===n){let k=sh(p);if(H.has(k))return;let I=[];for(let m=0;m<1<<n;m++)if(p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)))I.push(m);let u=Math.max(...p.map((v,i)=>v<0?I.filter(m=>m>>i&1).length:0));H.set(k,{shape:k,p,M:I.length,U:u,min:Math.max(3,1+Math.max(...p.map((_,i)=>{let h=1;for(let j=p[i];j>=0;j=p[j])h++;return h})))});return}for(let v=-1;v<p.length;v++)rec([...p,v])}rec([]);lists[n]=[...H.values()].sort((a,b)=>a.shape.localeCompare(b.shape))}
let census={};for(let [a,b] of [[3,5],[4,4]]){let counts={all:0,ordinaryCap:0,fullAntichain:0,mirrorFour:0,remaining:0},rows=[];for(let A of lists[a])for(let B of lists[b]){
 if(a===b&&A.shape.localeCompare(B.shape)>0)continue;counts.all++;
 if(A.p.every(x=>x<0)&&B.p.every(x=>x<0)){counts.fullAntichain++;continue;}
 let best=0;for(let m=A.min;m<=A.M;m++)for(let n=B.min;n<=B.M;n++){let p=Math.min(m-1,A.U+A.M-m),q=Math.min(n-1,B.U+B.M-n);best=Math.max(best,Math.min(Math.floor((m*n+p*q+1)/2),m*n-Math.max(m,n)+1));}
 if(best<=44){counts.ordinaryCap++;continue;}
 if(A.M<=4&&B.p.every(x=>x<0)||B.M<=4&&A.p.every(x=>x<0)){counts.mirrorFour++;continue;}
 counts.remaining++;rows.push([A.shape,B.shape,best]);
 }census[a+'+'+b]={counts,rows};
}
assert(census['3+5'].counts.remaining===53&&census['4+4'].counts.remaining===32,'census');
const out={grid,feasiblePrefixes,terminalHits,longHits,prefixTests,polynomials,forcedSteps,validProducts,firstUnitProducts,otherProducts,constructed,census};
if(typeof module!=='undefined')console.log(JSON.stringify(out));
