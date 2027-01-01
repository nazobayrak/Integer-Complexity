'use strict';
// §154 uses the larger-side two-fraction reserve and mandatory comparable units on every disjunction.
// A surviving witness is only a relaxation witness; other pair choices remain possible.
const prior=typeof require==='function'?require('./rank-seven-fractional-hall-replay.cjs'):prior159Module;
const newCatalogue=typeof require==='function'?require('./rank-seven-essential-slope-catalogue.cjs'):catalogueInput;
const edgeProfiles=typeof require==='function'?require('./larger-factor-fractional-reserve-replay.cjs').profiles:profileInput;
const {screen}=typeof require==='function'?require('./first-fractional-reverse-closure-replay.cjs'):replayModule;
const roots=p=>p.reduce((z,x,i)=>z|(x<0?1<<i:0),0),ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
const boundary=(p,U)=>p.map((v,i)=>i).filter(i=>(U>>i&1)&&(p[i]<0||!(U>>p[i]&1)));
function st(p,i){return p.reduce((s,_,j)=>{let k=j;while(k>=0&&k!==i)k=p[k];return s|(k===i?1<<j:0)},0)}
function pairs(p,u,U,leaf){if(u===U)return [[null,null]];let W=p.map((_,i)=>st(p,i)).filter(w=>!(w!==u&&(w&u)===u)&&(!leaf||!(w&roots(p))));let R=[];for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)if(!(W[i]&W[j]))R.push([W[i],W[j]]);return R;}
function forbid(p,U){let need=0;for(let i of boundary(p,U)){if(p[i]>=0)need|=1<<p[i];for(let j=0;j<p.length;j++)if(p[j]===p[i]&&!(U>>j&1))need|=1<<j;}return ideals(p).filter(I=>!(I&U)&&(I&need)===need)}
let profiles=[];for(let x of edgeProfiles){let Q=[1];for(let j=1;j<=x.n;j++)Q.push(((-x.w*(Q[j-1]||0)-x.u*(Q[j-x.m]||0))%3+3)%3);let edge=Q.map((v,j)=>v&&j?j:0).filter(Boolean);if(edge.length!==x.count-1)throw Error('edge count');let key=[x.m,x.n,...edge].join(',');if(!profiles.some(y=>y.key===key))profiles.push({...x,edge,key});}
let stats={completionCalls:0,completionSplits:0,completionEdges:0,completionDead:0,completionMaxDepth:0,strictProfileTests:0,edgeProfileTests:0,strictWitness:0,edgeWitness:0,twoFractionTests:0,sharedTests:0,soleTests:0,twoFractionWitness:0,sharedWitness:0,soleWitness:0,profilePatterns:profiles.length,inputShapes:0,inputModes:0,inputSubtreeCollisions:0,noPairRequired:0,eligiblePairChoices:0,pairChecks:0,pairFailed:0,subtreeRejected:0,subtreeRetained:0},out={},atlas={};
for(let [shape,data] of Object.entries(prior.atlas)){let {A,B,kept,possibleLargerSides}=data;if(!(A.length===3&&A.every((v,i)=>v===i-1))){atlas[shape]=data;continue;}let p=A.length+'+'+B.length,z=out[p]??={remainingShapes:0,remainingModes:0,remainingLeafBranches:0,remainingFractionBranches:0,remainingStrictGroups:0,remainingOldCollisions:0,remainingSubtreeCollisions:0};stats.inputShapes++;let modes=[];
 for(let mode of kept){let {R,S,branches}=mode;stats.inputModes++;let bb=[];
  for(let b of branches){let fr=[];
   for(let f of b.fr){let gg=[];
    for(let g of f.strict){let cc=[];
     for(let q of g.collisions){let ss=[];
      for(let x of q.sub){stats.inputSubtreeCollisions++;
       let aa=pairs(A,x.u,f.U,b.leaf),bb0=pairs(B,x.v,f.V,b.leaf),wit=null;
       stats.eligiblePairChoices+=aa.length*bb0.length;
       if(x.u===f.U&&x.v===f.V)stats.noPairRequired++;
       outer:for(let [a1,a2] of aa)for(let [b1,b2] of bb0){stats.pairChecks++;
         let F=new Set([...forbid(A,f.U),...forbid(A,g.u),...forbid(A,x.u)]),G=new Set([...forbid(B,f.V),...forbid(B,g.v),...forbid(B,x.v)]);
         let more=[],ineq=[];if(q.u2!==null)more.push({side:'A',m:g.u,n:q.u2});if(q.v2!==null)more.push({side:'B',m:g.v,n:q.v2});if(x.u2!==null)more.push({side:'A',m:x.u,n:x.u2});if(x.v2!==null)more.push({side:'B',m:x.v,n:x.v2});
         if(a1!==null){for(let i of [...forbid(A,a1),...forbid(A,a2)])F.add(i);more.push({side:'A',m:a1,n:a2});ineq.push({side:'A',m:a1,n:x.u});}
         if(b1!==null){for(let i of [...forbid(B,b1),...forbid(B,b2)])G.add(i);more.push({side:'B',m:b1,n:b2});ineq.push({side:'B',m:b1,n:x.v});}
         let c=0,kind=null;
         const common={reserve:true,hall:true,sides:possibleLargerSides,A:2};
         let completionWitness=[];
         const run=(extra,cap,extraIneq=[])=>{completionWitness=[];
          if(!(cap.strictPattern||cap.edgePattern||cap.edge))return screen(A,B,R,S,b.leaf,f.U,f.V,F,G,[...more,...extra],[...ineq,...extraIneq],{...common,...cap});
          function rec(rows,depth){stats.completionCalls++;stats.completionMaxDepth=Math.max(stats.completionMaxDepth,depth);if(depth>8)throw Error('rank branch depth');let split=null;
           let v=screen(A,B,R,S,b.leaf,f.U,f.V,F,G,[...more,...extra,...rows],[...ineq,...extraIneq],{...common,...cap,completeTargets:true,onBranch:x=>{split=x;}});
           if(v<=44){stats.completionDead++;return v;}if(!split){completionWitness=rows;return v;}stats.completionSplits++;let [ke,jd,D]=split.spec;
           for(let O of split.candidates){stats.completionEdges++;let terms=[];if(ke)terms.push({side:'A',mask:(1<<A.length)-1,scale:ke});if(jd)terms.push({side:'A',mask:f.U,scale:jd});terms.push({side:'B',mask:O,scale:-D});let x=rec([...rows,{terms}],depth+1);if(x>44)return x;}return 0;
          }return rec([],0);
         };
         if(f.U===4){stats.twoFractionTests++;c=run([],{A:1});if(c>44){kind={type:'two-fraction'};stats.twoFractionWitness++;}}
         if(c<=44&&possibleLargerSides.includes('B')){
          const wholeA=(1<<A.length)-1,wholeB=(1<<B.length)-1;
          for(let I of ideals(B)){let O=wholeB^I;if(!O||O===wholeB)continue;stats.sharedTests++;let commonEq=[{side:'AB',m:wholeA,n:O}],baseCap={sides:['B'],minA:2,sharedB:O,essentialStripe:true};
          let s=run(commonEq,baseCap);if(s<=44)continue;
          for(let P of newCatalogue.strict){if(P.count>ideals(B).length)continue;stats.strictProfileTests++;let v=run([...commonEq,{side:'AB',m:wholeA,n:wholeB,scaleM:P.J}],{...baseCap,strictPattern:P},[{side:'A',m:f.U,n:wholeA,scaleM:P.L,strict:true},{side:'A',m:wholeA,n:f.U,scaleN:P.L+1}]);if(v>44){kind={type:'shared-strict-slope',O,J:P.J,L:P.L};c=v;stats.strictWitness++;break;}}
          if(c<=44)for(let P of newCatalogue.patterns){if(P.count>ideals(B).length)continue;stats.edgeProfileTests++;let v=run([...commonEq,{side:'A',m:wholeA,n:f.U,scaleM:P.D,scaleN:P.E},{side:'AB',m:f.U,n:wholeB,scaleM:P.F,scaleN:P.D}],{...baseCap,edgePattern:P});if(v>44){kind={type:'shared-edge-slope',O,E:P.E,D:P.D,F:P.F,edge:P.edge};c=v;stats.edgeWitness++;break;}}
          if(c>44){stats.sharedWitness++;break;}}
          if(c<=44)for(let x of profiles){if(x.count>ideals(B).length)continue;stats.soleTests++;let s=run([{side:'A',m:wholeA,n:f.U,scaleN:x.m},{side:'AB',m:f.U,n:wholeB,scaleM:x.n}],{sides:['B'],minA:2,edge:x.edge,lossB:Math.max(3,x.count-1)});if(s>44){kind={type:'sole-edge',m:x.m,n:x.n,edge:x.edge};c=s;stats.soleWitness++;break;}}
         }
         if(c>44){wit={A:a1===null?null:[a1,a2],B:b1===null?null:[b1,b2],fractionCase:{...kind,completionRows:completionWitness}};break outer;}stats.pairFailed++;
       }
       if(wit){stats.subtreeRetained++;z.remainingSubtreeCollisions++;ss.push({...x,earliestPairRelaxationWitness:wit});}else stats.subtreeRejected++;
      }
      if(ss.length){cc.push({...q,sub:ss});z.remainingOldCollisions++;}
     }
     if(cc.length){gg.push({...g,collisions:cc});z.remainingStrictGroups++;}
    }
    if(gg.length){fr.push({...f,strict:gg});z.remainingFractionBranches++;}
   }
   if(fr.length){bb.push({leaf:b.leaf,fr});z.remainingLeafBranches++;}
  }
  if(bb.length){modes.push({...mode,branches:bb});z.remainingModes++;}
 }
 if(modes.length){z.remainingShapes++;atlas[shape]={A,B,kept:modes,possibleLargerSides};}
}
const totals=Object.values(atlas).reduce((s,v)=>{s.shapes++;s.modes+=v.kept.length;for(let m of v.kept)for(let b of m.branches)s.fractionBranches+=b.fr.length;return s},{shapes:0,modes:0,fractionBranches:0});
function completionControls(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 let seed=1602027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
 let fixtures=0,numeric=0,valid=0,covered=0,nodes=0,terminals=0,branches=0,maxDepth=0;
 for(let z=0;z<500;z++){let dim=2+rand(3),n=2+rand(4),m=1+rand(3),form=()=>Array.from({length:dim},()=>BigInt(rand(4))),C=Array.from({length:n},form),T=Array.from({length:m},form);
  let leaves=[];function walk(c,t,rows){nodes++;maxDepth=Math.max(maxDepth,rows.length);assert(rows.length<=dim-1,'rank depth');let pick=-1,opts=null;
   for(let i=0;i<t.length;i++){let d=c.map(v=>sub(t[i],v));if(d.some(v=>v.every(x=>x===0n)))continue;let a=d.map((v,j)=>({v,j})).filter(x=>x.v.some(y=>y>0n)&&x.v.some(y=>y<0n));if(!a.length)return;if(!opts||a.length<opts.length){pick=i;opts=a;}}
   if(pick<0){leaves.push(rows);terminals++;return;}
   for(let {v,j} of opts){let pivot=v.findIndex(x=>x!==0n);if(v[pivot]<0n)v=v.map(x=>-x);let g=v.reduce((s,x)=>gcd(s,x),0n);v=v.map(x=>x/g);let proj=w=>w.map((x,i)=>v[pivot]*x-w[pivot]*v[i]),all=[...c,...t].map(proj);g=all.flat().reduce((s,x)=>gcd(s,x),0n)||1n;all=all.map(v=>v.map(x=>x/g));branches++;walk(all.slice(0,n),all.slice(n),[...rows,sub(T[pick],C[j])]);}
  }walk(C,T,[]);
  function check(w){if(w.length<dim){for(let i=1;i<=4;i++)check([...w,BigInt(i)]);return;}numeric++;if(T.every(t=>C.some(c=>dot(t,w)===dot(c,w)))){valid++;assert(leaves.some(rows=>rows.every(row=>dot(row,w)===0n)),'uncovered assignment');covered++;}}
  check([]);fixtures++;
 }
 return {fixtures,numeric,valid,covered,nodes,terminals,branches,maxDepth};
}
const result={stats,out,atlas,totals,controls:completionControls()};
if(typeof module!=='undefined'){module.exports=result;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(result));}
