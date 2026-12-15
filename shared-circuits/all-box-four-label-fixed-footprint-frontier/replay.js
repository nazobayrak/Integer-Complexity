'use strict';

const q=37,n=9,m=x=>(x%q+q)%q;
const inv=x=>Array.from({length:q-1},(_,i)=>i+1).find(y=>m(x*y)===1);
const xs=inv(3*n),ys=inv(n),zs=inv(-n);
function clean(S){
 const T=new Set(S);
 for(const a of S)for(const b of S)for(const c of S){
  if(a===b&&b===c)continue;
  const x=m(xs*n*(a+b+c)),y=m(ys*((-n-1)*a-n*b+(3*n+1)*c)),z=m(zs*((n+1)*a+(-3*n-1)*b+n*c));
  if(T.has(x)&&T.has(y)&&T.has(z))return false;
 }return true;
}

const groups=new Map(), sizes={};
function canon(S){
 let c;
 for(const a of S)for(const b of S)if(a!==b){
  let u=inv(b-a); let g=S.map(z=>m(u*(z-a))).sort((a,b)=>a-b).map(z=>String(z).padStart(2,'0')).join('');
  if(c===undefined||g<c)c=g;
 }
 return c;
}
function run(S,next){
 if(S.length>=3){
  const k=canon(S);
  if(!groups.has(k))groups.set(k,S);
 }
 for(let j=next;j<q;j++){const T=[...S,j];if(clean(T))run(T,j+1);}
}
run([0,1],2);
for(const S of groups.values())sizes[S.length]=(sizes[S.length]??0)+1;
const boxes=[...groups.values()];
if(JSON.stringify(sizes)!=='{"3":6,"4":37,"5":85,"6":66,"7":3}')throw Error('affine census');

