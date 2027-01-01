'use strict';
// §145 mode atlas is the exact prior input, not a hard-coded filtered sample.
const prior=(typeof require==='function')?JSON.parse(require('child_process').execFileSync(process.execPath,[require('path').join(__dirname,'rank-seven-minimum-root-quotient-replay.cjs')],{encoding:'utf8',maxBuffer:32*1024*1024})):replayInput;
const assert=(x,m)=>{if(!x)throw Error(m)},pop=m=>{let c=0;while(m){m&=m-1;c++}return c};
const roots=p=>p.reduce((z,x,i)=>z|(x<0?1<<i:0),0);
const ideals=p=>Array.from({length:1<<p.length},(_,m)=>m).filter(m=>p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)));
const omit=p=>{let top=(1<<p.length)-1,R=roots(p);return ideals(p).map(m=>top^m).filter(m=>m&&!(m&R))};
const iso=(p,R)=>p.some((_,i)=>(R>>i&1)&&!p.includes(i));
const closed=U=>{let S=new Set(U);for(let a of U)for(let b of U)if(!S.has(a&b)||!S.has(a|b))return false;return true};
let antiShapes=0,antiModes=0,totalShapes=0,totalModes=0,tailModes=0,tailBranches=0,tailBranchesExcluded=0,inputVisits=0,unitMaskVisits=0,zeroCompat=0,tailOnlyModesExcluded=0,remaining={};
function quotient(A,B,R,S,U,V){
 const a=A.length,b=B.length,ia=ideals(A),ib=ideals(B);
 const weight=(p,i)=>16**(p+i);
 const val=(m,k,len)=>Array.from({length:len},(_,i)=>(m>>i&1)?weight(k,i):0).reduce((x,y)=>x+y,0);
 let s=val(U,0,a)+val(V,a,b);
 const label=(m,M,off,len)=>s*pop(m&M)+val(m&~M,off,len);
 let L=ia.map(m=>label(m,R,0,a)),K=ib.map(m=>label(m,S,a,b));
 let F=new Map;for(let l of L)for(let k of K){F.set(l+k,(F.get(l+k)||0)+1);inputVisits++}
 let count=F.size;if(count<=44)return count;
 let single=[...F.values()].filter(x=>x===1).length;
 let ta=ia.length-1,tb=ib.length-1,good=ia.map((_,i)=>ib.map((_,j)=>F.get(L[i]+K[j])===1));
 let best=0,seen=new Set;
 for(let r=0;r<a;r++)if(A[r]<0){
   let eligible=ia.map((m,i)=>i).filter(i=>i!==ta&&(ia[i]>>r&1)&&good[i][tb]);
   for(let k=0;k<(1<<eligible.length);k++){
     let is=[ta,...eligible.filter((_,j)=>k>>j&1)],key=is.slice().sort((x,y)=>x-y).join(',');
     if(seen.has(key))continue;seen.add(key);if(!closed(is.map(i=>ia[i])))continue;unitMaskVisits++;
     let allowed=ib.map((m,j)=>j).filter(j=>is.every(i=>good[i][j]));if(!allowed.includes(tb))continue;
     // Safe relaxation: B's entire available root-containing set is a cap,
     // not assumed closed or coefficient-realizable.
     let ub=0;for(let q=0;q<b;q++)if(B[q]<0)ub=Math.max(ub,allowed.filter(j=>ib[j]>>q&1).length);
     best=Math.max(best,is.length*ub);
   }
 }
 if(!best){zeroCompat++;return 0}
 // A singleton formal positive coefficient not from two unit ideals is deficient.
 return count-Math.ceil((single-1-best)/2);
}
let grid={firstRows:0,mirrorTrials:0,mirrorFeasible:0,unitSlack:0};
for(let [p,H] of [[2,4],[3,4],[5,2]])for(let h=1;h<=H;h++)for(let k=1;k<=H;k++){
 let P=p**h,Q=p**k;
 for(let u=1;u<P;u++)if(u%p)for(let v=1;v<Q;v++)if(v%p)for(let X=p;X<=P;X+=p){
   let Y=(P*Q-v*X)/u;if(!Number.isInteger(Y)||Y<=0||Y>Q||Y%p)continue;grid.firstRows++;
   for(let a=0;a<=P;a+=p){let b=(P*Q-a*Q)/P;if(!Number.isInteger(b)||b<0||b>Q||b%p)continue;grid.mirrorTrials++;
     if(v*P+a*Y<=P*Q&&u*Q+b*X<=P*Q)grid.mirrorFeasible++;
   }
   if(X===P)for(let a=0;a<=P;a+=p)if(v*P+a*Y<=P*Q){assert(u-a>0&&(u-a)%p!==0,'strict prime depth slack');grid.unitSlack++;}
 }
}
assert(grid.mirrorFeasible===0,'mirror impossible');
let atlas={};
for(let [shape,data] of Object.entries(prior.modeAtlas)){
 let {A,B,kept}=data,total=kept.length,p=A.length+'+'+B.length;
 if(!remaining[p])remaining[p]={shapes:0,modes:0,antiShapes:0,antiModes:0,tailShapes:0,tailModes:0};
 let z=remaining[p];totalShapes++;totalModes+=total;
 if(A.every(x=>x<0)||B.every(x=>x<0)){antiShapes++;antiModes+=total;z.antiShapes++;z.antiModes+=total;continue}
 let survives=[];
 for(let m of kept){let {R,S,cap}=m;
   if(!iso(A,R)&&!iso(B,S)){survives.push({...m});continue}
   tailModes++;let branches=[];
   for(let U of omit(A))for(let V of omit(B)){
     tailBranches++;let c=quotient(A,B,R,S,U,V);
     if(c>44)branches.push({U,V,cap:Math.min(c,cap)});else tailBranchesExcluded++;
   }
   if(branches.length)survives.push({...m,branches});else {tailOnlyModesExcluded++;z.tailModes++}
 }
 if(survives.length){z.shapes++;z.modes+=survives.length;atlas[shape]={A,B,kept:survives};}else z.tailShapes++;
}
const out={totalShapes,totalModes,antiShapes,antiModes,tailModes,tailBranches,tailBranchesExcluded,inputVisits,unitMaskVisits,zeroCompat,tailOnlyModesExcluded,grid,remaining,atlas};
if(typeof module!=='undefined')console.log(JSON.stringify(out));
