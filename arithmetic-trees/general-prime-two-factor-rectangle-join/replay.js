"use strict";
const ok=x=>{if(!x)throw Error("mismatch")};
const mod=(x,m)=>(x%m+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function inv(a,m){let x=1,y=0,b=m;while(b){const t=Math.floor(a/b);[a,b]=[b,a%b];[x,y]=[y,x-t*y]}ok(a===1);return mod(x,m)}
function rev(x,p,k){let y=0;while(k--){y=y*p+x%p;x=Math.floor(x/p)}return y;}
function segment(a,b,m,p,k){
 a=mod(a,m);b=mod(b,m);const g=gcd(a,m);
 if(b%g)return null;if(g===m)return [0,m];
 const d=m/g,r=mod(b/g*inv(a/g,d),d);let l=0;for(let t=d;t>1;t/=p)l++;
 const low=rev(r,p,l)*g;return [low,low+g];
}
function lower(A,t){let l=0,r=A.length;while(l<r){let m=(l+r)>>1;if(A[m]<t)l=m+1;else r=m}return l;}
const stat={pairs:0,storage:0,buildNodes:0,lookups:0,noFiber:0};
function tree(Y){
 Y.sort((a,b)=>a[0]-b[0]);const X=Y.map(z=>z[0]);let K=1;while(K<Y.length)K*=2;
 const S=Array(2*K);
 for(let i=0;i<K;i++)S[K+i]=Y[i]?[[Y[i][1],Y[i][2]]]:[];
 for(let i=K-1;i>0;i--){
  const A=S[2*i],B=S[2*i+1],M=[];let a=0,b=0;
  while(a<A.length||b<B.length)M.push(b===B.length||(a<A.length&&A[a][0]<=B[b][0])?A[a++]:B[b++]);
  S[i]=M;
 }
 const stats={peak:0};let total=0;
 for(let i=1;i<S.length;i++){
  const A=S[i],z=A.map(x=>x[0]);let L=1;while(L<A.length)L*=2;
  const T=new Float64Array(2*L).fill(Infinity);A.forEach((a,j)=>T[L+j]=a[1]);
  for(let j=L-1;j>0;j--)T[j]=Math.min(T[2*j],T[2*j+1]);
  total+=z.length+T.length;S[i]=[z,T,L];stat.buildNodes++;
 }
 stat.storage=Math.max(stat.storage,total);
 function at(i,l,r){
  const [A,T,N]=S[i];let a=lower(A,l)+N,b=lower(A,r)+N,out=Infinity;
  for(;a<b;a>>=1,b>>=1){if(a&1){out=Math.min(out,T[a++]);stat.lookups++;}if(b&1){out=Math.min(out,T[--b]);stat.lookups++;}}
  return out;
 }
 return (l,r,u,v)=>{let a=lower(X,l)+K,b=lower(X,r)+K,ans=Infinity;
  for(;a<b;a>>=1,b>>=1){if(a&1)ans=Math.min(ans,at(a++,u,v));if(b&1)ans=Math.min(ans,at(--b,u,v));}
  return ans;};
}
let seed=2841;const rn=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>10)%n;
const fixtures=[];
for(let j=0;j<180;j++){
 const [p,r]=[[2,3],[2,5],[3,5]][j%3],q=2+rn(4),s=2+rn(3),m=p**q,n=r**s;
 const C=Array.from({length:6},()=>1+rn(9)),[a,b,c,d,e,f]=C,A=a*c*e,B=a*d*e,C1=b*c*e,D=b*d*e+f;
 const make=(size)=>Array.from({length:size},()=>[1+rn(900),rn(200)]);
 const X=make(20+rn(70)),Y=make(80+rn(250));
 // Half the targets deliberately use a known pair.
 const R=j%2?rn(m*n):mod(A*X[0][0]*Y[0][0]+B*X[0][0]+C1*Y[0][0]+D,m*n);
 fixtures.push({p,r,q,s,m,n,A,B,C1,D,X,Y,R});
}
let rows=0,finite=0,originalMs=0,newMs=0;
for(const {p,r,q,s,m,n,A,B,C1,D,X,Y,R} of fixtures){
 let t=Date.now();const base=X.map(([x,w])=>{
  let best=Infinity;for(const [y,c] of Y){
   stat.pairs++;if(mod(A*x*y+B*x+C1*y+D,m*n)===R)best=Math.min(best,w+c);
  }return best;
 });originalMs+=Date.now()-t;t=Date.now();
 const query=tree(Y.map(([y,w])=>[rev(y%m,p,q),rev(y%n,r,s),w]));
 const newer=X.map(([x,w])=>{
  const u=segment(A*x+C1,R-B*x-D,m,p,q),v=segment(A*x+C1,R-B*x-D,n,r,s);
  if(!u||!v){stat.noFiber++;return Infinity;}return w+query(...u,...v);
 });newMs+=Date.now()-t;
 for(let i=0;i<base.length;i++){ok(base[i]===newer[i]);rows++;if(newer[i]<Infinity)finite++}
}
console.log(JSON.stringify({cases:fixtures.length,rows,finite,...stat}));
if(typeof process!=="undefined"&&process.argv.includes("--timing"))console.error({originalMs,newMs});
