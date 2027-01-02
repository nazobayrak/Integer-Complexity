'use strict';
// §215: primitive projective return window factor and adjacent-edge catalogue.
const catalogue=typeof require==='function'?require('./rank-seven-essential-slope-catalogue.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
function inverse(P,n,p){let R=[1];for(let j=1;j<=n;j++){let v=0;for(let i=1;i<P.length&&i<=j;i++)v-=P[i]*R[j-i];R.push(mod(v,p));}return R;}
function square(R,j,p){if(j<0)return 0;return mod(R.slice(0,j+1).reduce((s,v,i)=>s+v*(R[j-i]||0),0),p);}
function returnBlock(P,p,limit){let E=P.length-1,R=inverse(P,limit,p);for(let N=E;N<=limit;N++){if(!R[N-E]||R.slice(N-E+1,N).some(Boolean)||!R[N])continue;return{N,c:R[N],B:R.slice(0,N-E+1)};}return null;}
function check(P,p,N,c,B,k){let E=P.length-1,F=k*N-E,R=inverse(P,F,p),factor=mod(k,p);for(let i=1;i<k;i++)factor=mod(factor*c,p);for(let s=0;s<E;s++){let j=F-s;if(j<0)continue;assert(square(R,j,p)===mod(factor*square(B,N-E-s,p),p),'return window');checks++;}assert(R.filter(Boolean).length===k*B.filter(Boolean).length,'block support count');}
let checks=0,profiles=0,returns=0,seed=2152027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
for(let t=0;t<500;t++){let p=[2,3,5,7][rand(4)],E=1+rand(4),P=[1,...Array.from({length:E-1},()=>rand(p)),1+rand(p-1)],b=returnBlock(P,p,180);if(!b)continue;profiles++;for(let k=1;k<=p+3;k++){check(P,p,b.N,b.c,b.B,k);returns++;}}
let rows=catalogue.profiles.filter(x=>x.E===x.D+1),groups=new Map;
for(let x of rows){let P=Array(x.E+1).fill(0);P[0]=1;P[x.D]=x.w;P[x.E]=x.u;let b=returnBlock(P,3,x.ord);assert(b.N===x.ord,'primitive order');let k=(x.F+x.E)/b.N;check(P,3,b.N,b.c,b.B,k);let R=inverse(P,x.F,3),digit=Array.from({length:x.E},(_,s)=>square(R,x.F-s,3));let key=[x.E,x.D,x.F,...x.edge].join(',');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(digit.some(Boolean));}
let excluded=[...groups].filter(([,v])=>v.every(Boolean)).map(([k])=>k),retained=[...groups].filter(([,v])=>!v.every(Boolean)).map(([k])=>k);
assert(rows.length===18&&groups.size===9&&excluded.length===7&&retained.length===2,'adjacent catalogue');
assert(retained.every(k=>[21,35].includes(Number(k.split(',')[2]))),'return repetitions');
let out={profiles,returns,checks,rows:rows.length,groups:groups.size,excluded,retained};if(typeof module!=='undefined')module.exports={returnBlock,controls:out};console.log(JSON.stringify(out));