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
let rows=0, cells=0, feasible=0, pairs=0, joins=0, rect4=0, singular=0;
for(const [p,q] of [[2n,7],[3n,4],[5n,3]])for(let A=-3;A<=5;A++)for(let B=-4;B<=6;B++)for(let C=-20;C<=28;C++){
  const a=BigInt(A),b=BigInt(B),c=BigInt(C),m=pow(p,q);
  const bs=balls(a,b,c,p,q),is=bs.map(e=>interval(e,p,q));
  if(bs.length>2)throw Error('too many balls');
  if(bs.some(x=>x[1]<q)&&bs.length)singular++;
  for(let y=0n;y<m;y++){
    const x=reverse(y,p,q);
    const n=is.filter(([l,r])=>l<=x&&x<r).length;
    if(n!==Number(mod((a*y+b)*y+c,m)===0n))throw Error('wrong fiber');
    feasible+=n;cells++;
  }rows++;
}
let seed=5978;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
for(const [p,q,r,v] of [[2n,5,3n,2],[3n,4,5n,2],[2n,7,7n,2]])for(let i=0;i<240;i++){
  const m=pow(p,q),n=pow(r,v);
  const [a,b,c]=i===0?[1n,0n,-1n]:[BigInt(1+rand(40)),BigInt(rand(80)),BigInt(rand(900)-450)];
  const I=balls(a,b,c,p,q).map(e=>interval(e,p,q)),J=balls(a,b,c,r,v).map(e=>interval(e,r,v));
  if(I.length*J.length===4)rect4++;
  let got=Infinity,want=Infinity;
  for(let j=0;j<180;j++){
    const y=BigInt(rand(10000)+1),w=1+rand(100);
    const x=reverse(y%m,p,q),z=reverse(y%n,r,v);
    if(I.some(([l,h])=>l<=x&&x<h)&&J.some(([l,h])=>l<=z&&z<h))got=Math.min(got,w);
    if(mod((a*y+b)*y+c,m*n)===0n)want=Math.min(want,w);
    pairs++;
  }
  if(want!==got)throw Error('wrong weighted minimum');joins++;
}
console.log(JSON.stringify({rows,cells,feasible,nonFullPrecisionRows:singular,joins,pairs,fourRectangleRows:rect4}));
