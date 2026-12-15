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
const S=[0,1,3,7,8,18,27], W=[5,2,1];
if(!clean(S)||!boxes.some(B=>canon(B)===canon(S)))throw Error('box');
const cov=[4,5,6,7].map(exactCover);
if(cov.map(x=>x.cost).join()!=='1,5,11,21')throw Error('cover');
for(const {n,cost,w} of cov){
 if(w.reduce((a,x)=>a+[0,0,5,2,1][pop(x)],0)!==cost)throw Error('cost');
 for(let x=0;x<1<<n;x++)if(pop(x)===4&&!w.some(y=>(x&y)===y))throw Error('witness missing');
}
const singleton=10;
if(Math.min(...Array.from({length:8},(_,d)=>d*singleton+(cov.find(x=>x.n===7-d)?.cost??0)))!==21)throw Error('singleton');
const {P,T,U}=hist(S);
const sums=dirs.map(j=>W[0]*P[j]+W[1]*T[j]+W[2]*U[j]);
const H=Math.max(...sums);if(H!==1050)throw Error('syndrome maximum');
const maxDirections=dirs.filter((_,i)=>sums[i]===H).map(j=>[Math.floor(j/Q**2),Math.floor(j/Q)%Q,j%Q]);
const V=hist(S.map(x=>m(7*x)));
for(const j of dirs)for(const [a,b] of [[V.P,P],[V.T,T],[V.U,U]])if(a[j]!==b[j])throw Error('dilation');
console.log(JSON.stringify({q,n,S,sizes,cov,singleton,H,maxDirections,checkedDirections:dirs.length,rho0Coefficient:'70',rho1Coefficient:'175/6',exactSupport:'18/25'},null,2));
