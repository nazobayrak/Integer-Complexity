'use strict';
// §154 uses the larger-side two-fraction reserve and mandatory comparable units on every disjunction.
// A surviving witness is only a relaxation witness; other pair choices remain possible.
const prior=typeof require==='function'?require('./rank-seven-pure-fifteen-prefix-support-replay.cjs'):prior226Module;
const newCatalogue=typeof require==='function'?require('./rank-seven-essential-slope-catalogue.cjs'):catalogueInput;
const edgeProfiles=typeof require==='function'?require('./larger-factor-fractional-reserve-replay.cjs').profiles:profileInput;
const {screen}=typeof require==='function'?require('./first-fractional-reverse-closure-replay.cjs'):replayModule;
const gapCatalogue=typeof require==='function'?require('../tables/rank-seven-primitive-gap-queue-catalogue-189.json'):gapCatalogueInput;
if(gapCatalogue.p!==3||gapCatalogue.M!==24||gapCatalogue.Dmin!==6||gapCatalogue.Dmax!==575||gapCatalogue.scope!=='primitive-coprime-essential-gap-a=1'||gapCatalogue.total.profiles!==38311668||gapCatalogue.total.returns.length!==0)throw Error('exhaustive essential gap catalogue scope');
const dominatedCatalogue=typeof require==='function'?require('../tables/rank-seven-dominated-endpoint-catalogue-191.json'):dominatedCatalogueInput;
const indexedCatalogue=typeof require==='function'?require('../tables/rank-seven-nontrivial-index-catalogue-192.json'):indexedCatalogueInput;
if(dominatedCatalogue.p!==3||dominatedCatalogue.M!==24||dominatedCatalogue.Dmin!==6||dominatedCatalogue.Dmax!==24||dominatedCatalogue.scope!=='primitive-coprime-dominated-endpoint-a=1'||dominatedCatalogue.total.profiles!==1013468||dominatedCatalogue.total.returns.length!==0)throw Error('exhaustive dominated endpoint catalogue scope');
if(indexedCatalogue.p!==3||indexedCatalogue.M!==24||indexedCatalogue.Dmin!==6||indexedCatalogue.Dmax!==575||indexedCatalogue.amin!==2||indexedCatalogue.amax!==10||indexedCatalogue.scope!=='nontrivial-lower-grid-index'||indexedCatalogue.total.profiles!==16659112||indexedCatalogue.total.returns.length!==0)throw Error('exhaustive nontrivial index catalogue scope');
const roots=p=>p.reduce((z,x,i)=>z|(x<0?1<<i:0),0),ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
const boundary=(p,U)=>p.map((v,i)=>i).filter(i=>(U>>i&1)&&(p[i]<0||!(U>>p[i]&1)));
function st(p,i){return p.reduce((s,_,j)=>{let k=j;while(k>=0&&k!==i)k=p[k];return s|(k===i?1<<j:0)},0)}
function pairs(p,u,U,leaf){if(u===U)return [[null,null]];let W=p.map((_,i)=>st(p,i)).filter(w=>!(w!==u&&(w&u)===u)&&(!leaf||!(w&roots(p))));let R=[];for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)if(!(W[i]&W[j]))R.push([W[i],W[j]]);return R;}
function forbid(p,U){let need=0;for(let i of boundary(p,U)){if(p[i]>=0)need|=1<<p[i];for(let j=0;j<p.length;j++)if(p[j]===p[i]&&!(U>>j&1))need|=1<<j;}return ideals(p).filter(I=>!(I&U)&&(I&need)===need)}
const soleLargerCatalogue=typeof require==='function'?require('./rank-seven-larger-tetranomial-residual-catalogue.cjs'):soleLargerInput;
if(soleLargerCatalogue.p!==3||soleLargerCatalogue.M!==24||soleLargerCatalogue.rows.some(x=>x.m!==x.j+1))throw Error('mirror catalogue');
const twoGeneratorCatalogue=typeof require==='function'?require('./rank-seven-two-generator-smaller-cofactor-catalogue.cjs'):twoGeneratorInput;
if(twoGeneratorCatalogue.p!==3||twoGeneratorCatalogue.M!==24||twoGeneratorCatalogue.rows.some(x=>x.D!==1||x.E!==x.J+1))throw Error('two-generator catalogue');
const endpointCatalogue=typeof require==='function'?require('./rank-seven-dominated-middle-endpoint-catalogue.cjs'):endpointInput;
const soleSmallerCatalogue=typeof require==='function'?require('./rank-seven-sole-smaller-tetranomial-catalogue.cjs'):soleSmallerInput;
if(soleSmallerCatalogue.p!==3||soleSmallerCatalogue.M!==24)throw Error('sole smaller scope');
const halfCatalogue=typeof require==='function'?require('./rank-seven-half-edge-catalogue.cjs'):halfInput;
if(halfCatalogue.p!==3||halfCatalogue.M!==24||halfCatalogue.essential.rows.length)throw Error('half catalogue scope');
const lowDen=typeof require==='function'?require('./rank-seven-low-denominator-edge-catalogue.cjs'):lowDenInput;
if(lowDen.p!==3||lowDen.M!==24)throw Error('low denominator catalogue');
let profiles=[];for(let x of edgeProfiles){let Q=[1];for(let j=1;j<=x.n;j++)Q.push(((-x.w*(Q[j-1]||0)-x.u*(Q[j-x.m]||0))%3+3)%3);let edge=Q.map((v,j)=>v&&j?j:0).filter(Boolean);if(edge.length!==x.count-1)throw Error('edge count');let key=[x.m,x.n,...edge].join(',');if(!profiles.some(y=>y.key===key))profiles.push({...x,edge,key});}
const offEdgeDigits=new Map;for(let x of edgeProfiles){let Q=[1];for(let j=1;j<=x.n;j++)Q.push(((-x.w*(Q[j-1]||0)-x.u*(Q[j-x.m]||0))%3+3)%3);let edge=Q.map((v,j)=>v&&j?j:0).filter(Boolean),key=[x.m,x.n,...edge].join(','),sq=Q.reduce((s,v,j)=>s+v*Q[x.n-j],0)%3;if(!offEdgeDigits.has(key))offEdgeDigits.set(key,[]);offEdgeDigits.get(key).push(sq);}
const offEdgeClosed=new Set([...offEdgeDigits].filter(([,v])=>v.every(Boolean)).map(([k])=>k));if(offEdgeDigits.size!==27||offEdgeClosed.size!==14)throw Error('off-edge terminal catalogue extent');
const adjacentClosed=new Set(['3,2,5','3,2,13','3,2,29','3,2,10','3,2,23','4,3,9','4,3,22']);
const earlyOneLineDigits=new Map;for(let x of edgeProfiles){let Q=[1];for(let j=1;j<=x.n;j++)Q.push(((-x.w*(Q[j-1]||0)-x.u*(Q[j-x.m]||0))%3+3)%3);let edge=Q.map((v,j)=>v&&j?j:0).filter(Boolean),key=[x.m,x.n,...edge].join(','),ok=[x.n,x.n-1].some(j=>Q.slice(0,j+1).reduce((s,v,i)=>s+v*Q[j-i],0)%3);if(!earlyOneLineDigits.has(key))earlyOneLineDigits.set(key,[]);earlyOneLineDigits.get(key).push(ok);}
const earlyOneLineClosed=new Set([...earlyOneLineDigits].filter(([,v])=>v.every(Boolean)).map(([k])=>k));if(earlyOneLineClosed.size!==19)throw Error('one-line shifted window catalogue');
function largerLines(M){let out=[],seen=new Set;function add(row,terminal=false){let d=row.reduce((x,y)=>{let a=Math.abs(x),b=Math.abs(y);while(b){let t=a%b;a=b;b=t;}return a;},0);if(terminal&&d!==1)return;row=row.map(x=>x/d);if(row.find(x=>x!==0)<0)row=row.map(x=>-x);let key=row.join(',');if(!seen.has(key)){seen.add(key);out.push(row);}}
 function unit(a,b,c){while(a||b||c){if(a%3+b%3+c%3>=3)return false;a=Math.floor(a/3);b=Math.floor(b/3);c=Math.floor(c/3);}return true;}
 add([1,0,-2]);for(let a=0;a<=2;a++)for(let c=0;c<=5-2*a;c++)for(let b=0;b<=(5-2*a-c)*M;b++){if(a===2&&(!b||c))continue;if(a===1&&c>=2)continue;if(a===0&&c===5)continue;if(!unit(a,b,c))continue;if((2-a===0&&b===0)||(b===0&&c<=2-a))continue;add([2-a,-b,1-c],true);}
 for(let a=1;a<=2;a++)for(let c=a+1;c<=4;c++)for(let b=1;b<(c-a)*M;b++)add([a,b,-c]);
 return out;}