const C=(a,b)=>b===2?a*(a-1)/2:a*(a-1)*(a-2)/6;
const gc=(a,b)=>b?gc(b,a%b):a;
function pop(n){let s=0;while(n){n&=n-1;s++;}return s;}
function prof(n){
 const edges=Array.from({length:n},()=>new Array(n)), tri=[];
 let edge=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)edges[a][b]=1<<edge++;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)tri.push(edges[a][b]|edges[a][c]|edges[b][c]);
 const d=new Array(edge+1).fill(tri.length+1);
 for(let M=0;M<1<<edge;M++){
  const m=edge-pop(M);let s=0;
  for(const t of tri)if((t&M)===t)s++;
  if(s<d[m])d[m]=s;
 }
 return d;
}
const profs=[[],[],[],...Array.from({length:5},(_,i)=>prof(i+3))];
const Q=37,N=9,M=z=>(z%Q+Q)%Q;
const invH=Array.from({length:Q},(_,i)=>{if(!i)return 0;let j=1;while(M(i*j)!==1)j++;return j;});
const idx=(u,v,w)=>{const f=invH[u||v||w];return (M(u*f)*Q+M(v*f))*Q+M(w*f);};
const pj=new Uint16Array(Q**3);
for(let u=0;u<Q;u++)for(let v=0;v<Q;v++)for(let w=0;w<Q;w++)pj[(u*Q+v)*Q+w]=idx(u,v,w);
const dirs=[...new Set(pj)].filter(x=>x).sort((a,b)=>a-b);
function hist(S){
 const P=new Uint32Array(Q**3),T=new Uint32Array(Q**3),U=new Uint32Array(Q**3);
 for(let a=0;a<S.length;a++)for(let b=0;b<S.length;b++)for(let c=0;c<S.length;c++){
  const u=N*(S[a]+S[b]+S[c]),v=(-N-1)*S[a]-N*S[b]+(3*N+1)*S[c],w=(N+1)*S[a]+(-3*N-1)*S[b]+N*S[c];
  for(let x=0;x<S.length;x++)for(let y=0;y<S.length;y++)for(let z=0;z<S.length;z++){
   const n=pop(1<<a|1<<b|1<<c|1<<x|1<<y|1<<z);if(n<2||n>4)continue;
   const j=pj[(M(3*N*S[x]-u)*Q+M(N*S[y]-v))*Q+M(-N*S[z]-w)];
   if(j===0)throw Error('not clean');
   (n===2?P:n===3?T:U)[j]++;
  }
 }
 return {P,T,U};
}
function exactCover(n){
 const popB=x=>{let k=0;for(;x;x&=x-1n)k++;return k;};
 const A=Array.from({length:1<<n},(_,x)=>x),Q=A.filter(x=>pop(x)===4);
 const opts=Q.map(t=>A.filter(x=>(t&x)===x&&pop(x)>=2).map(x=>({x,c:[0,0,5,2,1][pop(x)],mask:Q.reduce((h,y,i)=>(x&y)===x?h|(1n<<BigInt(i)):h,0n)})));
 let nodes=0,w;
 function search(z,b,memo){
  nodes++;if(z===0n)return [];
  if(popB(z)>2*b||(memo.get(z)??-1)>=b)return null;
  const i=popB((z&-z)-1n);
  for(const {x,c,mask} of opts[i])if(c<=b){
   const R=search(z&~mask,b-c,memo);if(R!==null)return [x,...R];
  }
  memo.set(z,b);return null;
 }
 const full=(1n<<BigInt(Q.length))-1n;
 for(let cost=Math.ceil(Q.length/2);cost<=Q.length;cost++){
  w=search(full,cost,new Map());if(w!==null)return {n,cost,w,nodes};
 }
 throw Error('no cover');
}
const cov=[4,5,6,7].map(exactCover),rows=[];
for(const {n,cost:T} of cov){
 const V=Array.from({length:n},(_,d)=>d+1).map(d=>Math.ceil((T-(cov.find(x=>x.n===n-d)?.cost??0))/d));
 const s=Math.max(...V);let best,classes=0;
 for(const S of boxes.filter(S=>S.length===n)){
  classes++;
  const {P,T:Q,U}=hist(S),j=idx(1,36,1),common=5*P[j]+2*Q[j]+U[j];
  if(!best||common<best.common){
   const H=Math.max(...dirs.map(j=>5*P[j]+2*Q[j]+U[j]));
   best={S,common,H};
  }
 }
 if(best.common!==best.H)throw Error('common direction does not attain the minimax');
 rows.push({n,T,s,diag:n*s,classes,...best});
}
if(rows.map(x=>x.common).join()!=='228,420,690,1050'||rows.map(x=>x.s).join()!=='1,4,6,10')throw Error('rows');
const [a,b,c,d]=rows;
for(const x of [a,b])if(x.diag*d.T<d.diag*x.T||x.H*d.T<d.H*x.T)throw Error('dominance');
if(6*(c.H*d.T-d.H*c.T)!==35*36*(d.diag*c.T-c.diag*d.T))throw Error('breakpoint');
const T=n=>cov.find(x=>x.n===n)?.cost??0;
const points=[];
for(const r of rows){
 for(let i=0;i<=r.n;i++)for(let j=i+1;j<=r.n;j++){
   let a=T(r.n-i)-T(r.n-j), b=j-i;if(a<=0)continue;
   const g=gc(a,b);a/=g;b/=g;
   const h=Math.min(...Array.from({length:r.n+1},(_,k)=>k*a+b*T(r.n-k)));
   if(h>0&&!points.some(p=>p.m===r.n&&p.a===a&&p.b===b))points.push({m:r.n,a,b,h,A:r.n*a,B:r.common*b});
 }
}
const E=(p,x,y)=>p.A*x*36+p.B*y;
const times=new Map([['0/1',[0,1]]]);
for(const a of points)for(const b of points){
 let x=b.B*a.h-a.B*b.h,y=36*(a.A*b.h-b.A*a.h);
 if(y<0)x=-x,y=-y;if(x<0||y<=0)continue;
 const d=gc(x,y);times.set((x/d)+'/'+(y/d),[x/d,y/d]);
}
const seq=[...times.values()].sort(([a,b],[c,d])=>a*d-c*b), opt=[];
const less=(p,q,x,y)=>E(p,x,y)*q.h-E(q,x,y)*p.h;
for(let j=0;j<seq.length;j++){
 const [a,b]=seq[j],v=seq[j+1], [x,y]=v?[a*v[1]+b*v[0],2*b*v[1]]:[a+b,b];
 const p=points.reduce((best,q)=>less(q,best,x,y)<0?q:best);
 if(!opt.length||p!==opt.at(-1).p)opt.push({start:a+'/'+b,p});
}
for(const [j,z] of opt.entries()){
 const [x,y]=z.start.split('/').map(Number);
 if(points.some(p=>less(p,z.p,x,y)<0)||j&&less(z.p,opt[j-1].p,x,y)!==0)throw Error('boundary');
}
if(points.some(p=>less(p,opt.at(-1).p,1,0)<0))throw Error('infinity');
console.log(JSON.stringify({q,n,rows,candidates:points.length,checkedBreaks:seq.length,opt},null,2));
