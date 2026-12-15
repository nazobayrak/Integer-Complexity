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
const totals={matrices:0,blocks:0,cuts:0,bridges:0,swaps:0,distinctGcdCuts:0,referenceOnlyInsufficient:null,oldGcdInsufficient:null,refSignControls:0,multiReplacementCuts:0,edgeVisits:{summaryConstruction:0,fullSwapRebuild:0}};
for(let P=1;P<=11;P++)for(let Q=1;Q<=11;Q++){
  const p=P/gcd(P,Q);
  for(let N=0;N<=p*Q;N++){
    totals.matrices++;
    for(const E of blocks(P,Q,N)){
      totals.blocks++;
      const F=forest(p,E),S=new Set(F);
      const [old]=potentials(p,F),outs=E.filter(e=>!S.has(e));
      const oldGcd=gcdAll(outs.map(e=>discrepancy(old,e)));
      for(const f of F){
        totals.cuts++;
        const remaining=F.filter(e=>e!==f),[,cut]=potentials(p,remaining);
        const side=cut[f.v];
        const non=[],cross=[];
        for(const e of outs){
          const s=Number(cut[e.v]===side)-Number(cut[e.u]===side);
          const delta=discrepancy(old,e);
          if(s)cross.push([e,s*delta,s]);else non.push(delta);
        }
        totals.edgeVisits.summaryConstruction+=outs.length;
        if(!cross.length){totals.bridges++;continue;}
        if(cross.length>1)totals.multiReplacementCuts++;
        const h=gcdAll(non),ref=cross[0][1],k=gcdAll(cross.map(([,x])=>x-ref)),gs=new Set();
        const D=E.filter(e=>e!==f),Ffresh=forest(p,D),Fresh=new Set(Ffresh),[freshPhi]=potentials(p,Ffresh);
        assert.equal(gcd(h,k),gcdAll(D.filter(e=>!Fresh.has(e)).map(e=>discrepancy(freshPhi,e))));
        for(const [e,a,s] of cross){
          totals.swaps++;if(s<0)totals.refSignControls++;
          const fresh=[...remaining,e],fs=new Set(fresh),[phi]=potentials(p,fresh);
          const applicable=E.filter(x=>x!==f&&!fs.has(x));
          totals.edgeVisits.fullSwapRebuild+=applicable.length;
          const exact=gcdAll(applicable.map(x=>discrepancy(phi,x)));
          const pred=gcd(h,k);assert.equal(exact,pred);assert.equal(gcd(k,ref-a),k);
          assert.equal(pred,gcd(gcd(h,gcdAll(cross.map(([,x])=>-x+cross.at(-1)[1]))),-cross.at(-1)[1]+a));
          gs.add(pred);
          if(!totals.oldGcdInsufficient&&oldGcd!==pred)totals.oldGcdInsufficient={P,Q,N,removed:f.id,oldGcd,newGcd:pred,h,k,cross:cross.map(([x,a])=>[x.id,a])};
          if(!totals.referenceOnlyInsufficient && gcd(h,ref)!==pred && cross.length>1)
            totals.referenceOnlyInsufficient={P,Q,N,removed:f.id,replacement:e.id,oldGcd,cross:cross.map(([x,a])=>[x.id,a]),h,k,correct:pred,referenceOnly:gcd(h,ref),edges:E};
        }
        if(gs.size>1)totals.distinctGcdCuts++;
      }
    }
  }
}
console.log(JSON.stringify(totals,null,2));
