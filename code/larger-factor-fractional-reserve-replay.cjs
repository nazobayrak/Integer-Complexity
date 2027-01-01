'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},p=3,M=24;
let trinomials=0,orders=0,multiples=0,smallReject=0,supportReject=0,profiles=[],hist={};
for(let m=2;m<=M;m++)for(let w=1;w<p;w++)for(let u=1;u<p;u++){
 trinomials++; // P=1+w Z+u Z^m, divide by u for reduction.
 let iu=u===1?1:2,R=new Uint8Array(m);R[0]=1;let ord=0,c=0;
 for(let k=1;k<=M*m;k++){let top=R[m-1];for(let j=m-1;j>0;j--)R[j]=R[j-1];R[0]=(p-top*iu%p)%p;R[1]=(R[1]+p-top*iu*w%p)%p;
  if(R[0]&&R.slice(1).every(v=>v===0)){ord=k;c=R[0];break}}
 if(!ord)continue;orders++;
 let cPow=1;for(let N=ord;N<=M*m;N+=ord){cPow=cPow*c%p;let n=N-m;if(n<=m){smallReject++;continue;}multiples++;
  let Q=[1];for(let j=1;j<=n;j++)Q.push((( -w*(Q[j-1]||0)-u*(Q[j-m]||0))%p+p)%p);
  let H=Array(N+1).fill(0);for(let j=0;j<=n;j++)for(let [a,b] of [[0,1],[1,w],[m,u]])H[j+a]=(H[j+a]+b*Q[j])%p;
  assert(H[0]===1&&H[N]!==0&&H.slice(1,-1).every(x=>!x),'residual product');
  let count=Q.filter(Boolean).length;assert(Q.slice(0,m).every(Boolean)&&count>=m,'prefix support');
  if(count>M){supportReject++;continue;}profiles.push({m,n,w,u,count,ord});hist[m]=(hist[m]||0)+1;
 }
}
// Shape-cap transfer, prior atlas complete. No specific geometry asserted.
function prof(p){let I=[];for(let m=0;m<1<<p.length;m++)if(p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)))I.push(m);return {M:I.length,U:Math.max(...p.map((v,i)=>v<0?I.filter(m=>m>>i&1).length:0))}}
let stats={trinomials,orders,multiples,smallReject,supportReject,retained:profiles.length,maxM:Math.max(...profiles.map(x=>x.m)),maxN:Math.max(...profiles.map(x=>x.n)),hist};
const prior=typeof require==='function'?require('./rank-seven-chain-unit-cap-replay.cjs'):replayInput;
let atlas={},shapeCounts={},removed=[],orientation=[];
for(let [name,v] of Object.entries(prior.atlas)){let A=prof(v.A),B=prof(v.B),b1=0,b2=0;for(let m=3;m<=A.M;m++)for(let n=3;n<=B.M;n++){let p=Math.min(m-1,A.U+A.M-m),q=Math.min(n-1,B.U+B.M-n);if(m>=4)b1=Math.max(b1,Math.floor((m*n+Math.min(p,m-3)*q+1)/2));if(n>=4)b2=Math.max(b2,Math.floor((m*n+p*Math.min(q,n-3)+1)/2));}
 let key=v.A.length+'+'+v.B.length,z=shapeCounts[key]??={total:0,removed:0,oneOrientation:0};z.total++;if(Math.max(b1,b2)<=44){z.removed++;removed.push([name,b1,b2]);continue}
 if(Math.min(b1,b2)<=44){z.oneOrientation++;orientation.push([name,b1,b2,b1<=44?'B larger':'A larger']);}
 atlas[name]={...v,possibleLargerSides:[...(b1>44?['A']:[]),...(b2>44?['B']:[])]};
}
const totals=Object.values(atlas).reduce((s,v)=>{s.shapes++;s.modes+=v.kept.length;for(let m of v.kept)for(let b of m.branches)s.fractionBranches+=b.fr.length;return s},{shapes:0,modes:0,fractionBranches:0});
const result={stats,profiles,shapeCounts,removed,orientation,atlas,totals};
if(typeof module!=='undefined'){module.exports=result;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(result));}
