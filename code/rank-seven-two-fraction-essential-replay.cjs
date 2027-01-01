'use strict';
// §154 uses the larger-side two-fraction reserve and mandatory comparable units on every disjunction.
// A surviving witness is only a relaxation witness; other pair choices remain possible.
const prior=typeof require==='function'?require('./rank-seven-unit-shift-mixed-replay.cjs'):prior161Module;
const newCatalogue=typeof require==='function'?require('./rank-seven-essential-slope-catalogue.cjs'):catalogueInput;
const edgeProfiles=typeof require==='function'?require('./larger-factor-fractional-reserve-replay.cjs').profiles:profileInput;
const {screen}=typeof require==='function'?require('./first-fractional-reverse-closure-replay.cjs'):replayModule;
const roots=p=>p.reduce((z,x,i)=>z|(x<0?1<<i:0),0),ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
const boundary=(p,U)=>p.map((v,i)=>i).filter(i=>(U>>i&1)&&(p[i]<0||!(U>>p[i]&1)));
function st(p,i){return p.reduce((s,_,j)=>{let k=j;while(k>=0&&k!==i)k=p[k];return s|(k===i?1<<j:0)},0)}
function pairs(p,u,U,leaf){if(u===U)return [[null,null]];let W=p.map((_,i)=>st(p,i)).filter(w=>!(w!==u&&(w&u)===u)&&(!leaf||!(w&roots(p))));let R=[];for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)if(!(W[i]&W[j]))R.push([W[i],W[j]]);return R;}
function forbid(p,U){let need=0;for(let i of boundary(p,U)){if(p[i]>=0)need|=1<<p[i];for(let j=0;j<p.length;j++)if(p[j]===p[i]&&!(U>>j&1))need|=1<<j;}return ideals(p).filter(I=>!(I&U)&&(I&need)===need)}
let profiles=[];for(let x of edgeProfiles){let Q=[1];for(let j=1;j<=x.n;j++)Q.push(((-x.w*(Q[j-1]||0)-x.u*(Q[j-x.m]||0))%3+3)%3);let edge=Q.map((v,j)=>v&&j?j:0).filter(Boolean);if(edge.length!==x.count-1)throw Error('edge count');let key=[x.m,x.n,...edge].join(',');if(!profiles.some(y=>y.key===key))profiles.push({...x,edge,key});}
let stats={middleTests:0,endpointTests:0,soleLargerTests:0,soleSmallerTests:0,middleWitness:0,endpointWitness:0,soleLargerWitness:0,soleSmallerWitness:0,completionCalls:0,completionSplits:0,completionEdges:0,completionDead:0,completionMaxDepth:0,strictProfileTests:0,edgeProfileTests:0,strictWitness:0,edgeWitness:0,twoFractionTests:0,sharedTests:0,soleTests:0,twoFractionWitness:0,sharedWitness:0,soleWitness:0,profilePatterns:profiles.length,inputShapes:0,inputModes:0,inputSubtreeCollisions:0,noPairRequired:0,eligiblePairChoices:0,pairChecks:0,pairFailed:0,subtreeRejected:0,subtreeRetained:0},out={},atlas={};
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
         const run=(extra,cap,extraIneq=[])=>{completionWitness=[];cap={...cap,chainMixed:cap.minA===2};
          if(!(cap.strictPattern||cap.edgePattern||cap.edge||cap.twoFractionCase))return screen(A,B,R,S,b.leaf,f.U,f.V,F,G,[...more,...extra],[...ineq,...extraIneq],{...common,...cap});
          function rec(rows,depth){stats.completionCalls++;stats.completionMaxDepth=Math.max(stats.completionMaxDepth,depth);if(depth>8)throw Error('rank branch depth');let split=null;
           let v=screen(A,B,R,S,b.leaf,f.U,f.V,F,G,[...more,...extra,...rows],[...ineq,...extraIneq],{...common,...cap,completeTargets:true,onBranch:x=>{split=x;}});
           if(v<=44){stats.completionDead++;return v;}if(!split){completionWitness=rows;return v;}stats.completionSplits++;let [ke,jd,D,epsMask,epsMult]=split.spec;
           for(let O of split.candidates){stats.completionEdges++;let terms=[];if(ke)terms.push({side:'A',mask:(1<<A.length)-1,scale:ke});if(jd)terms.push({side:'A',mask:f.U,scale:jd});if(epsMult)terms.push({side:'A',mask:epsMask,scale:epsMult});terms.push({side:'B',mask:O,scale:-D});let x=rec([...rows,{terms}],depth+1);if(x>44)return x;}return 0;
          }return rec([],0);
         };
         if(f.U===4){stats.twoFractionTests++;let prelim=run([],{A:1});if(prelim>44){
          let cases=[{name:'middle',sides:possibleLargerSides},...(possibleLargerSides.includes('B')?[{name:'endpoint',sides:['B']},{name:'sole-smaller',sides:['B']}]:[]),...(possibleLargerSides.includes('A')?[{name:'sole-larger',sides:['A']}]:[])];
          for(let x of cases){let key=({middle:'middle',endpoint:'endpoint','sole-larger':'soleLarger','sole-smaller':'soleSmaller'})[x.name];stats[key+'Tests']++;let v=run([],{A:1,sides:x.sides,twoFractionCase:x.name});if(v>44){kind={type:'two-fraction',essentialCase:x.name};stats[key+'Witness']++;stats.twoFractionWitness++;c=v;break;}}
         }}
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
function twoFractionControls(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 let profiles=0,pure=0,mixed=0,cancel=0,edgeFixtures=0,edgeSurvivors=0;
 for(let p of [2n,3n,5n]){const norm=(a,d)=>{if(!a)return[0n,0];while(d>0&&a%p===0n){a/=p;d--;}return[a,d]},add=(x,y)=>{let d=Math.max(x[1],y[1]);return norm(x[0]*p**BigInt(d-x[1])+y[0]*p**BigInt(d-y[1]),d)},mul=(x,y)=>norm(x[0]*y[0],x[1]+y[1]),neg=x=>[-x[0],x[1]],mod=x=>(x%p+p)%p;
  for(let delta=1;delta<=5;delta++)for(let eta=delta+1;eta<=2*delta+5;eta++)for(let e=eta+1;e<=eta+4;e++)for(let q=1;q<=3;q++){let h=q*Math.floor(eta/delta)+1,w=1n+BigInt(e)%(p-1n),u=1n+BigInt(delta)%(p-1n),P=Array.from({length:e+1},(_,i)=>i===0?[1n,0]:i===delta?[w,q]:i===eta?[u,h]:i===e?[1n,h+q]:[0n,0]),Q=[[1n,0]],limit=Math.min(e-1,2*eta-1);
   for(let t=1;t<=limit;t++){let a=[BigInt(t%3===0),0];for(let i=1;i<=t;i++)a=add(a,neg(mul(P[i],Q[t-i])));Q.push(a);}
   for(let j=1;j*delta<eta;j++){let x=Q[j*delta];assert(x[1]===j*q&&mod(x[0])===mod((-w)**BigInt(j)),'pure');pure++;}
   for(let j=0;j*delta<eta&&eta+j*delta<e;j++){let x=Q[eta+j*delta],d=h+j*q,v=mod((-1n)**BigInt(j+1)*BigInt(j+1)*u*w**BigInt(j));if(v){assert(x[1]===d&&mod(x[0])===v,'mixed');mixed++;}else{assert(x[1]<d,'cancel');cancel++;}}
   profiles++;
  }
 }
 for(let p of [2,3,5,7])for(let m=2;m<=24;m++)for(let n=1;n<m;n++)for(let w=1;w<p;w++)for(let u=1;u<p;u++){
  let Q=[1];for(let j=1;j<=n;j++)Q.push(((-w*Q[j-1])%p+p)%p);let H=Array(m+n+1).fill(0);for(let j=0;j<=n;j++)for(let [i,v] of [[0,1],[1,w],[m,u]])H[i+j]=(H[i+j]+v*Q[j])%p;edgeFixtures++;
  if(H.at(-1)&&H.slice(1,-1).every(x=>!x)){assert(m===2&&n===1,'larger trinomial residual');edgeSurvivors++;}
 }
 return {profiles,pure,mixed,cancel,edgeFixtures,edgeSurvivors};
}
const result={stats,out,atlas,totals,controls:twoFractionControls()};
if(typeof module!=='undefined'){module.exports=result;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(result));}
