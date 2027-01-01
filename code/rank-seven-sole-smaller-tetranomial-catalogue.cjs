'use strict';
function catalogue(p,M){
 const mod=x=>(x%p+p)%p,rows=[];let profiles=0,prefixes=0;
 for(let j=2;j<M;j++)for(let m=j+1;m<=M*j;m++)for(let w=1;w<p;w++)for(let v=1;v<p;v++)for(let u=1;u<p;u++){
  profiles++;let q=[0],pending=new Map([[1,w],[j,v],[m,u]]);
  for(let count=1;count<M;count++){if(!pending.size)throw Error('finite inverse');let n=Math.min(...pending.keys()),c=mod(-pending.get(n));pending.delete(n);q.push(n);
   for(let[a,b]of[[1,w],[j,v],[m,u]]){let t=n+a,d=mod((pending.get(t)??0)+b*c);if(d)pending.set(t,d);else pending.delete(t);}prefixes++;
   if(n>m&&pending.size===1&&pending.has(n+m))rows.push({j,m,n,w,v,u,edge:q.slice(1),count:q.length});}
 }
 let patterns=[...new Map(rows.map(x=>[[x.j,x.m,x.n,...x.edge].join(','),x])).values()];return{rows,patterns,profiles,prefixes};
}
const M=24,p=3,A=catalogue(p,M);let nonreflected=A.patterns.filter(x=>x.m!==x.j+1);
if(A.rows.length!==182||A.patterns.length!==91||nonreflected.length!==19)throw Error('sole catalogue');
let controls=0,matches=0,validControls=0;
function productCheck(p,j,m,n,w,v,u,Q){let mod=x=>(x%p+p)%p,H=Array(n+m+1).fill(0);for(let[a,b]of[[0,1],[1,w],[j,v],[m,u]])for(let i=0;i<=n;i++)H[a+i]=mod(H[a+i]+b*Q[i]);return H[0]===1&&H[n+m]!==0&&H.slice(1,-1).every(x=>!x);}
for(let x of A.rows){const mod=z=>(z%3+3)%3,Q=[1];for(let t=1;t<=x.n;t++)Q[t]=mod(-x.w*(Q[t-1]??0)-x.v*(Q[t-x.j]??0)-x.u*(Q[t-x.m]??0));if(!productCheck(3,x.j,x.m,x.n,x.w,x.v,x.u,Q)||Q.filter(Boolean).length!==x.count)throw Error('dense product');validControls++;}
for(let p of [2,3,5])for(let M=3;M<=6;M++){
 const mod=x=>(x%p+p)%p,expected=new Set(catalogue(p,M).rows.map(x=>[x.j,x.m,x.n,x.w,x.v,x.u].join(','))),found=new Set;
 for(let j=2;j<M;j++)for(let m=j+1;m<=M*j;m++)for(let w=1;w<p;w++)for(let v=1;v<p;v++)for(let u=1;u<p;u++){
  const Q=[1];let nz=1;for(let n=1;n<=(M-1)*m;n++){Q[n]=mod(-w*(Q[n-1]??0)-v*(Q[n-j]??0)-u*(Q[n-m]??0));if(!Q[n])continue;if(++nz>M)break;if(n<=m)continue;controls++;if(productCheck(p,j,m,n,w,v,u,Q)){found.add([j,m,n,w,v,u].join(','));matches++;}}
 }
 if(found.size!==expected.size||[...found].some(k=>!expected.has(k)))throw Error('catalogue dense comparison');
}
const out={p,M,rows:A.rows,patterns:A.patterns,nonreflected,profiles:A.profiles,prefixes:A.prefixes,controls,matches,validControls};
if(typeof module!=='undefined'){module.exports=out;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
