'use strict';
// §146 mode atlas supplies exact prior minimum-root and mandatory leaf-pair branches.
const prior=(typeof require==='function')?JSON.parse(require('child_process').execFileSync(process.execPath,[require('path').join(__dirname,'strict-grid-mirror-and-leaf-deficit-replay.cjs')],{encoding:'utf8',maxBuffer:32*1024*1024})):replayInput;
const pop=m=>{let c=0;while(m){m&=m-1;c++}return c},roots=p=>p.reduce((z,x,i)=>z|(x<0?1<<i:0),0);
const ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
const omit=p=>{let top=(1<<p.length)-1;return ideals(p).map(m=>top^m).filter(Boolean)};
const closed=U=>{let S=new Set(U);for(let a of U)for(let b of U)if(!S.has(a&b)||!S.has(a|b))return false;return true};
const checked=x=>{if(!Number.isSafeInteger(x))throw Error('unsafe weight sum');return x};
const plus=(a,b)=>a.map((x,i)=>checked(x+b[i])),minus=(a,b)=>a.map((x,i)=>checked(x-b[i]));
let stats={inputShapes:0,inputModes:0,inputBranches:0,fractionBranches:0,signReject:0,zeroReject:0,minimumReject:0,pairedReject:0,capReject:0,unitReject:0,prefixOnlyReject:0,prefixDeficientChecks:0,closureRows:0,closureBranches:0,closureReject:0,closurePosReject:0,closureCapReject:0,prefixUnitForbid:0,extraPrefixLabels:0,rawVisits:0,rawMasks:0,retainedBranches:0};
function screen(A,B,R,S,leaf,U,V,forbidA=null,forbidB=null,more=[],ineq=[],caps={}){
 const a=A.length,b=B.length,dim=a+b+1,z=Array(dim).fill(0),basis=i=>z.map((_,j)=>i===j?1:0);
 let wa=Array.from({length:a},(_,i)=>R>>i&1?basis(0):basis(i+1)),wb=Array.from({length:b},(_,i)=>S>>i&1?basis(0):basis(a+i+1));
 const sum=(W,m)=>W.reduce((v,w,i)=>m>>i&1?plus(v,w):v,z);
 if(leaf){let x=plus(sum(wa,leaf.U),sum(wb,leaf.V));wa=wa.map(w=>w.map((v,i)=>i===0?0:v+w[0]*x[i]));wb=wb.map(w=>w.map((v,i)=>i===0?0:v+w[0]*x[i]));}
 let s=wa[Array.from({length:a},(_,i)=>i).find(i=>R>>i&1)];
 let deltaA=sum(wa,U),deltaB=sum(wb,V),row=minus(deltaA,deltaB);
 if(row.some(x=>x)&&(!row.some(x=>x>0)||!row.some(x=>x<0))){stats.signReject++;return 0;}
 function project(row){let pivot=row.findIndex(x=>x!==0);if(pivot<0)return; if(row[pivot]<0)row=row.map(x=>-x);
 if(caps.completeTargets){const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);let R=row.map(BigInt),g=R.reduce((a,b)=>gcd(a,b),0n);R=R.map(x=>x/g);let proj=w=>w.map((x,i)=>R[pivot]*BigInt(x)-BigInt(w[pivot])*R[i]);let W=[...wa,...wb,s,deltaA].map(proj);g=W.flat().reduce((a,b)=>gcd(a,b),0n)||1n;W=W.map(w=>w.map(x=>checked(Number(x/g))));wa=W.slice(0,a);wb=W.slice(a,a+b);s=W[a+b];deltaA=W[a+b+1];return;}
 let proj=w=>w.map((x,i)=>{let a=row[pivot]*x,b=w[pivot]*row[i],v=a-b;if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||!Number.isSafeInteger(v))throw Error('unsafe projection');return v;});wa=wa.map(proj);wb=wb.map(proj);s=proj(s);deltaA=proj(deltaA);}
 project(row);
 for(let r of more){let W=r.side==='A'||r.side==='AB'?wa:wb,V=r.side==='AB'?wb:W,extra=r.terms?r.terms.reduce((v,t)=>plus(v,sum(t.side==='A'?wa:wb,t.mask).map(x=>checked(x*t.scale))),z):minus(sum(W,r.m).map(x=>checked(x*(r.scaleM??1))),sum(V,r.n).map(x=>checked(x*(r.scaleN??1))));if(extra.some(x=>x)&&(!extra.some(x=>x>0)||!extra.some(x=>x<0))){stats.signReject++;return 0;}project(extra);}
 let ia=ideals(A),ib=ideals(B),ta=ia.length-1,tb=ib.length-1;
 const prefA=ia.map((m,i)=>i).filter(i=>{let w=((1<<a)-1)^ia[i];return w!==U&&(w&U)===w});
 const prefB=ib.map((m,i)=>i).filter(i=>{let w=((1<<b)-1)^ib[i];return w!==V&&(w&V)===w});
 for(let O of caps.prefixOmissionsB??[]){let j=ib.indexOf(((1<<b)-1)^O);if(j<0||O===0)throw Error('certified positive prefix omission');if(!prefB.includes(j))prefB.push(j);}
 let enc,d,m,LA,LB,topA,topB,closure=0;
 // Exact unit-prefix closure: every product of known integral pre-fractional
 // tail coefficients is one. Any other representation of its sum must be
 // the SAME pair of collected factor positions.
 for(;;){
   if([...wa,...wb].some(w=>!w.some(x=>x>0))){stats.closurePosReject++;return 0;}
   if(A.some((par,i)=>par<0&&!(R>>i&1)&&!minus(wa[i],s).some(x=>x>0))||B.some((par,i)=>par<0&&!(S>>i&1)&&!minus(wb[i],s).some(x=>x>0))){stats.closurePosReject++;return 0;}
   let bound=Math.max(...z.map((_,i)=>[...wa,...wb].reduce((t,w)=>t+Math.abs(w[i]),0)),1);if(!Number.isSafeInteger(2*bound+1))throw Error('unsafe label bound');let base=BigInt(2*bound+1);
   enc=w=>w.reduce((v,x)=>v*base+BigInt(x),0n);
   d=enc(deltaA);m=enc(s);
   if(d===0n||m===0n){stats.zeroReject++;return 0}
   if(d===m){stats.minimumReject++;return 0}
   LA=ia.map(x=>enc(sum(wa,x)));LB=ib.map(x=>enc(sum(wb,x)));topA=LA[ta];topB=LB[tb];
   // Positive remaining original coordinates give additional certified prefix orderings.
   for(let i=0;i<ia.length;i++)if(!prefA.includes(i)){let diff=minus(deltaA,sum(wa,((1<<a)-1)^ia[i]));if(diff.every(x=>x>=0)&&diff.some(x=>x>0)){prefA.push(i);stats.extraPrefixLabels++;}}
   for(let j=0;j<ib.length;j++)if(!prefB.includes(j)){let diff=minus(deltaA,sum(wb,((1<<b)-1)^ib[j]));if(diff.every(x=>x>=0)&&diff.some(x=>x>0)){prefB.push(j);stats.extraPrefixLabels++;}}
   let targets=new Map;
   for(let i of prefA)for(let j of prefB){let k=LA[i]+LB[j];if(!targets.has(k))targets.set(k,i);}
   let force=null;
   outer:for(let i=0;i<LA.length;i++)for(let j=0;j<LB.length;j++){let k=LA[i]+LB[j],q=targets.get(k);if(q!==undefined&&LA[i]!==LA[q]){force=minus(sum(wa,ia[i]),sum(wa,ia[q]));break outer;}}
   if(!force)break;
   if(!force.some(x=>x>0)||!force.some(x=>x<0)){stats.closureReject++;return 0;}
   project(force);closure++;stats.closureRows++;if(closure>8)throw Error('rank closure');
 }
 if(closure)stats.closureBranches++;
 for(let r of ineq){let W=r.side==='A'?wa:wb,df=r.terms?r.terms.reduce((v,t)=>plus(v,sum(t.side==='A'?wa:wb,t.mask).map(x=>checked(x*t.scale))),z):minus(sum(W,r.n).map(x=>checked(x*(r.scaleN??1))),sum(W,r.m).map(x=>checked(x*(r.scaleM??1))));if(df.every(x=>x<=0)&&(r.strict||df.some(x=>x<0))){stats.closurePosReject++;return 0;}}
 if(LA.slice(1).includes(0n)||LB.slice(1).includes(0n)){stats.zeroReject++;return 0}
 // Optional §154 degree orientation and compulsory raw prefix units.
 let sides=caps.sides??['A','B'];
 if(caps.reserve){let diff=minus(sum(wa,(1<<a)-1),sum(wb,(1<<b)-1));if(diff.every(x=>x===0))return 0;if(diff.every(x=>x>=0))sides=sides.filter(s=>s==='A');if(diff.every(x=>x<=0))sides=sides.filter(s=>s==='B');if(!sides.length)return 0;}
 const mandatory=(I,P)=>caps.reserve?P.filter(i=>I.every(v=>(v&I[i])===v||(v&I[i])===I[i])):[];
 const mustA=mandatory(ia,prefA),mustB=mandatory(ib,prefB);
 // Required strict edge deficits may be unrealized in the partial quotient, but
 // must each have an equality-compatible positive raw omission in any completion.
 let requiredB=[],specs=[];
 if(caps.edge){for(let j of caps.edge){requiredB.push(deltaA.map(x=>checked(x*j)));specs.push([0,j,1]);}}
 if(caps.sharedB!==undefined){requiredB.push(sum(wa,(1<<a)-1));specs.push([1,0,1]);}
 let addLoss=0;
 if(caps.essentialStripe&&caps.sharedB!==undefined){
  let e=sum(wa,(1<<a)-1),f=sum(wb,(1<<b)-1),J=1;
  for(let j=2;j<=ib.length;j++){let diff=minus(e,deltaA.map(x=>checked(x*j)));if(diff.every(x=>x>=0)&&diff.some(x=>x>0))J=j;}
  requiredB=[];specs=[];for(let j=1;j<=J;j++){requiredB.push(deltaA.map(x=>checked(x*j)));specs.push([0,j,1]);}
  requiredB.push(e);specs.push([1,0,1]);let last=e;
  for(let j=1;j<=J;j++)if((j+1)%3!==0){last=plus(e,deltaA.map(x=>checked(x*j)));requiredB.push(last);specs.push([1,j,1]);}
  let df=minus(f,last);addLoss=requiredB.length+(df.every(x=>x>=0)&&df.some(x=>x>0)?1:0);
  if(requiredB.length+1>ib.length)return 0;
 }
 let targetScale=1;
 if(caps.strictPattern){let e=sum(wa,(1<<a)-1);specs=caps.strictPattern.terms.filter(([k,j])=>k||j).map(([k,j])=>[k,j,1]);requiredB=specs.map(([k,j])=>plus(e.map(x=>checked(x*k)),deltaA.map(x=>checked(x*j))));addLoss=Math.max(addLoss,requiredB.length);}
 if(caps.strictUnitExtra){let [ke,jd,D,mask,em]=caps.strictUnitExtra;if(!caps.strictPattern||![2,5,8,11].includes(caps.strictPattern.J)||caps.strictPattern.L!==1||U!==6)throw Error('strict unit extension scope');targetScale=D;requiredB=requiredB.map(w=>w.map(x=>checked(x*D)));specs=specs.map(([k,j])=>[k*D,j*D,D]);let e=sum(wa,(1<<a)-1),eps=sum(wa,mask??0);requiredB.push(plus(plus(e.map(x=>checked(x*ke)),deltaA.map(x=>checked(x*jd))),eps.map(x=>checked(x*(em??0)))));specs.push([ke,jd,D,mask,em]);addLoss=requiredB.length;}
 if(caps.edgePattern){targetScale=caps.edgePattern.D;specs=caps.edgePattern.edge.map(j=>[0,j,targetScale]);requiredB=caps.edgePattern.edge.map(j=>deltaA.map(x=>checked(x*j)));addLoss=Math.max(addLoss,requiredB.length);}
 if(caps.twoFractionCase){if(a!==3||U!==4)throw Error('two fraction chain');let eta=sum(wa,6),e=sum(wa,(1<<a)-1),f=sum(wb,(1<<b)-1),J=1;
  for(let j=2;j<=ib.length;j++){let x=minus(eta,deltaA.map(v=>checked(v*j)));if(x.every(v=>v>=0)&&x.some(v=>v>0))J=j;}
  requiredB=[];specs=[];for(let j=1;j<=J;j++){requiredB.push(deltaA.map(v=>checked(v*j)));specs.push([0,j,1]);}
  if(caps.twoFractionCase==='middle'){requiredB.push(eta);specs.push([0,0,1,6,1]);for(let j=1;j<=J;j++)if((j+1)%3!==0){let t=plus(eta,deltaA.map(v=>checked(v*j))),x=minus(e,t);if(x.every(v=>v>=0)&&x.some(v=>v>0)){requiredB.push(t);specs.push([0,j,1,6,1]);}}}
  if(caps.twoFractionCase==='endpoint'){requiredB.push(e);specs.push([1,0,1]);}
  if(caps.twoFractionCase.startsWith('sole')){let mmax=ib.length**2,nmax=(ib.length-1)*mmax;
   function proportional(x,y){let j=y.findIndex(v=>v!==0);if(j<0)return false;let a=BigInt(x[j]),b=BigInt(y[j]);if(!x.every((v,i)=>BigInt(v)*b===BigInt(y[i])*a))return null;if(b<0n){a=-a;b=-b;}return a>0n&&a%b===0n?Number(a/b):false;}
   let me=proportional(e,deltaA),nf=proportional(f,deltaA);if(me===false||nf===false||me!==null&&(me<2||me>mmax)||nf!==null&&(nf<1||nf>nmax)||me!==null&&nf!==null&&nf>(ib.length-1)*me)return 0;
   if(caps.twoFractionCase==='sole-larger'){if(me!==null&&me<3)return 0;let k=proportional(eta,deltaA);if(k===false||k!==null&&(k<2||me!==null&&k>=me))return 0;}
  }
  addLoss=requiredB.length;
 }
 if(caps.twoEndpointProfile){let P=caps.twoEndpointProfile,e=sum(wa,(1<<a)-1);if(caps.twoFractionCase!=='endpoint')throw Error('endpoint profile');if(P.terms){specs=P.terms.filter(([k,j])=>k||j).map(([k,j])=>[k,j,1]);requiredB=specs.map(([k,j])=>plus(e.map(x=>checked(x*k)),deltaA.map(x=>checked(x*j))));}else{targetScale=P.D;specs=P.edge.map(j=>[0,j,targetScale]);requiredB=P.edge.map(j=>deltaA.map(x=>checked(x*j)));}addLoss=requiredB.length;}
 if(caps.twoSoleProfile){if(caps.twoFractionCase!=='sole-smaller')throw Error('sole profile');let P=caps.twoSoleProfile;requiredB=P.edge.map(j=>deltaA.map(x=>checked(x*j)));specs=P.edge.map(j=>[0,j,1]);addLoss=requiredB.length;}
 if(caps.twoGridExtra||caps.twoGridExtraList){let list=caps.twoGridExtraList??[caps.twoGridExtra],D=list[0][1];if(caps.twoFractionCase!=='sole-smaller'||caps.twoSoleProfile?.m!==2||![4,10].includes(caps.twoSoleProfile?.n)||caps.twoSoleProfile?.j!==0||!list.every(x=>x[1]===D))throw Error('grid extension scope');targetScale=D;requiredB=requiredB.map(w=>w.map(x=>checked(x*D)));specs=specs.map(([ke,j])=>[ke*D,j*D,D]);let eta=sum(wa,6);for(let[jd,_,em]of list){requiredB.push(plus(deltaA.map(x=>checked(x*jd)),eta.map(x=>checked(x*em))));specs.push([0,jd,D,6,em]);}addLoss=requiredB.length;}
 if(caps.middleProfile){if(caps.twoFractionCase!=='middle')throw Error('middle profile');let P=caps.middleProfile,e=sum(wa,(1<<a)-1),eta=sum(wa,6),f=sum(wb,(1<<b)-1);
  const push=(ke,jd,D=1,em=0)=>{requiredB.push(plus(plus(e.map(x=>checked(x*ke)),deltaA.map(x=>checked(x*jd))),eta.map(x=>checked(x*em))));specs.push([ke,jd,D,6,em]);};
  const gt=(x,y)=>{let d=minus(x,y);return d.every(t=>t>=0)&&d.some(t=>t>0);};
  if(P.type==='edge'||P.type==='strict'){requiredB=[];specs=[];if(P.type==='edge'){targetScale=P.D;for(let j of P.edge)if(P.base==='delta')push(0,j,P.D);else push(0,0,P.D,j);if(P.base==='delta')push(0,0,P.D,P.D);else push(0,P.D,P.D);if(caps.middleTripleReturnStripe){if(P.base!=='delta'||P.endpoint!=='dominated'||P.D!==1||P.E!==2||P.F!==7)throw Error('triple return stripe scope');for(let j=1;j<=5;j++)push(0,j,1,1);}}
   else{for(let[k,j]of P.terms)if(k||j){if(P.base==='delta')push(k,j);else push(k,0,1,j);}if(P.base==='delta')push(0,0,1,1);else push(0,1);if(caps.middleStrictDeltaInterior){if(P.base!=='delta'||P.J!==2||P.L!==1)throw Error('strict delta interior scope');push(0,1,1,1);if(caps.middleStrictDeltaHalf)push(0,2);if(caps.middleStrictHalfPrefix){if(!caps.middleStrictDeltaHalf)throw Error('half prefix scope');targetScale=2;requiredB=requiredB.map(w=>w.map(x=>checked(2*x)));specs=specs.map(([ke,jd,_,mask,em])=>[2*ke,2*jd,2,mask,2*em]);push(0,1,2,2);}if(caps.middleStrictOneThree||caps.middleStrictZeroFour){if(caps.middleStrictDeltaHalf||caps.middleStrictOneThree&&caps.middleStrictZeroFour)throw Error('late prefix scope');push(-1,2,1,1);if((caps.middleStrictOneThree||caps.middleStrictZeroFour)==='off')push(-1,3);}}if(caps.middleStrictEtaMixed){if(P.base!=='eta'||P.J!==2||P.L!==1)throw Error('strict eta mixed scope');push(0,1,1,1);}if(caps.middleEtaPureCount!==undefined){if(P.base!=='eta'||P.J!==2||P.L!==1||caps.middleEtaPureCount<1)throw Error('strict eta pure count scope');for(let j=2;j<=caps.middleEtaPureCount;j++)push(0,j);}if(caps.middlePureFourteen){if(P.base!=='eta'||P.J!==2||P.L!==1||caps.middleEtaPureCount!==3||!caps.middleStrictEtaMixed)throw Error('pure fourteen prefix scope');push(0,-2,1,1);push(0,-1,1,1);}if(caps.middlePureFifteen){if(P.base!=='eta'||P.J!==2||P.L!==1||caps.middleEtaPureCount!==3||!caps.middleStrictEtaMixed)throw Error('pure fifteen prefix scope');let [D,em,jd]=caps.middlePureFifteen;if(![[2,1,-3],[1,4,-13],[1,4,-15]].some(x=>x.join(',')===[D,em,jd].join(',')))throw Error('pure fifteen target family');targetScale=D;requiredB=requiredB.map(w=>w.map(x=>checked(x*D)));specs=specs.map(([ke,jd,_,mask,em])=>[ke*D,jd*D,D,mask,em*D]);for(let j=1;j<=3;j++)push(0,j*D+jd,D,em);}}
  }else if(P.type==='fullEdge'){requiredB=[];specs=[];targetScale=(P.D??2)*P.a;for(let j of P.edge)push(0,j,targetScale);
  }else if(P.type==='equalLow'){for(let k=1;k<=P.J;k++){push(k,0);if((k+1)%3!==0){push(k,1);push(k,0,1,1);}}}
  else if(P.type==='bothEdge'){let J=0;for(let j=1;j<=ib.length;j++)if(gt(eta,deltaA.map(x=>checked(x*j))))J=j;
   for(let j=J+1;j<=ib.length;j++){let t=deltaA.map(x=>checked(x*j));if(gt(e,t)&&gt(eta.map(x=>checked((P.minDen??2)*x)),t))push(0,j);}
   if(P.denominator==='large'){let K=P.minDen??3;for(let b=2;b<K;b++)for(let j=0;j<=J;j++){let t=plus(eta.map(x=>checked(b*x)),deltaA.map(x=>checked(j*x)));if(!gt(e,t))continue;if(j>0&&!gt(eta,deltaA.map(x=>checked(j*x))))continue;let n=b+j,k=b,ok=true;while(n||k){if(k%3>n%3){ok=false;break;}n=Math.floor(n/3);k=Math.floor(k/3);}if(ok)push(0,j,1,b);}}
   if(P.endpoint==='essential')push(1,0);
   if(P.gcdCase==='nontrivial'){push(1,1);push(1,0,1,1);if(!gt(f,e)&&minus(f,e).every(x=>x===0))return 0;if(gt(plus(e,eta),f))return 0;}
   // Exact primitive geometry only where the quotient already decides the ratios.
   let z=deltaA.findIndex(x=>x!==0);if(z>=0&&[eta,e,f].every(t=>t.every((x,i)=>BigInt(x)*BigInt(deltaA[z])===BigInt(t[z])*BigInt(deltaA[i])))){
    let [D,J,E,F]=[deltaA[z],eta[z],e[z],f[z]].map(BigInt);if(D<0n){D=-D;J=-J;E=-E;F=-F;}const g=(a,b)=>b?g(b,a%b):a;let k=g(g(D,J),E);if(k<=0n||D<=0n||J<=D||E<=J||F<=E||F%k!==0n)return 0;D/=k;J/=k;E/=k;F/=k;
    if(E>BigInt(ib.length**2)||F>BigInt(ib.length-1)*E)return 0;
    let den=D/g(D,J);if(den===1n||P.denominator==='large'&&den<BigInt(P.minDen??3)||P.denominator==='half'&&den!==2n)return 0;
    let a0=g(D,J);if(P.gcdCase==='one'&&a0!==1n||P.gcdCase==='nontrivial'&&a0===1n)return 0;
    if(P.gcdCase&&a0>1n){let a=Number(a0),M=ib.length;if(3*a-2*Math.floor(a/3)>M||F<(a0-1n)*E)return 0;
      let dd=Number(D/a0),jj=Number(J/a0),hh=Number((E-1n)/a0),ok=false;
      for(let ww of [1,2])for(let vv of [1,2]){let prev=[1],count=0,good=true;for(let b=0;b<a&&good;b++){let cur=[];for(let t=0;t<=hh;t++){let q=(((prev[t]??0)-ww*(cur[t-dd]??0)-vv*(cur[t-jj]??0))%3+3)%3;cur.push(q);if(q){count++;if(count>M||BigInt(b)*E+BigInt(t)*a0>F){good=false;break;}}}prev=cur;}if(good)ok=true;}if(!ok)return 0;
    }
    let attainable=false;for(let b=0n;b*J<=E;b++)if((E-b*J)%D===0n){attainable=true;break;}if(P.endpoint==='essential'?attainable:!attainable)return 0;
   }
  }else throw Error('unknown middle profile');addLoss=requiredB.length;
 }
 if(caps.chainMixed&&requiredB.length){let epsMask=U===4?6:U===6?4:null;if(epsMask===null)throw Error('chain fractional position');let e=sum(wa,(1<<a)-1),f=sum(wb,(1<<b)-1),eps=sum(wa,epsMask),t=plus(eps,deltaA),df=minus(f,t);if(df.every(x=>x<=0)||minus(t,e).every(x=>x===0))return 0;
  let add=j=>{let w=plus(deltaA,eps.map(x=>checked(x*j)));requiredB.push(w.map(x=>checked(x*targetScale)));specs.push([0,targetScale,targetScale,epsMask,j*targetScale]);addLoss=Math.max(addLoss+1,requiredB.length);};add(1);
  let t2=plus(deltaA,eps.map(x=>checked(x*2))),p=minus(deltaA,eps.map(x=>checked(x*2))),q=minus(e,t2);if(p.every(x=>x>=0)&&p.some(x=>x>0)&&q.every(x=>x>=0)&&q.some(x=>x>0))add(2);
 }
 if(requiredB.length+1>ib.length)return 0;
 const scaledB=I=>sum(wb,((1<<b)-1)^I).map(x=>checked(x*targetScale));
 for(let target of requiredB){if(!ib.some(I=>{let df=minus(target,scaledB(I));return df.every(x=>x===0)||(df.some(x=>x>0)&&df.some(x=>x<0));}))return 0;}
 const strictB=new Set(requiredB.map(w=>w.join(',')));
 const useHall=(caps.hall||caps.completeTargets)&&requiredB.length>0;
 let targetRows=[],pairKeys=null,scaledA=null,scaledBKeys=null;
 const maxMatch=(rows,allow)=>{let match=Array(ib.length).fill(-1),size=0;function visit(i,seen){for(let j of rows[i])if(allow(j)&&!seen[j]){seen[j]=1;if(match[j]===-1||visit(match[j],seen)){match[j]=i;return true;}}return false;}for(let i=0;i<rows.length;i++)if(visit(i,new Uint8Array(ib.length)))size++;return size;};
 if(useHall){if(strictB.size!==requiredB.length)return 0;let sb=ib.map(scaledB);targetRows=requiredB.map(t=>ib.map((_,j)=>j).filter(j=>!prefB.includes(j)&&!mustB.includes(j)&&(()=>{let df=minus(t,sb[j]);return df.every(x=>x===0)||(df.some(x=>x>0)&&df.some(x=>x<0));})()));if(maxMatch(targetRows,()=>true)<requiredB.length)return 0;
   scaledA=ia.map(I=>sum(wa,((1<<a)-1)^I).map(x=>checked(x*targetScale)));scaledBKeys=sb;pairKeys=new Set;for(let x of scaledA)for(let y of requiredB)pairKeys.add(plus(x,y).join(','));
 }
 let lossB=Math.max(caps.lossB??3,addLoss),knownLossB=caps.twoFractionCase?Math.max(1,addLoss):1;
 let defA=LA.slice(0,-1).map(x=>topA-x),defB=LB.slice(0,-1).map(x=>topB-x),setB=new Set(defB);
 if(defA.some(x=>setB.has(d-x))){stats.pairedReject++;return 0}
 let F=new Map,uniqA=new Map,uniqB=new Map;for(let i=0;i<LA.length;i++)for(let j=0;j<LB.length;j++){let k=LA[i]+LB[j];F.set(k,(F.get(k)||0)+1);if(!uniqA.has(k))uniqA.set(k,i);else if(uniqA.get(k)!==i)uniqA.set(k,-1);if(!uniqB.has(k))uniqB.set(k,j);else if(uniqB.get(k)!==j)uniqB.set(k,-1);stats.rawVisits++}
 if(F.get(0n)!==1){stats.zeroReject++;return 0}
 let N=F.size;if(N<=44){stats.capReject++;return N}
 let single=[...F.values()].filter(x=>x===1).length;
 // Fractional first tail forbids a raw unit at every known projection of its factor label.
 let eligibleA=ia.map((_,i)=>i).filter(i=>topA-LA[i]!==d&&(!forbidA||!forbidA.has(ia[i]))),eligibleB=ib.map((_,i)=>i).filter(i=>topB-LB[i]!==d&&!strictB.has(scaledB(ib[i]).join(','))&&(!forbidB||!forbidB.has(ib[i])));
 let ea=eligibleA.length,eb=eligibleB.length;eligibleA=eligibleA.filter(i=>prefB.every(j=>uniqA.get(LA[i]+LB[j])===i));eligibleB=eligibleB.filter(j=>prefA.every(i=>uniqB.get(LA[i]+LB[j])===j));stats.prefixUnitForbid+=ea+eb-eligibleA.length-eligibleB.length;
 if(!eligibleA.includes(ta)||!eligibleB.includes(tb)){stats.unitReject++;return 0;}
 let good=ia.map((_,i)=>ib.map((_,j)=>F.get(LA[i]+LB[j])===1)),best=0,capBest=0,seen=new Set;
 let ca=new Map,cb=new Map;for(let x of LA)ca.set(x,(ca.get(x)||0)+1);for(let x of LB)cb.set(x,(cb.get(x)||0)+1);
 const preA=prefA.filter(i=>ca.get(LA[i])===1),preB=prefB.filter(i=>cb.get(LB[i])===1);
 for(let r=0;r<a;r++)if(A[r]<0){
   let optional=eligibleA.filter(i=>i!==ta&&(ia[i]>>r&1)&&good[i][tb]);
   for(let k=0;k<1<<optional.length;k++){
     let is=[ta,...optional.filter((_,j)=>k>>j&1)],key=is.slice().sort((x,y)=>x-y).join(',');if(caps.A!==undefined&&is.length>caps.A||caps.minA!==undefined&&is.length<caps.minA)continue;
     if(mustA.some(i=>!is.includes(i)))continue;
     if(seen.has(key))continue;seen.add(key);if(!closed(is.map(i=>ia[i])))continue;stats.rawMasks++;
     let clashes=(i,j)=>useHall&&pairKeys.has(plus(scaledA[i],scaledBKeys[j]).join(','));
     if(useHall&&is.some(i=>prefB.some(j=>clashes(i,j))))continue;
     let allowed=eligibleB.filter(j=>is.every(i=>good[i][j]&&!clashes(i,j)));if(!allowed.includes(tb))continue;
     let defA=preA.filter(i=>!is.includes(i)).length,ma=ca.size-Math.ceil(defA/2);stats.prefixDeficientChecks+=defA;
     for(let q=0;q<b;q++)if(B[q]<0){let Bs=allowed.filter(j=>ib[j]>>q&1),ub=Bs.length;if(!ub||mustB.some(i=>!Bs.includes(i)))continue;
       if(useHall){let S=new Set(Bs),cost=requiredB.length-maxMatch(targetRows,j=>!S.has(j));ub-=cost;if(ub<mustB.length||ub<1)continue;}
       let defB=preB.filter(j=>!Bs.includes(j)).length,mb=cb.size-Math.ceil(defB/2);stats.prefixDeficientChecks+=defB;
       for(let side of (caps.reserve?sides:[null])){
       if(caps.reserve&&(side==='A'?(ma<4||is.length>ma-3||mb<knownLossB+1||mustB.length>mb-knownLossB):(mb<lossB+1||mustB.length>mb-lossB)))continue;
       let uB=side==='B'?Math.min(ub,mb-lossB):caps.twoFractionCase?Math.min(ub,mb-knownLossB):ub;
       let pa=Math.min(ma-(side==='A'?3:1),is.length+ia.length-ma),pb=Math.min(mb-(side==='B'?lossB:knownLossB),uB+ib.length-mb);
       let c1=N-Math.ceil((single-1-is.length*uB)/2),c2=Math.min(Math.floor((ma*mb+pa*pb+1)/2),ma*mb-Math.max(ma,mb)+1);
       best=Math.max(best,is.length*uB);capBest=Math.max(capBest,Math.min(c1,c2));
       }
     }
   }
 }
 if(!best){stats.unitReject++;return 0}
 let cap=N-Math.ceil((single-1-best)/2);if(cap>44&&capBest<=44)stats.prefixOnlyReject++;if(capBest<=44)stats.capReject++;
 let targetSplit=false;
 if(capBest>44&&caps.completeTargets&&requiredB.length){let best=null;for(let i=0;i<requiredB.length;i++){let row=targetRows[i];if(row.some(j=>minus(requiredB[i],scaledB(ib[j])).every(x=>x===0)))continue;if(!best||row.length<best.candidates.length)best={spec:specs[i],candidates:row.map(j=>((1<<b)-1)^ib[j])};}if(best){targetSplit=true;caps.onBranch(best);}}
 if(capBest>44&&!targetSplit&&caps.dual&&caps.middleProfile?.type==='bothEdge'){
   const Ams=[0,U,6,(1<<a)-1],Bms=ib.slice().reverse().map(I=>((1<<b)-1)^I),P=Ams.map(m=>sum(wa,m)),Q=Bms.map(m=>sum(wb,m)),fixed=[];let zero=new Set;
   for(let j of prefB){let m=((1<<b)-1)^ib[j];if(m)zero.add(Bms.indexOf(m));}
   const fix=(t,powers,factor)=>{let same=Q.map((q,j)=>minus(q,t).every(x=>x===0)?j:-1).filter(j=>j>=0&&!zero.has(j));if(!same.length)return false;fixed.push({q:same[0],powers,factor});for(let j of same.slice(1))zero.add(j);return true;};
   const bi=(n,k)=>{let c=1;while(n||k){let a=n%3,b=k%3;if(b>a)return 0;if(a===2&&b===1)c=c*2%3;n=Math.floor(n/3);k=Math.floor(k/3);}return c;};
   for(let i=0;i<requiredB.length;i++){let [ke,jd,D,mask,em]=specs[i],b0=em??0;if(D!==1)throw Error('both-edge scale');let factor=0;
    if(ke===0){factor=bi(jd+b0,b0);if((jd+b0)%2)factor=-factor;}
    else if(ke===1&&jd+b0===0)factor=-1;
    else if(ke===1&&jd+b0===1&&caps.middleProfile.gcdCase==='nontrivial')factor=2;
    if(!factor)throw Error('unexpected mandatory field digit');if(!fix(requiredB[i],[jd,b0,ke],factor))return 0;
   }
   for(let q of zero)fixed.push({q,digit:0});
   let r;if(caps.jointDual){const D=caps.nonzeroTopDual?(typeof require==='function'?require('./residual-nonzero-top-dual-screen.cjs'):nonzeroTopDualInput):caps.minCodeDual?(typeof require==='function'?require('./residual-minimum-group-code-screen.cjs'):minCodeDualInput):caps.rankCompactDual?(typeof require==='function'?require('./residual-incremental-dual-span-screen.cjs'):rankCompactDualInput):caps.spanDual?(typeof require==='function'?require('./residual-canonical-double-span-screen.cjs'):spanDualInput):caps.canonicalDual?(typeof require==='function'?require('./residual-canonical-triple-quotient-screen.cjs'):canonicalDualInput):caps.thirdDual?(typeof require==='function'?require('./residual-third-certificate-quotient-screen.cjs'):thirdDualInput):caps.compactDual?(typeof require==='function'?require('./residual-compact-dual-disjunction-screen.cjs'):compactDualInput):caps.rayDual?(typeof require==='function'?require('./residual-kernel-ray-form-screen.cjs'):rayDualInput):caps.tripleDual?(typeof require==='function'?require('./residual-triple-positive-neighborhood-screen.cjs'):tripleDualInput):caps.secondDual?(typeof require==='function'?require('./residual-second-certificate-neighborhood-screen.cjs'):secondDualInput):caps.pairDual?(typeof require==='function'?require('./residual-pair-compatible-dual-screen.cjs'):pairDualInput):caps.childDual?(typeof require==='function'?require('./residual-targeted-quotient-dual-screen.cjs'):childDualInput):caps.planeDual?(typeof require==='function'?require('./residual-rank-three-plane-dual-screen.cjs'):planeDualInput):(typeof require==='function'?require('./residual-joint-positive-dual-screen.cjs'):jointDualInput),positive=[...wa,...wb,...P.slice(1).map((x,i)=>minus(x,P[i])),...A.map((par,i)=>par<0&&!(R>>i&1)?minus(wa[i],s):null).filter(Boolean),...B.map((par,i)=>par<0&&!(S>>i&1)?minus(wb[i],s):null).filter(Boolean)],weak=[];for(let h of ineq){let W=h.side==='A'?wa:wb,df=minus(sum(W,h.n).map(x=>checked(x*(h.scaleN??1))),sum(W,h.m).map(x=>checked(x*(h.scaleM??1))));(h.strict?positive:weak).push(df);}r=D.obligation(P,Q,3,fixed,positive,weak);}else{const D=typeof require==='function'?require('./residual-top-free-dual-screen.cjs'):dualInput;r=D.obligation(P,Q,3,fixed);}
   caps.dualStats(r);
   if(!r.consistent){if(!r.candidates.length)return 0;caps.onDualBranch(r.candidates.map(x=>({terms:[{side:'A',mask:Ams[x.left[0]],scale:1},{side:'B',mask:Bms[x.left[1]],scale:1},{side:'A',mask:Ams[x.right[0]],scale:-1},{side:'B',mask:Bms[x.right[1]],scale:-1}].filter(x=>x.mask)})));}
 }
 return capBest;
}
let result={},atlas={};
for(let [shape,data] of Object.entries(prior.atlas)){
 let {A,B,kept}=data,p=A.length+'+'+B.length,z=result[p]??={inputShapes:0,inputModes:0,remainingShapes:0,remainingModes:0,remainingLeafBranches:0,remainingFractionBranches:0};stats.inputShapes++;z.inputShapes++;
 let remaining=[];
 for(let mode of kept){let {R,S,cap}=mode;stats.inputModes++;z.inputModes++;let bb=[];
   let leaves=mode.branches??[null];
   for(let leaf of leaves){stats.inputBranches++;
     let aa=omit(A),bb0=omit(B);if(leaf){aa=aa.filter(x=>!(x&roots(A)));bb0=bb0.filter(x=>!(x&roots(B)));}
     let fr=[];
     for(let U of aa)for(let V of bb0){stats.fractionBranches++;let c=screen(A,B,R,S,leaf,U,V);if(c>44){stats.retainedBranches++;z.remainingFractionBranches++;fr.push({U,V,cap:Math.min(c,leaf?.cap??cap,cap)});}}
     if(fr.length){bb.push({leaf,fr});z.remainingLeafBranches++;}
   }
   if(bb.length){remaining.push({R,S,cap,branches:bb});z.remainingModes++;}
 }
 if(remaining.length){z.remainingShapes++;atlas[shape]={A,B,kept:remaining};}
}
// Independent exact reverse-prefix tests, scaled by common denominator 6.
const menu=[0,2,3,4,6],arr=[];for(let a of menu)for(let b of menu)for(let c of menu)if([a,b,c].some(x=>x>0&&x<6))arr.push([6,a,b,c]);
let prefixControls=0,prefixAccepted=0,firstDepthChecks=0;for(let A of arr)for(let B of arr){prefixControls++;let da=A.findIndex(x=>x>0&&x<6),db=B.findIndex(x=>x>0&&x<6),d=Math.min(da,db),H=[];for(let i=0;i<=d;i++){let v=0;for(let j=0;j<=i;j++)v+=A[j]*B[i-j];H.push(v)}if(H.some(x=>x!==0&&x!==36))continue;prefixAccepted++;if(da!==db||A[d]+B[d]!==6||H[d]!==36)throw Error('first fractional mismatch');for(let j=1;j<d;j++){if(A[j]*B[d-j]!==0)throw Error('first fractional cross');firstDepthChecks++;}}
const out={stats,result,atlas,controls:{prefixControls,prefixAccepted,firstDepthChecks}};
if(typeof module!=='undefined'){module.exports={result:out,screen};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