function ratioCell(line,k,high,excludeGrid=false){let [A,B,C]=line,lo=[k,1,true],hi=[k+1,1,false],ok=true;const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];function ge(p,q,strict=false){if(!q){if(p<0||strict&&p===0)ok=false;return;}let v=q>0?[-p,q,strict]:[p,-q,strict];if(q>0){let c=cmp(v,lo);if(c>0||c===0&&v[2])lo=v;}else{let c=cmp(v,hi);if(c<0||c===0&&v[2])hi=v;}}
 if(A===0){ge(B,C);ge(-B,-C);}else{ge(-B,-C-A,true);ge(B,C+2*A);if(high)ge(-A-B,-C-A,true);else ge(A+B,C+A);if(excludeGrid&&k===1)ge(4*A+B,C,true);}
 let c=cmp(lo,hi);return ok&&(c<0||c===0&&!lo[2]&&!hi[2]);}
let stats={unitStrictProfiles:0,unitL1Pre:[0,0],unitL1Prefix:[0,0],unitL1Witness:[0,0],unitL2Tests:[0,0],unitL2Witness:[0,0],longGridProfiles:0,longGridTests:[0,0,0,0,0],longGridWitnesses:[0,0,0,0,0],longGridPrefixTests:[0,0],untouched:0,shiftedRetest:0,shiftedBaseTests:0,shiftedBasePass:0,shiftedRunTests:[0,0,0],shiftedRunWitnesses:[0,0,0],twoGridProfiles:0,twoGridTests:[0,0,0,0,0],twoGridWitnesses:[0,0,0,0,0],gridTwoTargets:0,gridTwoWitnesses:0,essentialGapExcluded:0,dominatedGapExcluded:0,indexedGapExcluded:0,forcedTopTests:0,forcedTopDuals:0,doubleClassDuplicate:0,doubleSpanDead:0,doubleFieldCacheHits:0,doubleUniqueFields:0,thirdClassDuplicate:0,thirdFieldCacheHits:0,thirdUniqueFields:0,thirdCompCalls:0,thirdCompBefore:0,thirdCompAfter:0,thirdCompTests:0,thirdCompResolved:0,thirdCalls:0,exactDoubleContexts:0,exactDoubleConsistent:0,thirdWide:0,thirdCap:0,thirdFieldTests:0,thirdFieldPass:0,thirdDead:0,exactThirdContexts:0,relaxedThirdContexts:0,compCalls:0,compBefore:0,compAfter:0,compTests:0,compAccepted:0,compRedundant:0,compCap:0,compResolved:0,tripleGeometryTests:0,triplePosDead:0,tripleFormDead:0,tripleDependent:0,secondCalls:0,secondConsistent:0,secondWide:0,secondDead:0,doubleContexts:0,doubleCap:0,doubleFieldTests:0,doubleFieldPass:0,pairGeometryTests:0,pairGeometryDead:0,pairContexts:0,pairFieldTests:0,pairFieldDead:0,childContexts:0,childChecks:0,childDead:0,childUnknown:0,childOverflow:0,planeGeometryTests:0,planeGeometryDead:0,planeFieldTests:0,planeFieldPass:0,rank3Dead:0,rank3Skipped:0,geometryTested:0,geometryDead:0,componentDead:0,lineTests:0,lineDead:0,rankDead:0,dualCalls:0,dualFieldTests:0,dualDead:0,dualConsistent:0,dualBranches:0,dualEdges:0,dualUnknown:0,middleLowDenProfiles:0,middleHalfCatalogueProfiles:0,middleEdgeProfiles:0,middleStrictProfiles:0,middleEqualLowProfiles:0,middleBothProfiles:0,middleProfileWitnesses:{},soleSmallerOffEdgeProfiles:0,soleSmallerOnEdgeProfiles:0,soleSmallerOffEdgeWitness:0,soleSmallerOnEdgeWitness:0,endpointStrictProfiles:0,endpointEqualProfiles:0,endpointStrictWitness:0,endpointEqualWitness:0,middleTests:0,endpointTests:0,soleLargerTests:0,soleSmallerTests:0,middleWitness:0,endpointWitness:0,soleLargerWitness:0,soleSmallerWitness:0,completionCalls:0,completionSplits:0,completionEdges:0,completionDead:0,completionMaxDepth:0,strictProfileTests:0,edgeProfileTests:0,strictWitness:0,edgeWitness:0,twoFractionTests:0,sharedTests:0,soleTests:0,twoFractionWitness:0,sharedWitness:0,soleWitness:0,profilePatterns:profiles.length,inputShapes:0,inputModes:0,inputSubtreeCollisions:0,noPairRequired:0,eligiblePairChoices:0,pairChecks:0,pairFailed:0,subtreeRejected:0,subtreeRetained:0},out={},atlas={};
for(let [shape,data] of Object.entries(prior.atlas)){let {A,B,kept,possibleLargerSides}=data;if(!(A.length===3&&A.every((v,i)=>v===i-1))){atlas[shape]=data;continue;}if(ideals(B).length>soleLargerCatalogue.M)throw Error('catalogue support scope');let p=A.length+'+'+B.length,z=out[p]??={remainingShapes:0,remainingModes:0,remainingLeafBranches:0,remainingFractionBranches:0,remainingStrictGroups:0,remainingOldCollisions:0,remainingSubtreeCollisions:0};stats.inputShapes++;let modes=[];
 for(let mode of kept){let {R,S,branches}=mode;stats.inputModes++;let bb=[];
  for(let b of branches){let fr=[];
   for(let f of b.fr){let gg=[];
    for(let g of f.strict){let cc=[];
     for(let q of g.collisions){let ss=[];
      for(let x of q.sub){stats.inputSubtreeCollisions++;let fc=x.earliestPairRelaxationWitness?.fractionCase,dt=fc?.detail;if(!(f.U===4&&fc?.type==='two-fraction'&&fc.essentialCase==='middle'&&dt?.type==='strict'&&dt.base==='eta'&&dt.J===2&&dt.L===1&&dt.terminalLine?.join(',')==='1,-2,-1'&&dt.pureCount===1&&dt.mixedHigh)){stats.untouched++;stats.subtreeRetained++;z.remainingSubtreeCollisions++;ss.push(x);continue;}stats.shiftedRetest++;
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
          let budget=6,edgeBudget=192;
          function rec(rows,depth,dualDepth=0){stats.completionCalls++;stats.completionMaxDepth=Math.max(stats.completionMaxDepth,depth);if(depth>8){stats.dualUnknown++;completionWitness=rows;return 45;}let split=null,dualSplit=null;
           let v=screen(A,B,R,S,b.leaf,f.U,f.V,F,G,[...more,...extra,...rows],[...ineq,...extraIneq],{...common,...cap,completeTargets:true,onBranch:x=>{split=x;},dual:budget>0,jointDual:true,planeDual:true,childDual:true,pairDual:true,secondDual:true,tripleDual:true,compactDual:true,thirdDual:true,canonicalDual:true,spanDual:true,nonzeroTopDual:true,dualStats:r=>{budget--;for(let k of ['forcedTopTests','forcedTopDuals','doubleClassDuplicate','doubleSpanDead','doubleFieldCacheHits','doubleUniqueFields','thirdClassDuplicate','thirdFieldCacheHits','thirdUniqueFields','thirdCompCalls','thirdCompBefore','thirdCompAfter','thirdCompTests','thirdCompResolved','thirdCalls','exactDoubleContexts','exactDoubleConsistent','thirdWide','thirdCap','thirdFieldTests','thirdFieldPass','thirdDead','exactThirdContexts','relaxedThirdContexts','compCalls','compBefore','compAfter','compTests','compAccepted','compRedundant','compCap','compResolved','tripleGeometryTests','triplePosDead','tripleFormDead','tripleDependent','secondCalls','secondConsistent','secondWide','secondDead','doubleContexts','doubleCap','doubleFieldTests','doubleFieldPass','pairGeometryTests','pairGeometryDead','pairContexts','pairFieldTests','pairFieldDead','geometryTested','geometryDead','componentDead','lineTests','lineDead','rankDead','planeGeometryTests','planeGeometryDead','planeFieldTests','planeFieldPass','rank3Dead','rank3Skipped','childContexts','childChecks','childDead','childUnknown','childOverflow'])stats[k]+=r[k]??0;stats.dualCalls++;stats.dualFieldTests+=r.tests;if(r.consistent)stats.dualConsistent++;else if(!r.candidates.length)stats.dualDead++;},onDualBranch:x=>{dualSplit=x;}});
           if(v<=44){stats.completionDead++;return v;}if(!split){if(dualSplit){if(dualDepth>=2){stats.dualUnknown++;completionWitness=rows;return v;}stats.dualBranches++;for(let eq of dualSplit){if(--edgeBudget<0){stats.dualUnknown++;completionWitness=rows;return v;}stats.dualEdges++;let r=rec([...rows,eq],depth+1,dualDepth+1);if(r>44)return r;}return 0;}if(budget<=0&&cap.middleProfile?.type==='bothEdge')stats.dualUnknown++;completionWitness=rows;return v;}stats.completionSplits++;let [ke,jd,D,epsMask,epsMult]=split.spec;
           for(let O of split.candidates){stats.completionEdges++;let terms=[];if(ke)terms.push({side:'A',mask:(1<<A.length)-1,scale:ke});if(jd)terms.push({side:'A',mask:f.U,scale:jd});if(epsMult)terms.push({side:'A',mask:epsMask,scale:epsMult});terms.push({side:'B',mask:O,scale:-D});let x=rec([...rows,{terms}],depth+1,dualDepth);if(x>44)return x;}return 0;
          }return rec([],0);
         };
         if(f.U===4){stats.twoFractionTests++;let prelim=run([],{A:1});if(prelim>44){
          let cases=[...(possibleLargerSides.includes('B')?[{name:'middle',sides:['B']}]:[]),...(possibleLargerSides.includes('B')?[{name:'endpoint',sides:['B']},{name:'sole-smaller',sides:['B']}]:[])];
          for(let x of cases){let key=({middle:'middle',endpoint:'endpoint','sole-larger':'soleLarger','sole-smaller':'soleSmaller'})[x.name];stats[key+'Tests']++;let v=run([],{A:1,sides:x.sides,twoFractionCase:x.name}),detail=null;
          if(v>44&&x.name==='middle'){v=0;let wholeA=(1<<A.length)-1,wholeB=(1<<B.length)-1,max=ideals(B).length;
           for(let base of ['delta','eta']){let g=base==='delta'?f.U:6;
            for(let P0 of [...profiles.map(P=>({D:1,E:P.m,F:P.n,edge:P.edge,count:P.count,endpoint:'dominated'})),...newCatalogue.patterns.map(P=>({...P,endpoint:'essential'}))]){if(P0.count+1>max)continue;if(base==='delta'&&P0.endpoint==='essential'&&adjacentClosed.has([P0.E,P0.D,P0.F].join(','))){stats.earlyPrimitiveClosed=(stats.earlyPrimitiveClosed??0)+1;continue;}if(P0.endpoint==='dominated'&&(offEdgeClosed.has([P0.E,P0.F,...P0.edge].join(','))||base==='delta'&&earlyOneLineClosed.has([P0.E,P0.F,...P0.edge].join(',')))){stats.oneLineOffEdgeClosed=(stats.oneLineOffEdgeClosed??0)+1;continue;}stats.middleEdgeProfiles++;let P={...P0,base,type:'edge'},eq=[{side:'A',m:wholeA,n:g,scaleM:P.D,scaleN:P.E},{side:'AB',m:g,n:wholeB,scaleM:P.F,scaleN:P.D}];let special=base==='delta'&&P.endpoint==='dominated'&&P.D===1&&P.E===2&&P.F===7;if(special)stats.tripleReturnStripe=(stats.tripleReturnStripe??0)+1;let z=run(eq,{A:1,sides:['B'],twoFractionCase:'middle',middleProfile:P,...(special?{middleTripleReturnStripe:true}:{})},special?[{terms:[{side:'A',mask:6,scale:4},{side:'A',mask:f.U,scale:-5}]}]:[]);if(z>44){v=z;detail=P;break;}}
            if(v>44)break;
            for(let P0 of newCatalogue.strict){if(P0.count+1>max)continue;stats.middleStrictProfiles++;let P={...P0,base,type:'strict'},eq=[{side:'AB',m:wholeA,n:wholeB,scaleM:P.J}];let cap={A:1,sides:['B'],twoFractionCase:'middle',middleProfile:P},bounds=[{side:'A',m:g,n:wholeA,scaleM:P.L,strict:true},{side:'A',m:wholeA,n:g,scaleN:P.L+1}],z=0;if(base==='delta'&&P.J===2&&P.L===1){let a=(mask,scale)=>({side:'A',mask,scale}),delta=f.U,eta=6;
            stats.j2MiddleBoundary=(stats.j2MiddleBoundary??0)+1;z=run([...eq,{side:'A',m:wholeA,n:delta,scaleN:2}],cap,bounds);if(z>44)P.terminalLine='boundary';
            if(z<=44)for(let [b,c]of [[0,3],[4,0],[3,1],[1,3],[0,4]]){stats.j2MiddleInterior=(stats.j2MiddleInterior??0)+1;let terms=[a(wholeA,-2),a(delta,b-1)];if(c)terms.push(a(eta,c));z=run([...eq,{terms}],{...cap,middleStrictDeltaInterior:true,...(c===0?{middleStrictDeltaHalf:true}:{})},[...bounds,{terms:[a(delta,2),a(wholeA,-1)],strict:true}]);if(z>44){stats.j2MiddleInteriorWitness=(stats.j2MiddleInteriorWitness??0)+1;P.terminalLine=[b,c];break;}}
           }else if(base==='eta'&&P.J===2&&P.L===1){let a=(mask,scale)=>({side:'A',mask,scale}),delta=f.U,eta=6,limit=max-4,baseBounds=[...bounds,{terms:[a(delta,limit),a(eta,-1)]}];outerLarger:for(let line of largerLines(limit)){let terms=line.map((v,i)=>a([wholeA,delta,eta][i],v)).filter(x=>x.scale),rows=[...eq,{terms}];for(let k=1;k<limit;k++)for(let high of [false,true]){if(!ratioCell(line,k,high,true))continue;stats.j2LargerLine=(stats.j2LargerLine??0)+1;if(high)stats.j2LargerHigh=(stats.j2LargerHigh??0)+1;let cell=[...baseBounds,{terms:[a(eta,1),a(delta,-k)],strict:true},{terms:[a(delta,k+1),a(eta,-1)]},high?{terms:[a(wholeA,1),a(delta,-1),a(eta,-1)],strict:true}:{terms:[a(delta,1),a(eta,1),a(wholeA,-1)]}];if(k===1){stats.grid124Cell=(stats.grid124Cell??0)+1;cell.push({terms:[a(delta,4),a(wholeA,-1)],strict:true});}let base2={...cap,middleEtaPureCount:k,...(high?{middleStrictEtaMixed:true}:{})};if(line.join(',')==='2,-14,1'&&k===3&&high){let bound=[...cell,{terms:[a(delta,7),a(eta,-2)],strict:true}],extra={...base2,middlePureFourteen:true};stats.pureFourteenPre=(stats.pureFourteenPre??0)+1;z=0;if(run(rows,extra,bound)>44){for(let O of ideals(B).map(I=>wholeB^I).filter(x=>x&&x!==wholeB)){stats.pureFourteenPrefix=(stats.pureFourteenPrefix??0)+1;z=run([...rows,{terms:[a(eta,1),a(delta,-3),{side:'B',mask:O,scale:-1}]}],{...extra,prefixOmissionsB:[O]},bound);if(z>44){stats.pureFourteenWitness=(stats.pureFourteenWitness??0)+1;P.pureFourteenPrefix=O;break;}}}}else if(line.join(',')==='2,-15,1'&&k===3&&high){let cases=[{D:2,em:1,jd:-3,tag:'normal',bound:[]},...([1,3].map(K=>({D:1,em:4,jd:-12-K,tag:'earlier'+K,bound:[{terms:[a(eta,4),a(delta,-12-K)],strict:true},{terms:[a(delta,21+2*K),a(eta,-7)],strict:true}]})))];z=0;
             outer15:for(let C of cases){let extra={...base2,middlePureFifteen:[C.D,C.em,C.jd]},bound=[...cell,...C.bound];stats.pureFifteenPre=(stats.pureFifteenPre??0)+1;if(run(rows,extra,bound)<=44)continue;for(let O of ideals(B).map(I=>wholeB^I).filter(x=>x&&x!==wholeB)){stats.pureFifteenPrefix=(stats.pureFifteenPrefix??0)+1;z=run([...rows,{terms:[a(eta,C.em),a(delta,C.jd),{side:'B',mask:O,scale:-C.D}]}],{...extra,prefixOmissionsB:[O]},bound);if(z>44){P.pureFifteenCase=C.tag;P.pureFifteenPrefix=O;stats.pureFifteenWitness=(stats.pureFifteenWitness??0)+1;break outer15;}}}
             if(z<=44)for(let K of [1,3]){stats.pureFifteenWall=(stats.pureFifteenWall??0)+1;z=run([...rows,{terms:[a(eta,7),a(delta,-21-2*K)]}],base2,cell);if(z>44){P.pureFifteenCase='wall'+K;stats.pureFifteenWallWitness=(stats.pureFifteenWallWitness??0)+1;break;}}
            }else z=run(rows,base2,cell);if(z>44){P.terminalLine=line;P.pureCount=k;P.mixedHigh=high;stats.j2LargerWitness=(stats.j2LargerWitness??0)+1;break outerLarger;}}}
            }else z=run(eq,cap,bounds);if(z>44){v=z;detail=P;break;}}
            if(v>44)break;
           }
           if(v<=44)outerLow:for(let J=2;J<max;J++){let q=J+1,pow=1;while(q%3===0){pow*=3;q/=3;}if(pow<2)continue;for(let L=1;L<pow;L++){stats.middleEqualLowProfiles++;let P={type:'equalLow',J,L};let z=run([{side:'AB',m:wholeA,n:wholeB,scaleM:J}],{A:1,sides:['B'],twoFractionCase:'middle',middleProfile:P},[{side:'A',m:f.U,n:wholeA,scaleM:L,strict:true},{side:'A',m:wholeA,n:f.U,scaleN:L+1}]);if(z>44){v=z;detail=P;break outerLow;}}}
           if(v<=44)outerBoth:for(let endpoint of ['essential','dominated']){if(endpoint==='dominated')for(let P0 of halfCatalogue.nonreflected){if(P0.count>max)continue;stats.middleHalfCatalogueProfiles++;let P={...P0,type:'fullEdge',denominator:'half',endpoint},z=run([{side:'A',m:6,n:f.U,scaleM:2,scaleN:P.J},{side:'A',m:wholeA,n:f.U,scaleM:2*P.a,scaleN:P.E},{side:'AB',m:f.U,n:wholeB,scaleM:P.F,scaleN:2*P.a}],{A:1,sides:['B'],twoFractionCase:'middle',middleProfile:P});if(z>44){v=z;detail=P;break outerBoth;}}
            for(let P0 of lowDen[endpoint]){if(P0.count>max)continue;stats.middleLowDenProfiles++;let P={...P0,type:'fullEdge',denominator:'low-'+P0.D,endpoint},z=run([{side:'A',m:6,n:f.U,scaleM:P.D,scaleN:P.J},{side:'A',m:wholeA,n:f.U,scaleM:P.D*P.a,scaleN:P.E},{side:'AB',m:f.U,n:wholeB,scaleM:P.F,scaleN:P.D*P.a}],{A:1,sides:['B'],twoFractionCase:'middle',middleProfile:P});if(z>44){v=z;detail=P;break outerBoth;}}
            for(let gcdCase of endpoint==='essential'?['nontrivial','one']:['one']){if(max<=24){if(endpoint==='dominated')stats.dominatedGapExcluded++;else if(gcdCase==='one')stats.essentialGapExcluded++;else stats.indexedGapExcluded++;continue;}stats.middleBothProfiles++;let P={type:'bothEdge',denominator:'large',minDen:6,endpoint,gcdCase};let z=run([],{A:1,sides:['B'],twoFractionCase:'middle',middleProfile:P});if(z>44){v=z;detail=P;break outerBoth;}}}
           if(v>44){let k=detail.type+':'+(detail.base??detail.denominator??'equal')+':'+(detail.endpoint??'')+':'+(detail.gcdCase??'');stats.middleProfileWitnesses[k]=(stats.middleProfileWitnesses[k]??0)+1;}
          }
          if(v>44&&x.name==='endpoint'){v=0;let wholeA=(1<<A.length)-1,wholeB=(1<<B.length)-1,max=ideals(B).length;
           for(let P of endpointCatalogue.strict){if(P.count>max)continue;stats.endpointStrictProfiles++;let eq=[{side:'AB',m:wholeA,n:wholeB,scaleM:P.J}];if(P.K)eq.push({side:'A',m:6,n:f.U,scaleN:P.K});let z=run(eq,{A:1,sides:['B'],twoFractionCase:'endpoint',twoEndpointProfile:P},[{side:'A',m:f.U,n:wholeA,scaleM:P.L,strict:true},{side:'A',m:wholeA,n:f.U,scaleN:P.L+1}]);if(z>44){v=z;detail={slope:'strict',J:P.J,L:P.L,K:P.K,terms:P.terms};stats.endpointStrictWitness++;break;}}
           if(v<=44)for(let P of [...newCatalogue.patterns.map(P=>({...P,K:0})),...endpointCatalogue.equal]){if(P.count>max)continue;stats.endpointEqualProfiles++;let eq=[{side:'A',m:wholeA,n:f.U,scaleM:P.D,scaleN:P.E},{side:'AB',m:f.U,n:wholeB,scaleM:P.F,scaleN:P.D}];if(P.K)eq.push({side:'A',m:6,n:f.U,scaleN:P.K});let z=run(eq,{A:1,sides:['B'],twoFractionCase:'endpoint',twoEndpointProfile:P});if(z>44){v=z;detail={slope:'equal',D:P.D,E:P.E,F:P.F,K:P.K,edge:P.edge};stats.endpointEqualWitness++;break;}}
          }
          if(v>44&&x.name==='sole-smaller'){v=0;let wholeA=(1<<A.length)-1,wholeB=(1<<B.length)-1,max=ideals(B).length;
           for(let P of [...profiles.map(P=>({...P,j:0})),...soleSmallerCatalogue.nonreflected]){if(P.count>max)continue;let key=P.j?'soleSmallerOnEdge':'soleSmallerOffEdge';stats[key+'Profiles']++;let eq=[{side:'A',m:wholeA,n:f.U,scaleN:P.m},{side:'AB',m:f.U,n:wholeB,scaleM:P.n}];if(P.j)eq.push({side:'A',m:6,n:f.U,scaleN:P.j});let base={A:1,sides:['B'],twoFractionCase:'sole-smaller',twoSoleProfile:P},z=0,gridCase=null;
            if(P.m===2&&P.n===4&&P.j===0){stats.twoGridProfiles++;let omissions=ideals(B).map(I=>wholeB^I).filter(O=>O&&O!==wholeB);
             const attempt=(i,rows,cap)=>{stats.twoGridTests[i]++;let k=run(rows,{...base,...cap});if(k>44){stats.twoGridWitnesses[i]++;gridCase=i;}return k;};
             z=attempt(0,eq,{twoGridExtra:[2,1,0]});
             if(z<=44)outerShift:for(let O of omissions){let pref=(a,b,O)=>({terms:[{side:'A',mask:f.U,scale:a},{side:'A',mask:6,scale:b},{side:'B',mask:O,scale:-1}]}),rows=[...eq,pref(4,-3,O)],cap={...base,twoGridExtra:[5,1,-3],prefixOmissionsB:[O]};stats.shiftedBaseTests++;let k=run(rows,cap);if(k<=44)continue;stats.shiftedBasePass++;
              let trial=(i,rows,cap)=>{stats.shiftedRunTests[i]++;let r=run(rows,{...base,...cap});if(r>44){stats.shiftedRunWitnesses[i]++;gridCase=1;stats.twoGridWitnesses[1]++;}return r;};
              z=trial(0,rows,{twoGridExtraList:[[5,1,-3],[4,1,-2]],prefixOmissionsB:[O]});if(z>44)break outerShift;
              for(let O2 of omissions){if(O2===O)continue;let rows2=[...rows,pref(3,-2,O2)];z=trial(1,rows2,{twoGridExtraList:[[5,1,-3],[3,1,-1]],prefixOmissionsB:[O,O2]});if(z>44)break outerShift;
               for(let O3 of omissions){if(O3===O||O3===O2)continue;z=trial(2,[...rows2,pref(2,-1,O3)],{twoGridExtra:[5,1,-3],prefixOmissionsB:[O,O2,O3]});if(z>44)break outerShift;}}
             }
             let boundaryEq=[...eq,{side:'A',m:6,n:f.U,scaleM:3,scaleN:4}];
             if(z<=44)z=attempt(2,boundaryEq,{twoGridExtra:[4,3,0]});
             if(z<=44)z=attempt(3,boundaryEq,{twoGridExtra:[5,3,0]});
             if(z<=44)outerUnits:for(let O of omissions)for(let O2 of omissions){if(O===O2)continue;z=attempt(4,[...boundaryEq,{side:'AB',m:f.U,n:O,scaleN:3},{side:'AB',m:f.U,n:O2,scaleM:2,scaleN:3}],{prefixOmissionsB:[O,O2]});if(z>44)break outerUnits;}
            }else if(P.m===2&&P.n===10&&P.j===0&&P.edge.join(',')==='1,3,4,6,7,9,10'){if(P.u!==1)throw Error('long grid repeated-root scope');stats.longGridProfiles++;let omissions=ideals(B).map(I=>wholeB^I).filter(O=>O!==wholeB);
             let alt=(i,rows,cap)=>{stats.longGridTests[i]++;let x=run(rows,{...base,...cap});if(x>44){stats.longGridWitnesses[i]++;gridCase=10+i;}return x;};
             for(let [i,j]of [2,5,8].entries()){z=alt(i,eq,{twoGridExtra:[j,1,0]});if(z>44)break;}
             if(z<=44)outerLong:for(let [i,second,unit]of [[3,4,4],[4,6,7]]){let cap={twoGridExtraList:[[5,1,-3],[2+second,1,-second]]},pre=run(eq,{...base,...cap});stats.longGridTests[i]++;if(pre<=44)continue;
              let pref=(k,O)=>({terms:[{side:'A',mask:f.U,scale:k+1},{side:'A',mask:6,scale:-k},{side:'B',mask:O,scale:-1}]});
              for(let O of omissions)if(O)for(let O2 of omissions){if(O2===O||(!O2&&unit===4))continue;stats.longGridPrefixTests[i-3]++;z=alt(i,[...eq,pref(3,O),pref(unit,O2)],{...cap,prefixOmissionsB:[O,...(O2?[O2]:[])]});if(z>44)break outerLong;}
             }
            }else z=run(eq,base);
            if(z>44){v=z;detail={m:P.m,n:P.n,j:P.j,edge:P.edge,...(gridCase===null?{}:{gridCase})};stats[key+'Witness']++;break;}}
          }
          if(v>44){kind={type:'two-fraction',essentialCase:x.name,detail};stats[key+'Witness']++;stats.twoFractionWitness++;c=v;break;}}
         }}
         if(c<=44&&possibleLargerSides.includes('B')){
          const wholeA=(1<<A.length)-1,wholeB=(1<<B.length)-1;
          for(let I of ideals(B)){let O=wholeB^I;if(!O||O===wholeB)continue;stats.sharedTests++;let commonEq=[{side:'AB',m:wholeA,n:O}],baseCap={sides:['B'],minA:2,sharedB:O,essentialStripe:true};
          let s=run(commonEq,baseCap);if(s<=44)continue;
          for(let P of newCatalogue.strict){if(P.count>ideals(B).length)continue;stats.strictProfileTests++;let eq=[...commonEq,{side:'AB',m:wholeA,n:wholeB,scaleM:P.J}],cap={...baseCap,strictPattern:P},ineq0=[{side:'A',m:f.U,n:wholeA,scaleM:P.L,strict:true},{side:'A',m:wholeA,n:f.U,scaleN:P.L+1}],v=0,unitCase=null;
          if(f.U===6&&P.J===8&&P.L===1){
           let a=(mask,scale)=>({side:'A',mask,scale}),b=(mask,scale)=>({side:'B',mask,scale}),E=wholeA,D=f.U,U=4,candidates=ideals(B).map(I=>wholeB^I).filter(x=>x&&x!==wholeB);
           outerJ8:for(let [k,n,t] of [[4,5,3],[5,6,3],[2,3,1]]){let edge=[...eq,{side:'A',m:E,n:D,scaleM:k,scaleN:n}],pref=[a(U,k),a(D,-t)];
            if(k!==2){stats.j8Zero=(stats.j8Zero??0)+1;v=run([...edge,{terms:pref}],cap,ineq0);if(v>44){unitCase=80+k;break;}}
            let baseBound=[...ineq0,{terms:pref,strict:true}],cells=k===5?[[...baseBound,{terms:[a(D,4),a(U,-5)],strict:true}],[...baseBound,{terms:[a(U,5),a(D,-4)],strict:true}]]:[baseBound],spec=[0,k-t,k,U,k];
            for(let bound of cells){stats.j8Pre=(stats.j8Pre??0)+1;if(run(edge,{...cap,strictUnitExtra:spec},bound)<=44)continue;for(let O of candidates){stats.j8Positive=(stats.j8Positive??0)+1;v=run([...edge,{terms:[...pref,b(O,-k)]}],{...cap,strictUnitExtra:spec,prefixOmissionsB:[O]},bound);if(v>44){unitCase=90+k;break outerJ8;}}}
           }
          }else if(f.U===6&&P.J===2&&P.L===2){stats.j2L2Closed=(stats.j2L2Closed??0)+1;}else if(f.U===6&&(P.J===2||P.J===5||(P.J===11&&P.L===1))){
           stats.j5Profiles=(stats.j5Profiles??0)+1;
           if(P.L===1){let a=(mask,scale)=>({side:'A',mask,scale}),b=(mask,scale)=>({side:'B',mask,scale}),E=wholeA,D=f.U,U=4,edge=[...eq,{side:'A',m:E,n:D,scaleM:2,scaleN:3}],bound=[...ineq0,{terms:[a(U,2),a(D,-1)],strict:true}],spec=[0,1,2,U,2],candidates=ideals(B).map(I=>wholeB^I).filter(x=>x&&x!==wholeB);
            stats.j5Pre=(stats.j5Pre??0)+1;
            if(run(edge,{...cap,strictUnitExtra:spec},bound)>44)outerJ5:for(let M of candidates)for(let N of candidates){if(M===N)continue;stats.j5Prefix=(stats.j5Prefix??0)+1;v=run([...edge,{terms:[a(U,2),a(D,-1),b(M,-2)]},{terms:[a(D,1),b(N,-2)]}],{...cap,strictUnitExtra:spec,prefixOmissionsB:[M,N]},bound);if(v>44){stats.j5Witness=(stats.j5Witness??0)+1;unitCase=2;break outerJ5;}}
           }
          }else if(f.U===6&&P.J===2){stats.unitStrictProfiles++;let a=(mask,scale)=>({side:'A',mask,scale}),b=(mask,scale)=>({side:'B',mask,scale}),I=(terms,strict=false)=>({terms,strict}),E=wholeA,D=f.U,U=4,L=P.L,high=I([a(E,1),a(U,1),a(D,-L-1)]),notInteger=I([a(D,L+1),a(E,-1)],true);
           if(L===1){let candidates=ideals(B).map(I=>wholeB^I).filter(x=>x&&x!==wholeB);
            let band=[...ineq0,high,I([a(E,2),a(D,-3)],true),I([a(D,10),a(E,-6)],true)],edge=[...eq,{side:'A',m:E,n:D,scaleM:2,scaleN:3}],bound=[...ineq0,high,I([a(U,2),a(D,-1)],true)];
            let alternatives=[{rows:eq,ineq:band,extra:[2,-2,1],pref:O=>[a(E,2),a(D,-3),b(O,-1)]},{rows:edge,ineq:bound,extra:[0,1,2,U,2],pref:O=>[a(U,2),a(D,-1),b(O,-2)]}];
            for(let [i,x]of alternatives.entries()){if(i===0)continue;stats.unitL1Pre[i]++;let z=run(x.rows,{...cap,strictUnitExtra:x.extra},x.ineq);if(z<=44)continue;
             for(let M of candidates){stats.unitL1Prefix[i]++;v=run([...x.rows,{terms:x.pref(M)}],{...cap,strictUnitExtra:x.extra,prefixOmissionsB:[M]},x.ineq);if(v>44){stats.unitL1Witness[i]++;unitCase=i;break;}}if(v>44)break;}
           }else{let cells=[[...ineq0,notInteger,I([a(D,2*L+1),a(E,-2)],true),I([a(E,2),a(U,1),a(D,-2*L-1)])],[...ineq0,notInteger,I([a(E,2),a(D,-2*L-1)]),high]];for(let [i,cell]of cells.entries()){stats.unitL2Tests[i]++;v=run(eq,cap,cell);if(v>44){stats.unitL2Witness[i]++;unitCase=i;break;}}}
          }else v=run(eq,cap,ineq0);
          if(v>44){kind={type:'shared-strict-slope',O,J:P.J,L:P.L,...(unitCase===null?{}:{unitCase})};c=v;stats.strictWitness++;break;}}
          if(c<=44)for(let P of newCatalogue.patterns){if(P.count>ideals(B).length)continue;if(f.U===6&&P.E===3&&P.D===2){stats.equal32Closed=(stats.equal32Closed??0)+1;continue;}stats.edgeProfileTests++;let v=run([...commonEq,{side:'A',m:wholeA,n:f.U,scaleM:P.D,scaleN:P.E},{side:'AB',m:f.U,n:wholeB,scaleM:P.F,scaleN:P.D}],{...baseCap,edgePattern:P});if(v>44){kind={type:'shared-edge-slope',O,E:P.E,D:P.D,F:P.F,edge:P.edge};c=v;stats.edgeWitness++;break;}}
          if(c>44){stats.sharedWitness++;break;}}
          if(c<=44)for(let x of profiles){let extra=(f.U===4&&x.m===2&&x.n===4)?1:0,edge=extra?[...x.edge,2].sort((a,b)=>a-b):x.edge;if(extra){if(x.edge.includes(2))throw Error('new non-edge fractional target must be distinct');stats.gridTwoTargets++;}if(x.count+extra>ideals(B).length)continue;stats.soleTests++;let s=run([{side:'A',m:wholeA,n:f.U,scaleN:x.m},{side:'AB',m:f.U,n:wholeB,scaleM:x.n}],{sides:['B'],minA:2,edge,lossB:Math.max(3,x.count-1+extra)});if(s>44){kind={type:'sole-edge',m:x.m,n:x.n,edge:x.edge,...(extra?{extraFraction:[2]}:{})};if(extra)stats.gridTwoWitnesses++;c=s;stats.soleWitness++;break;}}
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
const result={stats,out,atlas,totals};
if(typeof module!=='undefined'){module.exports=result;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(result));}
