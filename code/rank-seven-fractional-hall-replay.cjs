'use strict';
// §154 uses the larger-side two-fraction reserve and mandatory comparable units on every disjunction.
// A surviving witness is only a relaxation witness; other pair choices remain possible.
const prior=typeof require==='function'?require('./rank-seven-essential-slope-replay.cjs'):prior157Module;
const newCatalogue=typeof require==='function'?require('./rank-seven-essential-slope-catalogue.cjs'):catalogueInput;
const edgeProfiles=typeof require==='function'?require('./larger-factor-fractional-reserve-replay.cjs').profiles:profileInput;
const {screen}=typeof require==='function'?require('./first-fractional-reverse-closure-replay.cjs'):replayModule;
const roots=p=>p.reduce((z,x,i)=>z|(x<0?1<<i:0),0),ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
const boundary=(p,U)=>p.map((v,i)=>i).filter(i=>(U>>i&1)&&(p[i]<0||!(U>>p[i]&1)));
function st(p,i){return p.reduce((s,_,j)=>{let k=j;while(k>=0&&k!==i)k=p[k];return s|(k===i?1<<j:0)},0)}
function pairs(p,u,U,leaf){if(u===U)return [[null,null]];let W=p.map((_,i)=>st(p,i)).filter(w=>!(w!==u&&(w&u)===u)&&(!leaf||!(w&roots(p))));let R=[];for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)if(!(W[i]&W[j]))R.push([W[i],W[j]]);return R;}
function forbid(p,U){let need=0;for(let i of boundary(p,U)){if(p[i]>=0)need|=1<<p[i];for(let j=0;j<p.length;j++)if(p[j]===p[i]&&!(U>>j&1))need|=1<<j;}return ideals(p).filter(I=>!(I&U)&&(I&need)===need)}
let profiles=[];for(let x of edgeProfiles){let Q=[1];for(let j=1;j<=x.n;j++)Q.push(((-x.w*(Q[j-1]||0)-x.u*(Q[j-x.m]||0))%3+3)%3);let edge=Q.map((v,j)=>v&&j?j:0).filter(Boolean);if(edge.length!==x.count-1)throw Error('edge count');let key=[x.m,x.n,...edge].join(',');if(!profiles.some(y=>y.key===key))profiles.push({...x,edge,key});}
let stats={strictProfileTests:0,edgeProfileTests:0,strictWitness:0,edgeWitness:0,twoFractionTests:0,sharedTests:0,soleTests:0,twoFractionWitness:0,sharedWitness:0,soleWitness:0,profilePatterns:profiles.length,inputShapes:0,inputModes:0,inputSubtreeCollisions:0,noPairRequired:0,eligiblePairChoices:0,pairChecks:0,pairFailed:0,subtreeRejected:0,subtreeRetained:0},out={},atlas={};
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
         const run=(extra,cap,extraIneq=[])=>screen(A,B,R,S,b.leaf,f.U,f.V,F,G,[...more,...extra],[...ineq,...extraIneq],{...common,...cap});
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
         if(c>44){wit={A:a1===null?null:[a1,a2],B:b1===null?null:[b1,b2],fractionCase:kind};break outer;}stats.pairFailed++;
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
function hallControls(){
 let seed=1592027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
 const assert=(x,m)=>{if(!x)throw Error(m)};
 function maxMatch(rows,n,allow){let match=Array(n).fill(-1),size=0;function visit(i,seen){for(let j of rows[i])if(allow(j)&&!seen[j]){seen[j]=1;if(match[j]<0||visit(match[j],seen)){match[j]=i;return true;}}return false;}for(let i=0;i<rows.length;i++)if(visit(i,new Uint8Array(n)))size++;return size;}
 let graphs=0,feasible=0,hallFailures=0,costChecks=0,positiveCost=0,clashChecks=0,clashViolations=0,capProducts=0;
 for(let z=0;z<1500;z++){let n=1+rand(8),m=1+rand(7),rows=Array.from({length:m},()=>Array.from({length:n},(_,j)=>j).filter(()=>rand(3)>0)),S=new Set(Array.from({length:n},(_,j)=>j).filter(()=>rand(2)));
  let cost=Infinity,used=new Set,visits=0;function rec(i,c){if(i===m){cost=Math.min(cost,c);return;}for(let j of rows[i])if(!used.has(j)){used.add(j);rec(i+1,c+(S.has(j)?1:0));used.delete(j);}}rec(0,0);let full=maxMatch(rows,n,()=>true)===m;assert(full===Number.isFinite(cost),'Hall feasibility');graphs++;
  if(full){feasible++;let min=m-maxMatch(rows,n,j=>!S.has(j));assert(min===cost,'minimum fractional representatives');costChecks++;if(min>0)positiveCost++;}else if(rows.every(x=>x.length))hallFailures++;
 }
 for(let z=0;z<2000;z++){let A=new Map([[0,4]]),B=new Map([[0,4]]);for(let i=1;i<=4;i++){if(rand(2))A.set(i,1+rand(4));if(rand(2))B.set(i,1+rand(4));}let H=new Map;for(let [a,u] of A)for(let [b,v] of B)H.set(a+b,(H.get(a+b)||0)+u*v);let cap=[...H.values()].every(x=>x<=16);if(cap)capProducts++;
  for(let [a,u] of A)if(u===4)for(let [b,v] of B)if(v===4)for(let [x,w] of A)for(let [y,q] of B)if(q<4){clashChecks++;if(a+b===x+y){assert(H.get(a+b)>16&&!cap,'unit/strict clash');clashViolations++;}}
 }
 return {graphs,feasible,hallFailures,costChecks,positiveCost,clashChecks,clashViolations,capProducts};
}
const result={stats,out,atlas,totals,controls:hallControls()};
if(typeof module!=='undefined'){module.exports=result;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(result));}
