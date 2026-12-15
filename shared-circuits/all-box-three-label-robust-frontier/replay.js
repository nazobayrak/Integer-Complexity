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


function det(r) {const [a,b,c]=r;return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
const gr=(a,b)=>b?gr(b,a%b):a;
function rat(x,y){if(y<0){x=-x;y=-y;}const g=gr(Math.abs(x),y);return [x/g,y/g];}
const cmp=(a,b)=>Number(BigInt(a[0])*BigInt(b[1])-BigInt(b[0])*BigInt(a[1]));
const sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
const hull=[];
const all=[], counts=[];
for(let k=3;k<=7;k++){
 const r=[];
 for(let d=0;d<=k;d++){
  const f=k-d<3?[0]:profs[k-d];
  for(let j=0;j<f.length;j++)r.push([d,j,f[j],1]);
 }
 r.push([1,0,0,0],[0,1,0,0],[0,0,1,0]);
 const found=new Set();
 for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++)for(let l=j+1;l<r.length;l++){
  const rr=[r[i],r[j],r[l]];
  let D=det(rr);if(!D)continue;
  const w=[0,1,2].map(k=>det(rr.map(v=>v.slice(0,3).map((x,t)=>t===k?v[3]:x))));
  if(D<0){D=-D;for(let j=0;j<3;j++)w[j]=-w[j];}
  if(r.some(([a,b,c,v])=>a*w[0]+b*w[1]+c*w[2]<D*v))continue;
  const g=gr(D,gr(Math.abs(w[0]),gr(Math.abs(w[1]),Math.abs(w[2]))));
  D/=g;for(let j=0;j<3;j++)w[j]/=g;
  const key=w.join(':')+':'+D;if(found.has(key))continue;
  found.add(key);all.push({k,D,w,diag:rat(k*w[0],D),off:rat(C(k,2)*w[1]+C(k,3)*w[2],6*D)});
 }
 counts.push({k,vertices:found.size});
}
all.sort((a,b)=>-cmp(a.diag,b.diag)||cmp(a.off,b.off));
for(const u of all){
 if(hull.length&&cmp(hull.at(-1).diag,u.diag)===0)continue;
 let t=null;
 while(hull.length){
  const z=hull.at(-1);t=div(sub(u.off,z.off),sub(z.diag,u.diag));
  if(z.t===null||cmp(t,z.t)>0)break;hull.pop();
 }
 if(!hull.length)t=null;
 hull.push({...u,t});
}
let j0=0;
for(let j=0;j<hull.length;j++)if(hull[j].t===null||hull[j].t[0]<=0)j0=j;
const active=hull.slice(j0);active[0].t=[0,1];
const byM=new Map();
for(const a of active){
 let obj=byM.get(a.k);
 if(!obj){obj=boxes.filter(x=>x.length===a.k).map(box=>({box,h:hist(box)}));byM.set(a.k,obj);}
 let best=null;
 for(const {box,h:{P,T}} of obj){
  let z=0;
  for(const j of dirs)z=Math.max(z,a.w[1]*P[j]+a.w[2]*T[j]);
  if(best===null||z<best.max)best={box,max:z};
 }
 a.box=best.box;a.chosenOff=rat(best.max,36*a.D);
}

const assert=(v,m='assert')=>{if(!v)throw Error(m);};
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const value=(a,t)=>add(a.off,mul(a.diag,t));
const S=[0,1,3,7,8,18,27];
assert(clean(S)&&active.every(v=>v.box.join()===S.join()&&cmp(v.off,v.chosenOff)===0));
let endpointChecks=0;
for(let i=0;i<active.length;i++){
 const a=active[i];
 const t=a.t, next=active[i+1]?.t;
 for(const b of all)for(const x of next?[t,next]:[t]){
  assert(cmp(value(a,x),value(b,x))<=0);endpointChecks++;
 }
 if(next)assert(cmp(value(a,next),value(active[i+1],next))===0);
 else for(const b of all)assert(cmp(a.diag,b.diag)<=0);
}
console.log(JSON.stringify({counts,active,allCount:all.length,endpointChecks},null,2));

