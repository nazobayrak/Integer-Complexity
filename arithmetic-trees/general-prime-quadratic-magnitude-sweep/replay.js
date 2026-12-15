'use strict';
const mod=(a,m)=>((a%m)+m)%m;
const pow=(p,q)=>p**BigInt(q);
function lift(a,b,c,p,q){
  let roots=[0n],m=1n;
  for(let j=0;j<q;j++){
    const n=m*p, next=[];
    for(const r of roots) for(let d=0n;d<p;d++){
      const y=r+d*m;
      if(mod((a*y+b)*y+c,n)===0n)next.push(y);
    }
    roots=next;m=n;
  }
  return roots;
}
function vp(a,p,q){
  let j=0;
  for(;j<q&&a%p===0n;j++)a/=p;
  return j;
}
// [residue, precision], represents a whole ball modulo the original p^q.
function square(d,p,q){
  const v=vp(d,p,q);
  if(v===q)return [[0n,Math.ceil(q/2)]];
  if(v%2)return [];
  const h=v/2,s=q-v,u=d/pow(p,v);
  let k=s;
  if(p===2n&&s>=2)k=s-1;
  const roots=lift(1n,0n,-u,p,s);
  return [...new Set(roots.map(r=>mod(r,pow(p,k))))].map(r=>[r*pow(p,h),k+h]);
}
function inverse(a,m){
  let x=1n,y=0n,b=m;
  a=mod(a,m);
  while(b){const q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}
  if(a!==1n)throw Error('nonunit');
  return mod(x,m);
}
function balls(a,b,c,p,q){
  const e=Math.min(vp(a,p,q),vp(b,p,q),vp(c,p,q));
  if(e===q)return [[0n,0]];
  const f=pow(p,e);a/=f;b/=f;c/=f;q-=e;
  if(a%p===0n||(p===2n&&b%p!==0n))
    return lift(a,b,c,p,q).map(y=>[y,q]);
  const u=p===2n?a:2n*a, v=p===2n?b/2n:b, t=p===2n?1n:4n;
  return square(v*v-t*a*c,p,q).map(([z,k])=>{
    const m=pow(p,k);
    return [k?mod((z-v)*inverse(u,m),m):0n,k];
  });
}
function reverse(x,p,q){
  let r=0n;for(let i=0;i<q;i++){r=r*p+x%p;x/=p;}return r;
}
function interval([y,k],p,q){
  const m=pow(p,q-k),a=reverse(y,p,k)*m;
  return [a,a+m];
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
let seed=87421;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>6)%n;};
let checks=0,rows=0,finite=0,marginalsFail=0,costChanges=0,updates=0,reads=0;
for(const [p,q,r,s] of [[2n,5,3n,2],[3n,3,5n,2],[2n,5,5n,2]]) for(let f=0;f<48;f++){
  const m=pow(p,q),n=pow(r,s),M=m*n,U=440n;
  const points=Array.from({length:110},()=>{const y=BigInt(1+rand(Number(U)));return {y,w:1+rand(19),u:reverse(y%m,p,q),v:reverse(y%n,r,s)};}).sort((a,b)=>cmp(b.y,a.y));
  const qs=Array.from({length:36},()=>{
    const row={a:BigInt(rand(6)),b:BigInt(rand(9)),c:BigInt(rand(30)),N:0n,R:0n};
    row.N=value(row,BigInt(1+rand(Number(U)+80)));
    row.R=mod(value(row,points[rand(points.length)].y),M);
    row.cut=threshold(row,U);return row;
  }).sort((a,b)=>cmp(b.cut,a.cut));
  const idx=build(points);let j=0;
  for(const row of qs){
    for(;j<points.length&&points[j].y>=row.cut;j++)idx.insert(points[j]);
    const I=balls(row.a,row.b,row.c-row.R,p,q).map(e=>interval(e,p,q));
    const J=balls(row.a,row.b,row.c-row.R,r,s).map(e=>interval(e,r,s));
    let got=Infinity;
    for(const i of I)for(const j of J)got=Math.min(got,idx.min(i,j));
    let want=Infinity, res=Infinity, mag=Infinity;
    for(const pt of points){
      const z=value(row,pt.y),h=z>=row.N,k=mod(z-row.R,M)===0n;
      if(h)mag=Math.min(mag,pt.w);if(k)res=Math.min(res,pt.w);if(h&&k)want=Math.min(want,pt.w);checks++;
    }
    if(got!==want)throw Error('wrong joint cost');
    if(isFinite(mag)&&isFinite(res)&&!isFinite(want))marginalsFail++;
    if(isFinite(want)){ finite++; if(want>res)costChanges++; } rows++;
  }
  const [u,h]=idx.counters();updates+=u;reads+=h;
}
console.log(JSON.stringify({rows,checks,finite,marginalsFail,costChanges,updates,reads}));
