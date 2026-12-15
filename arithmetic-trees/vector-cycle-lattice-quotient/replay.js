"use strict";
const assert = require("node:assert/strict");
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const gcdAll=a=>a.reduce(gcd,0);
function potentials(p,F) {
  const adj=Array.from({length:p},()=>[]);
  for(const {u,v,w} of F){adj[u].push([v,w]);adj[v].push([u,-w]);}
  const phi=Array(p),comp=Array(p);
  for(let i=0;i<p;i++)if(phi[i]===undefined){
    phi[i]=0;comp[i]=i;const todo=[i];
    while(todo.length){const v=todo.pop();for(const [z,w] of adj[v])if(phi[z]===undefined){phi[z]=phi[v]+w;comp[z]=i;todo.push(z);}}
  }
  return [phi,comp];
}
const discrepancy=(phi,e)=>e.w+phi[e.u]-phi[e.v];
function forest(p,E){const F=[];for(const e of E){const [,c]=potentials(p,F);if(c[e.u]!==c[e.v])F.push(e);}return F;}
function blocks(P,Q,N){
  const d=gcd(P,Q),p=P/d,q=Q/d;
  return Array.from({length:d},(_,r)=>{
    const E=[];
    for(let b=r;b<Q;b+=d){
      let u=-1,z=0;
      for(let e=b;e<N;e+=Q){
        if(z===p)break;
        const a=((e%P)-r)/d;
        let row=0;while(a!==(q*row)%p)row++;
        if(!z)u=row;else assert.equal(row,(u+z)%p);
        z++;
      }
      if(z)E.push({id:b,u,v:(u+z)%p,w:Math.floor((u+z)/p)});
    }
    return E;
  });
}

const gv=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const z=[0n,0n],plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],minus=(a,b)=>[a[0]-b[0],a[1]-b[1]],mult=(a,k)=>[a[0]*k,a[1]*k],neg=a=>mult(a,-1n);
function bez(a,b){let x=1n,y=0n,u=0n,v=1n;while(b){const q=a/b;[a,b]=[b,a%b];[x,u]=[u,x-q*u];[y,v]=[v,y-q*v];}return a<0n?[-a,-x,-y]:[a,x,y];}
function basis(A){
 let a=0n,b=0n;
 for(const [x,y] of A){const [g,s,t]=bez(a,x);a=g;b=s*b+t*y;}
 if(!a){const d=A.reduce((g,[x,y])=>gv(g,y),0n);return d?[[0n,d]]:[];}
 const d=A.reduce((g,[x,y])=>gv(g,y-(x/a)*b),0n);
 if(d)b=(b%d+d)%d;
 return d?[[a,b],[0n,d]]:[[a,b]];
}
function smith(A){
 let d1=0n,d2=0n;
 for(let i=0;i<A.length;i++){const [x,y]=A[i];d1=gv(d1,gv(x,y));for(let j=0;j<i;j++)d2=gv(d2,x*A[j][1]-y*A[j][0]);}
 return !d1?[]:!d2?[d1]:[d1,d2/d1];
}
function pot(p,F){
 const adj=Array.from({length:p},()=>[]),V=Array(p),C=Array(p);
 for(const e of F){adj[e.u].push([e.v,e.W]);adj[e.v].push([e.u,neg(e.W)]);}
 for(let i=0;i<p;i++)if(!V[i]){
  V[i]=z;C[i]=i;const todo=[i];while(todo.length){const u=todo.pop();
   for(const [v,w] of adj[u])if(!V[v]){V[v]=plus(V[u],w);C[v]=i;todo.push(v);}
  }
 }
 return [V,C];
}
function mkForest(p,E){
 const f=[];for(const e of E){const [,C]=pot(p,f);if(C[e.u]!==C[e.v])f.push(e);}return f;
}
function dc(V,e){return minus(plus(e.W,V[e.u]),V[e.v]);}
function cycle(p,E){
 const F=mkForest(p,E),[V]=pot(p,F),S=new Set(F);
 return [F.length,E.filter(e=>!S.has(e)).map(e=>dc(V,e))];
}
function summarize(p,E,H){
 const [V,C]=pot(p,H),local=[],P=new Map();
 for(const e of E){
  const {u,v}=e,cu=C[u],cv=C[v],v0=dc(V,e);
  if(cu===cv){local.push(v0);continue;}
  const a=Math.min(cu,cv),b=Math.max(cu,cv),x=cu<cv?v0:neg(v0);
  const k=a+":"+b;
  if(!P.has(k))P.set(k,{u:a,v:b,W:x,dif:[]});
  else P.get(k).dif.push(minus(x,P.get(k).W));
 }
 const A=[...P.values()],Q=A.map(({u,v,W})=>({u,v,W})),[r,rel]=cycle(p,Q);
 const compressed=[...basis(local),...basis(A.flatMap(x=>basis(x.dif))),...rel];
 return [H.length+r,compressed,A.length,local.length+A.reduce((s,p)=>s+p.dif.length,0)];
}
assert.equal(smith([[1n,1n],[1n,-1n]]).join(),"1,2");
assert.equal(smith([[1n,0n],[0n,1n]]).join(),"1,1");
const counts={fixtures:0,multiCuts:0,rank2:0,nontrivial:0,fullCycleVectors:0,compressedVectors:0,smallerLatticeGeneratingSet:0,strictCoordinateLoss:null};
for(let P=3;P<=11;P++)for(let Q=3;Q<=11;Q++){
 const p=P/gcd(P,Q);
 for(let N=0;N<=p*Q;N+=1+(P+Q)%3){
  const blocksAt=blocks(P,Q,N);
  for(let j=0;j<blocksAt.length;j++){
   const E=blocksAt[j].map(e=>({...e,W:[BigInt(e.w),BigInt(((N+1)*(e.id+2)+3*e.u+e.v)%23-11)]}));
   const F=mkForest(p,E);
   for(const k of new Set([0,Math.min(2,F.length),Math.min(4,F.length)])){
    const H=F.filter((_,i)=>i>=k),[r,A]=cycle(p,E),[s,B,c,d]=summarize(p,E,H);
    const X=smith(A),Y=smith(B);
    assert.equal(X.join(),Y.join());assert.equal(r,s);assert.equal(JSON.stringify(basis(A),(_,v)=>typeof v==="bigint"?String(v):v),JSON.stringify(basis(B),(_,v)=>typeof v==="bigint"?String(v):v));
    counts.fixtures++;if(k>1)counts.multiCuts++;if(X.length===2)counts.rank2++;if(X.some(t=>t>1n))counts.nontrivial++;
    counts.fullCycleVectors+=A.length;counts.compressedVectors+=B.length;if(B.length<A.length)counts.smallerLatticeGeneratingSet++;
    if(!counts.strictCoordinateLoss&&X.length===2&&X[1]>1n&&[0,1].every(i=>A.reduce((a,v)=>gv(a,v[i]),0n)===1n))
      counts.strictCoordinateLoss={P,Q,N,block:j,k,smith:X.map(String),cycle:A.map(x=>x.map(String))};
   }
  }
 }
}
console.log(JSON.stringify(counts,null,2));
