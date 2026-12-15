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

// Return total cyclic incidence rank as well as winding gcd.
function evaluate(p,E) {
 const F=forest(p,E),[phi]=potentials(p,F),S=new Set(F);
 return [F.length,gcdAll(E.filter(e=>!S.has(e)).map(e=>discrepancy(phi,e)))];
}
function prepare(p,E,id) {
 const F=forest(p,E),S=new Set(F),f=E.find(e=>e.id===id),tree=S.has(f),[phi]=potentials(p,F);
 const leaves=tree?F.filter(e=>e!==f):F;
 const [,cut]=potentials(p,leaves);
 const all=E.filter(e=>!S.has(e)&&e!==f);
 let h=0,k=0,ref=null;
 const pair=tree?[cut[f.u],cut[f.v]]:null;
 function sign(u,v){return !tree?0:cut[u]===pair[0]&&cut[v]===pair[1]?1:cut[u]===pair[1]&&cut[v]===pair[0]?-1:0}
 for(const e of all){
  const s=sign(e.u,e.v),a=s*discrepancy(phi,e);
  if(!s){h=gcd(h,discrepancy(phi,e));continue}
  if(ref===null)ref=a;
  else k=gcd(k,a-ref);
 }
 const rank=F.length-Number(tree&&ref===null),g=gcd(h,k);
 return {stats:[tree,ref,h,k], hasCrossingCycle(e){return !!e&&ref!==null&&!!sign(e.u,e.v);}, update(e){
  if(!e)return [rank,g];
  if(cut[e.u]===cut[e.v])return [rank,gcd(g,discrepancy(phi,e))];
  const s=sign(e.u,e.v);
  if(s&&ref!==null)return [rank,gcd(g,ref-s*discrepancy(phi,e))];
  return [rank+1,g];
 },visits:all.length};
}
const counters={prefixSteps:0,changedBlocks:0,treeReplacements:0,nonTreeReplacements:0,newColumns:0,rankUp:0,rankDown:0,gcdChanges:0,variants:0,treeVariants:0,summaryScans:0,freshScans:0};
const found={};
for(let P=1;P<=10;P++)for(let Q=1;Q<=10;Q++){
 const d=gcd(P,Q),p=P/d;
 let pre=blocks(P,Q,0);
 for(let N=1;N<=p*Q;N++){
  const now=blocks(P,Q,N);
  counters.prefixSteps++;
  const b=(N-1)%Q,index=b%d,B=now[index],A=pre[index];
  if(JSON.stringify(A)===JSON.stringify(B))throw Error("changed block missing");
  for(let j=0;j<d;j++)if(j!==index)assert.equal(JSON.stringify(pre[j]),JSON.stringify(now[j]));
  const old=A.find(e=>e.id===b), next=B.find(e=>e.id===b), gone=A.filter(e=>e.id!==b);
  const packet=prepare(p,A,b),[tree,ref,h,k]=packet.stats;
  const actual=packet.update(next),control=evaluate(p,B),before=evaluate(p,A);
  assert.equal(actual.join(),control.join());
  counters.changedBlocks++;
  if(!old)counters.newColumns++;
  else if(tree)counters.treeReplacements++;
  else counters.nonTreeReplacements++;
  if(actual[0]>before[0])counters.rankUp++;
  if(actual[0]<before[0])counters.rankDown++;
  if(actual[1]!==before[1]){
   counters.gcdChanges++;
   const name=tree?"treeGcdChange":"ordinaryGcdChange";
   if(!found[name])found[name]={P,Q,N,b,before,after:actual,h,k,ref};
  }
  if(packet.hasCrossingCycle(next)&&gcd(h,k)!==actual[1]&&!found.actualCrossingInsertion)
   found.actualCrossingInsertion={P,Q,N,b,before,after:actual,afterDeletionGcd:gcd(h,k),h,k,ref};
  if(tree){
   counters.summaryScans+=packet.visits;
   for(let z=0;z<=p;z++){
    const u=old.u,e=z?{id:b,u,v:(u+z)%p,w:Math.floor((u+z)/p)}:null;
    const repaired=e?[...gone,e]:gone,newPair=packet.update(e);
    assert.equal(newPair.join(),evaluate(p,repaired).join());
    counters.variants++;counters.treeVariants++;
    counters.freshScans+=repaired.length;
    if(packet.hasCrossingCycle(e)&&gcd(h,k)!==newPair[1]&&!found.variantCrossingInsertion)
     found.variantCrossingInsertion={P,Q,N,b,z,old,next:e,before,after:newPair,afterDeletionGcd:gcd(h,k),h,k,ref};
   }
  }
  pre=now;
 }
}
console.log(JSON.stringify({counters,found},null,2));
