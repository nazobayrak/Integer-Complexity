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
 const P=new Uint32Array(Q**3),T=new Uint32Array(Q**3),U=new Uint32Array(Q**3),V=new Uint32Array(Q**3);
 for(let a=0;a<S.length;a++)for(let b=0;b<S.length;b++)for(let c=0;c<S.length;c++){
  const u=N*(S[a]+S[b]+S[c]),v=(-N-1)*S[a]-N*S[b]+(3*N+1)*S[c],w=(N+1)*S[a]+(-3*N-1)*S[b]+N*S[c];
  for(let x=0;x<S.length;x++)for(let y=0;y<S.length;y++)for(let z=0;z<S.length;z++){
   const n=pop(1<<a|1<<b|1<<c|1<<x|1<<y|1<<z);if(n<2||n>5)continue;
   const j=pj[(M(3*N*S[x]-u)*Q+M(N*S[y]-v))*Q+M(-N*S[z]-w)];
   if(j===0)throw Error('not clean');
   (n===2?P:n===3?T:n===4?U:V)[j]++;
  }
 }
 return dirs.map(j=>[P[j],T[j],U[j],V[j]]);
}
function cover5(n,w){
 if(n<5)return {T:0,witness:[],states:0};
 const A=Array.from({length:1<<n},(_,x)=>x),Q=A.filter(x=>pop(x)===5),M=(1<<Q.length)-1;
 const opts=Q.map(t=>A.filter(x=>(t&x)===x&&pop(x)>=2).map(x=>({x,c:w[pop(x)],mask:Q.reduce((h,y,i)=>(x&y)===x?h|1<<i:h,0)})));
 const cache=new Map([[0,0]]),choice=new Map();let states=0;
 function rec(z){if(cache.has(z))return cache.get(z);states++;
  const i=31-Math.clz32(z&-z);let v=1e9;
  for(const o of opts[i]){const h=o.c+rec(z&~o.mask);if(h<v){v=h;choice.set(z,o);}}
  cache.set(z,v);return v;
 }
 const T=rec(M),witness=[];let z=M;
 while(z){const o=choice.get(z);if(!o)throw Error('witness');witness.push(o.x);z&=~o.mask;}
 if(witness.reduce((s,x)=>s+w[pop(x)],0)!==T||Q.some(t=>!witness.some(x=>(x&t)===x)))throw Error('cover witness');
 return {T,witness,states};
}

const w=[0,0,6,3,2,1], BB=boxes.filter(S=>S.length>=5).map(S=>({S,h:hist(S)}));
const data=[];
for(const ww of [[0,0,1,1,1,1],w]){
 const cv=[5,6,7].map(n=>cover5(n,ww));
 const prep=BB.map(({S,h})=>({S,v:h.map(q=>q.reduce((a,x,i)=>a+x*ww[2+i],0)),T:cv[S.length-5].T}));
 const min=(arr)=>arr.reduce((a,b)=>a.v*a.T**0/a.T<=b.v/b.T?a:b);
 const best=prep.reduce((a,b)=>Math.max(...a.v)*b.T<=Math.max(...b.v)*a.T?a:b);
 const max=Math.max(...best.v),j=best.v.indexOf(max);
 const common=min(prep.map(x=>({S:x.S,T:x.T,v:x.v[j]})));
 const robust=Math.max(...Array.from({length:best.S.length},(_,i)=>i+1).map(i=>Math.ceil((best.T-(cv[best.S.length-i-5]?.T??0))/i)));
 data.push({w:ww,cv,best:{S:best.S,T:best.T,max,j:dirs[j]},common,robust,rows:prep.length,dirCount:dirs.length});
}

const S0=[0,1,3,7,8,18,27],S1=[0,1,3,4,10,11,13],h0=hist(S0),h1=hist(S1);
const F=h=>h.map(q=>q.reduce((a,x,i)=>a+x*w[2+i],0));
const X=F(h0),Y=F(h1),seen=new Map();
for(let d=0;d<dirs.length;d++){let z=[X[d],Y[d]];seen.set(z.join(),z);}
const sky=[...seen.values()].filter(a=>![...seen.values()].some(b=>b[0]>=a[0]&&b[1]>=a[1]&&(b[0]>a[0]||b[1]>a[1]))).sort((a,b)=>b[0]-a[0]);
if(sky.map(x=>x.join()).join(';')!=='1429,1285;1386,2431')throw Error('wrong skyline');
const y=43,den=1189,z=1429*den-144*y;
if(z!==1386*den+1045*y||Math.max(...X.map((x,i)=>x*(den-y)+Y[i]*y))!==z)throw Error('mix');
const V=36*14*den,g=gc(z,V),f=V/g+'/'+z/g,g1=gc(z,36*den);
console.log(JSON.stringify({data,mixed:{S0,S1,sky,secondWeight:y+'/'+den,projectiveMax:z+'/'+den,offCoefficient:z/g1+'/'+(36*den/g1),threshold:f}},null,2));
