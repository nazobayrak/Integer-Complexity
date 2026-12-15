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
 const P=new Uint32Array(Q**3),T=new Uint32Array(Q**3);
 for(let a=0;a<S.length;a++)for(let b=0;b<S.length;b++)for(let c=0;c<S.length;c++){
  const u=N*(S[a]+S[b]+S[c]),v=(-N-1)*S[a]-N*S[b]+(3*N+1)*S[c],w=(N+1)*S[a]+(-3*N-1)*S[b]+N*S[c];
  for(let x=0;x<S.length;x++)for(let y=0;y<S.length;y++)for(let z=0;z<S.length;z++){
   const n=pop(1<<a|1<<b|1<<c|1<<x|1<<y|1<<z);if(n!==2&&n!==3)continue;
   const j=pj[(M(3*N*S[x]-u)*Q+M(N*S[y]-v))*Q+M(-N*S[z]-w)];
   if(j===0)throw Error('not clean');
   (n===2?P:T)[j]++;
  }
 }
 return {P,T};
}
function weights(d){
 const vals=new Map();
 function put(p,q){const g=gc(p,q);vals.set((p/g)+':'+(q/g),[p/g,q/g]);}
 put(1,0);
 for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++)if(d[i]>d[j])put(d[i]-d[j],j-i);
 return [...vals.values()].filter(([p,q])=>Math.min(...d.map((x,j)=>p*j+q*x))>0);
}

const assert=(v,s='assert')=>{if(!v)throw Error(s);};
const axis=idx(1,36,1), triples=[];
for(const S of boxes.filter(s=>s.length===3)){
 const {P,T}=hist(S);
 assert(P[axis]===18&&T[axis]>=6);
 triples.push({box:S,pairs:P[axis],triples:T[axis]});
}
const S=[0,1,3,7,8,18,27], R=hist(S);
assert(clean(S)&&R.P[axis]===126&&R.T[axis]===210);
let max=0;for(const j of dirs)max=Math.max(max,3*R.P[j]+R.T[j]);assert(max===588);
const cases=[];
for(let d=3;d<=7;d++){
 const profile=profs[d];
 let ncase=0;
 for(const [p,q] of weights(profile)){
  const T=Math.min(...profile.map((x,j)=>p*j+q*x));
  const key=6*(C(d,2)*p+C(d,3)*q);
  assert(36*T*49<=81*key);ncase++;
 }
 cases.push({d,ncase});
}
const Cover=Array.from({length:8},(_,d)=>d*10+(7-d<3?0:Math.min(...profs[7-d].map((x,j)=>3*j+x))));
assert(Math.min(...Cover)===27);
console.log(JSON.stringify({sizes,triples,profs,caseCounts:cases,dir:dirs.length,S,axis,coverByDirtyLabels:Cover,max,threshold:[81,49]},null,2));
