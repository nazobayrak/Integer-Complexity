"use strict";
const ok=x=>{if(!x)throw Error('mismatch')};
const mod=(a,m)=>(a%m+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function inv(a,b){const m=b;let x=1n,y=0n;while(b){const d=a/b;[a,b]=[b,a%b];[x,y]=[y,x-d*y]}ok(a===1n);return mod(x,m)}
function pow(b,e,m){let x=1n;for(;e;e>>=1n,b=b*b%m)if(e&1n)x=x*b%m;return x}
function join(A,B){
 if(!A||!B)return null;const [a,d]=A,[b,f]=B,g=gcd(d,f),n=f/g;
 return (b-a)%g?null:[a+d*mod((b-a)/g*inv(d/g,n),n),d*n];
}
let seeds=0,digits=0,orbit=0;
function levels(b,c,p,Q){
 const R=[[0n,1n]];
 for(let j=1;j<=Q;j++){
  const m=p**BigInt(j);
  if(j<=(p===2n?2:1)){
   let x=1n,e=0n,a=null;do{seeds++;if((1n+c*x)%m===0n)a=e;x=x*b%m;e++}while(x!==1n);
   R.push(a===null?null:[a,e]);
  }else{
   const row=R[j-1];if(!row){R.push(null);continue}
   const [a,d]=row,M=m/p,A=((1n+c*pow(b,a,m))%m)/M,B=(pow(b,d,m)-1n)/M;
   digits++;R.push(!B?(A?null:row):[a+d*mod(A*inv(B,p),p),p*d]);
  }
 }return R;
}
function local(b,c,d,p,Q){
 const U=levels(b,c,p,Q),V=levels(b,d,p,Q),L=new Map();
 for(let i=0;i<=Q;i++){const x=join(U[i],V[Q-i]);if(x)L.set(x.join(),x)}
 return [...L.values()];
}
function fast(b,c,d,p,q,r,s){
 let a=null;for(const u of local(b,c,d,p,q))for(const v of local(b,c,d,r,s)){
 const w=join(u,v);if(w&&(a===null||w[0]<a))a=w[0];
 }return a;
}
function slow(b,c,d,p,q,r,s){
 const m=p**BigInt(q)*r**BigInt(s);let x=1n,e=0n,a=null;
 do {orbit++;if(a===null&&(1n+c*x)*(1n+d*x)%m===0n)a=e;x=x*b%m;e++}while(x!==1n);
 return a;
}
let seed=14829;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
const X=[];
for(let i=0;i<960;i++){
 const [p,r]=[[2n,3n],[2n,5n],[3n,5n],[5n,7n]][i%4];
 const unit=(lo,n)=>{let x;do{x=BigInt(lo+rnd(n))}while(x%p===0n||x%r===0n);return x};
 X.push([unit(2,49),unit(1,90),unit(1,90),p,1+rnd(3),r,1+rnd(3)]);
}
let t=Date.now(),F=X.map(x=>fast(...x)),fastMs=Date.now()-t;
t=Date.now();const S=X.map(x=>slow(...x)),orbitMs=Date.now()-t;
F.forEach((a,i)=>ok(a===S[i]));
const result={cases:F.length,feasible:F.filter(x=>x!==null).length,seeds,digits,orbit};
ok(levels(3n,1n,5n,1)[1].join()==='2,4');ok(levels(3n,1n,7n,1)[1].join()==='3,6');
ok(join([2n,4n],[3n,6n])===null);
console.log(JSON.stringify(result));
if(typeof process!=='undefined'&&process.argv.includes('--timing'))console.error({fastMs,orbitMs});
