'use strict';
const mod=(a,m)=>(a%m+m)%m;
const hor=(f,x)=>f.reduceRight((v,c)=>v*x+c,0n);
const pow=(p,q)=>p**BigInt(q);
function compose(f,b,p){
  let z=[];
  for(let i=f.length-1;i>=0;i--){
    const a=[f[i],...z.map(c=>c*p)];
    for(let j=0;j<z.length;j++)a[j]+=z[j]*b;
    z=a;
  }return z;
}
let nodes=0,maxballs=0;
function visit(f,p,k,a=0n,m=1n){
  nodes++;
  if(!k)return [[a,m]];
  const N=pow(p,k);
  let g=f.map(c=>mod(c,N));
  if(g.every(x=>x===0n))return [[a,m]];
  while(g.every(x=>x%p===0n)){g=g.map(x=>x/p);k--;}
  if(!g.slice(1).some(x=>x%p!==0n))return [];
  const out=[];
  for(let d=0n;d<p;d++)if(hor(g,d)%p===0n)
    out.push(...visit(compose(g,d,p),p,k,a+m*d,m*p));
  return out;
}
let seed=147821;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>3)%n;}
function factor(f,b){const y=[0n,...f];for(let i=0;i<f.length;i++)y[i]+=f[i]*b;return y;}
let rows=0,cells=0,nonempty=0,bigRoots=0;
for(const [p,q] of [[2n,9],[3n,6],[5n,4],[7n,3]])for(let i=0;i<460;i++){
  const d=1+i%7;
  let f;
  if(i%4===0){f=[1n];for(let j=0;j<d;j++)f=factor(f,BigInt(rand(20)));}
  else if(i%4===1){const a=BigInt(rand(10));f=[pow(p,q-1)];let g=[1n];for(let j=0;j<d;j++)g=factor(g,a);for(let j=0;j<g.length;j++)f[j]=(f[j]??0n)+g[j];}
  else {f=Array.from({length:d+1},()=>BigInt(rand(203)-101));if(!f[d])f[d]=1n;}
  const bs=visit(f,p,q),N=pow(p,q);
  if(bs.length>d)throw Error('multiplicity bound');
  maxballs=Math.max(maxballs,bs.length);
  let roots=0;
  for(let y=0n;y<N;y++){
    const n=bs.filter(([a,m])=>y%m===a).length;
    if(n!==Number(hor(f,y)%N===0n))throw Error('wrong root cover');cells++;roots+=n;
  }
  if(roots)nonempty++;if(roots>10*bs.length)bigRoots++;
  rows++;
}
let witnesses=0;
for(const p of [2n,3n,5n])for(let q=1;q<=24;q++){
  const N=pow(p,q);
  for(let i=0;i<=q;i++){
    if(pow(p,i)*pow(p,q-i)%N!==0n)throw Error('bad witness');
    for(let j=i+1;j<=q;j++){
       if(pow(p,i)*pow(p,q-j)%N===0n)throw Error('bad crossed cell');
       witnesses++;
    }
  }
}
console.log(JSON.stringify({rows,cells,nonempty,bigRoots,maxballs,nodes,witnesses}));
