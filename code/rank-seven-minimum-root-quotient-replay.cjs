'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const pop=m=>{let c=0;while(m){m&=m-1;c++}return c};
function sh(p){function t(i){return '('+p.map((v,j)=>v===i?t(j):'').filter(Boolean).sort().join('')+')'}return p.map((v,i)=>v<0?t(i):'').filter(Boolean).sort().join('')}
let lists={};for(let n=3;n<=5;n++){let H=new Map();function rec(p){if(p.length===n){let k=sh(p);if(H.has(k))return;let I=[];for(let m=0;m<1<<n;m++)if(p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)))I.push(m);let roots=p.map((v,i)=>v<0?i:-1).filter(i=>i>=0),R=roots.reduce((s,i)=>s|(1<<i),0);let u=Math.max(...roots.map(i=>I.filter(m=>m>>i&1).length));H.set(k,{shape:k,p,I,R,M:I.length,U:u,min:Math.max(3,1+Math.max(...p.map((_,i)=>{let h=1;for(let j=p[i];j>=0;j=p[j])h++;return h})))});return}for(let v=-1;v<p.length;v++)rec([...p,v])}rec([]);lists[n]=[...H.values()].sort((a,b)=>a.shape.localeCompare(b.shape))}
function oldcap(A,B){let best=0;for(let m=A.min;m<=A.M;m++)for(let n=B.min;n<=B.M;n++){let p=Math.min(m-1,A.U+A.M-m),q=Math.min(n-1,B.U+B.M-n);best=Math.max(best,Math.min(Math.floor((m*n+p*q+1)/2),m*n-Math.max(m,n)+1));}return best;}
function subsets(R){let L=[];for(let s=R;s;s=(s-1)&R)L.push(s);return L;}
function closed(U){const S=new Set(U);for(let i of U)for(let j of U)if(!S.has(i&j)||!S.has(i|j))return false;return true;}
function label(m,R,offset){return 256*pop(m&R)+((m&~R)<<offset);}
let modes=0,modeExcluded=0,modeCount=0,rawVisits=0,masksA=0,masksB=0,emptyCompatibility=0,mirrorRepeated=0,interiorOnly=0,interiorVisits=0;
function screen(A,B,R,S){
 modes++;const a=A.p.length,b=B.p.length,L=A.I.map(m=>label(m,R,0)),K=B.I.map(m=>label(m,S,a));
 const counts=new Map;for(let l of L)for(let k of K){let v=l+k;counts.set(v,(counts.get(v)||0)+1);rawVisits++}
 const V=counts.size,si=[...counts.values()].filter(v=>v===1).length;
 if(V<=44){modeExcluded++;return V;}
 const good=A.I.map((m,i)=>B.I.map((n,j)=>counts.get(L[i]+K[j])===1));
 const ta=A.I.length-1,tb=B.I.length-1;
 const antiA=A.p.every(x=>x<0),antiB=B.p.every(x=>x<0),mirror=antiA||antiB;
 if(mirror&&pop(R)>1&&pop(S)>1){mirrorRepeated++;modeExcluded++;return 0;}
 const cases=antiB&&pop(S)===1?[[true,false]]:antiA&&pop(R)===1?[[false,true]]:mirror?[[true,false],[false,true]]:[[false,false]];
 let bestAll=0;
 for(const [needA,needB] of cases){
 const forbidA=new Set,forbidB=new Set;
 if(antiA&&pop(R)===1)forbidA.add(R);if(antiB&&pop(S)===1)forbidB.add(S);
 const tailA=A.p.some((_,v)=>(R>>v&1)&&!A.p.includes(v)),tailB=B.p.some((_,v)=>(S>>v&1)&&!B.p.includes(v));
 if(mirror||tailA&&tailB){for(let v=0;v<a;v++)if((R>>v&1)&&!A.p.includes(v))forbidA.add(((1<<a)-1)^(1<<v));for(let v=0;v<b;v++)if((S>>v&1)&&!B.p.includes(v))forbidB.add(((1<<b)-1)^(1<<v));}
 // Collected symbolic unit at first atom (possibly multiple raw origins).
 const lc=[...new Set(L)],kc=[...new Set(K)],formCount=new Map;
 for(let l of lc)for(let k of kc)formCount.set(l+k,(formCount.get(l+k)||0)+1);
 if(needB)for(let i=0;i<A.I.length;i++)if(formCount.get(L[i]+256)!==1)forbidA.add(A.I[i]);
 if(needA)for(let j=0;j<B.I.length;j++)if(formCount.get(K[j]+256)!==1)forbidB.add(B.I[j]);
 if(forbidA.has(A.I[ta])||forbidB.has(B.I[tb]))continue;
 // A unit masks must include its top and share a positive root; also compatible with B top.
 // B mask may be restricted to those ideals whose products with ALL A units are singleton.
 let best=0,seen=new Set;
 for(let r of subsets(A.R).filter(m=>pop(m)===1)){
   let optional=A.I.map((m,i)=>i).filter(i=>i!==ta&&(A.I[i]&r)&&good[i][tb]&&!forbidA.has(A.I[i]));
   for(let k=0;k<1<<optional.length;k++){
     let is=[ta,...optional.filter((_,j)=>k>>j&1)],key=is.slice().sort((x,y)=>x-y).join(',');
     if(seen.has(key))continue;seen.add(key);let U=is.map(i=>A.I[i]);if(!closed(U)||needA&&pop(R)===1&&!U.includes(R))continue;masksA++;
     let allowed=B.I.map((m,j)=>j).filter(j=>is.every(i=>good[i][j])&&!forbidB.has(B.I[j]));
     if(!allowed.includes(tb))continue;
     let ub=0;const bSeen=new Set;
     for(let q of subsets(B.R).filter(m=>pop(m)===1)){
       let optionalB=allowed.filter(j=>j!==tb&&(B.I[j]&q));
       if(optionalB.length+1<=ub)continue;
       // Small B has at most16 units under common-root bound, so exact closure scan.
       for(let z=0;z<1<<optionalB.length;z++){
         let size=pop(z)+1;if(size<=ub)continue;
         let W=[B.I[tb],...optionalB.filter((_,j)=>z>>j&1).map(j=>B.I[j])],ky=W.slice().sort((x,y)=>x-y).join(',');
         if(bSeen.has(ky))continue;bSeen.add(ky);masksB++;
         if(closed(W)&&(!needB||pop(S)>1||W.includes(S)))ub=size;
       }
     }
     if(ub===0)continue;
     best=Math.max(best,is.length*ub);
   }
 }
 bestAll=Math.max(bestAll,best);
 }
 const best=bestAll;if(!best){emptyCompatibility++;modeExcluded++;return 0;}
 // Every singleton formal positive label with a strict raw pair is deficient.
 // All unit pair products are singleton and positive. Constant singleton exempted.
 let allFreeA=A.I.filter(m=>(m&R)===0).length,allFreeB=B.I.filter(m=>(m&S)===0).length;
 let extra=(allFreeA-1)*(allFreeB-1);interiorVisits+=extra;
 let base=V-Math.ceil((si-1-best)/2),cap=V-Math.ceil((si-1-best+extra)/2);if(base>44&&cap<=44)interiorOnly++;
 modeCount++;if(cap<=44)modeExcluded++;
 return cap;
}
let mixedChecks=0;
// Direct exact cross-product controls at the sharp normalization with both off-diagonals one.
for(let u=1n;u<=8n;u++)for(let v=1n;v<=8n;v++)for(let d=1n;d<=8n;d++)for(let e=1n;e<=8n;e++){
 let L=u+v, num=L*(L+d+e),den=(L+d)*(L+e);assert(num<den&&den-num===d*e,'strict mixed determinant');mixedChecks++;
}
let census={},modeAtlas={};
for(let [a,b] of [[3,5],[4,4]]){let rows=[],removed=[],count=0,modeRows=0;for(let A of lists[a])for(let B of lists[b]){
 if(a===b&&A.shape.localeCompare(B.shape)>0)continue;
 if(A.p.every(x=>x<0)&&B.p.every(x=>x<0))continue;
 if(oldcap(A,B)<=44)continue;
 if(A.M<=4&&B.p.every(x=>x<0)||B.M<=4&&A.p.every(x=>x<0))continue;
 count++;
 let best=0,keep=0,all=0,repeatedKeep=0,kept=[];
 for(let R of subsets(A.R))for(let S of subsets(B.R)){let cap=screen(A,B,R,S);best=Math.max(best,cap);all++;if(cap>44){keep++;kept.push({R,S,cap});if(pop(R)>1||pop(S)>1)repeatedKeep++;}}
 modeRows+=keep;
 const row=[A.shape,B.shape,best,keep,all,repeatedKeep];
 if(best>44){rows.push(row);modeAtlas[A.shape+'+'+B.shape]={A:A.p,B:B.p,kept};}else removed.push(row);
 }census[a+'+'+b]={count,remaining:rows.length,modeRows,rows,removed};
}
const out={modes,modeExcluded,modeCount,rawVisits,masksA,masksB,emptyCompatibility,mirrorRepeated,interiorOnly,interiorVisits,mixedChecks,census,modeAtlas};if(typeof module!=='undefined')console.log(JSON.stringify(out));
