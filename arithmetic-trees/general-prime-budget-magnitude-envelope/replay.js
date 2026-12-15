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

function interval([a,m],p,q){
 let x=a,r=0n,e=1n;while(e<m){r=r*p+x%p;e*=p;x/=p;}
 const width=pow(p,q)/m;return [r*width,(r+1n)*width];
}
function reverse(y,p,q){
 let x=y%pow(p,q),r=0n;
 for(let j=0;j<q;j++){r=r*p+x%p;x/=p;}return r;
}
const cmp=(a,b)=>a<b?-1:a>b?1:0;
function lower(xs,x){
  let l=0,r=xs.length;while(l<r){const m=(l+r)>>1;if(xs[m]<x)l=m+1;else r=m;}return l;
}
const value=(row,y)=>(row.a*y+row.b)*y+row.c;
function threshold(row,U){
  if(value(row,U)<row.N)return U+1n;
  let l=1n,r=U;
  while(l<r){const m=(l+r)/2n;if(value(row,m)>=row.N)r=m;else l=m+1n;}return l;
}
const unique=a=>[...new Set(a)].sort(cmp);
function build(points){
  const xs=unique(points.map(x=>x.u)), n=xs.length;let K=1;while(K<n)K*=2;
  const ys=Array.from({length:2*K},()=>[]);
  for(const pt of points)for(let i=K+lower(xs,pt.u);i;i>>=1)ys[i].push(pt.v);
  const trees=ys.map((a,i)=>{ys[i]=unique(a);return new Array(2*ys[i].length).fill(Infinity);});
  let updates=0, reads=0;
  function insert(pt){
    for(let i=K+lower(xs,pt.u);i;i>>=1){
      const iw=ys[i].length,t=trees[i];
      for(let j=iw+lower(ys[i],pt.v);j;j>>=1){if(t[j]<=pt.w)break;t[j]=pt.w;updates++;}
    }
  }
  function sub(i,v0,v1){
    const a=ys[i],t=trees[i],l=lower(a,v0),r=lower(a,v1);
    let best=Infinity;
    for(let L=l+a.length,R=r+a.length;L<R;L>>=1,R>>=1){
      if(L&1){best=Math.min(best,t[L++]);reads++;}
      if(R&1){best=Math.min(best,t[--R]);reads++;}
    }return best;
  }
  function min([u0,u1],[v0,v1]){
    let best=Infinity;
    for(let l=K+lower(xs,u0),r=K+lower(xs,u1);l<r;l>>=1,r>>=1){
      if(l&1)best=Math.min(best,sub(l++,v0,v1));
      if(r&1)best=Math.min(best,sub(--r,v0,v1));
    }return best;
  }
  return {insert,min,counters:()=>[updates,reads]};
}

let seed=729514;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>5)%n;};
let rows=0,cells=0,feasible=0,strict=0,emptyFalse=0,updates=0,reads=0,rects=0;
for(const [p,q,r,s] of [[2n,5,3n,3],[3n,4,5n,2],[2n,7,7n,2]])for(let trial=0;trial<30;trial++){
 const Mp=pow(p,q),Mr=pow(r,s),N=Mp*Mr;
 const pts=Array.from({length:140},()=>{
   const y=1+rand(450),cost=1+rand(13);
   return {y,w:-y,cost,u:reverse(BigInt(y),p,q),v:reverse(BigInt(y),r,s)};
 }).sort((a,b)=>a.cost-b.cost);
 const reqs=Array.from({length:42},(_,i)=>{
   const d=i%7, f=Array.from({length:d+1},()=>BigInt(rand(13)));
   const a=hor(f,BigInt(pts[rand(pts.length)].y))%N,C=rand(15);
   return {f,a,C};
 }).sort((a,b)=>a.C-b.C);
 const idx=build(pts);
 let j=0;
 for(const {f,a,C} of reqs){
   for(;j<pts.length&&pts[j].cost<=C;j++)idx.insert(pts[j]);
   const g=f.slice();g[0]-=a;
   const I=visit(g,p,q).map(b=>interval(b,p,q)),J=visit(g,r,s).map(b=>interval(b,r,s));
   let got=Infinity;
   for(const i of I)for(const j of J){got=Math.min(got,idx.min(i,j));rects++;}
   let real=Infinity,u=Infinity,v=Infinity;
   for(const pt of pts){
     cells++;if(pt.cost>C)continue;
     const z=hor(g,BigInt(pt.y)),b=z%Mp===0n,c=z%Mr===0n;
     if(b)u=Math.min(u,pt.w);if(c)v=Math.min(v,pt.w);
     if(z%N===0n)real=Math.min(real,pt.w);
   }
   if(got!==real)throw Error('wrong maximizing option');
   if(isFinite(got))feasible++;
   if(isFinite(u)&&isFinite(v)){
      if(!isFinite(real))emptyFalse++;
      else if(hor(f,BigInt(-Math.max(u,v)))>hor(f,BigInt(-real)))strict++;
   }
   rows++;
 }
 const [u,v]=idx.counters();updates+=u;reads+=v;
}
console.log(JSON.stringify({rows,cells,feasible,strict,emptyFalse,updates,reads,rects}));
