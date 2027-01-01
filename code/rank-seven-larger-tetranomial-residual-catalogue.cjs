'use strict';
// Exact finite-field catalogue: P=1+wX+vX^j+uX^m, deg Q=n<m.
// Bound j<=M, n<=(M-1)j, m<=n+j from the predecessor proof.
function catalogue(p,M){
 const mod=x=>(x%p+p)%p,rows=[];let visits=0,prefixes=0,products=0;
 for(let j=2;j<=M;j++)for(let w=1;w<p;w++)for(let v=1;v<p;v++){
  const cap=(M-1)*j,q=[1];
  for(let t=1;t<=cap+j;t++)q[t]=mod(-w*q[t-1]-v*(q[t-j]??0));
  let nz=1;
  for(let n=1;n<=cap;n++){
   visits++;if(!q[n])continue;if(++nz>M)break;
   let m=0,u=0;for(let t=n+1;t<=n+j;t++){let d=mod((t-1<=n?w*q[t-1]:0)+(t-j>=0&&t-j<=n?v*q[t-j]:0));if(d){m=t;u=mod(-d);break;}}
   prefixes++;if(m<=j||m<=n)continue;products++;
   let ok=true;for(let t=n+1;t<m+n;t++){let d=mod((t-1<=n?w*q[t-1]:0)+(t-j>=0&&t-j<=n?v*q[t-j]:0)+(t-m>=0?u*q[t-m]:0));if(d){ok=false;break;}}
   if(ok)rows.push({j,w,v,m,n,u,edge:q.slice(0,n+1).map((c,i)=>c?i:null).filter(x=>x!==null),Q:q.slice(0,n+1)});
  }
 }
 return {p,M,rows,visits,prefixes,products};
}
const result=catalogue(3,24);
if(result.rows.length!==46||result.rows.some(x=>x.m!==x.j+1||x.n!==x.j-1||x.edge.length!==x.j))throw Error('unexpected ternary catalogue');
let bruteControls=0,bruteMatches=0;
for(let p of [2,3,5])for(let M=2;M<=6;M++){
 const mod=x=>(x%p+p)%p,expected=new Set(catalogue(p,M).rows.map(x=>[x.j,x.w,x.v,x.m,x.n,x.u].join(','))),found=new Set;
 for(let j=2;j<=M;j++)for(let w=1;w<p;w++)for(let v=1;v<p;v++)for(let n=1;n<=(M-1)*j;n++)for(let m=Math.max(j,n)+1;m<=n+j;m++)for(let u=1;u<p;u++){
  const Q=[1];for(let t=1;t<=n;t++)Q.push(mod(-w*(Q[t-1]??0)-v*(Q[t-j]??0)));
  bruteControls++;if(!Q[n]||Q.filter(Boolean).length>M)continue;
  let H=Array(m+n+1).fill(0);
  for(let [i,c] of [[0,1],[1,w],[j,v],[m,u]])for(let t=0;t<=n;t++)H[i+t]=mod(H[i+t]+c*Q[t]);
  if(H[0]===1&&H[m+n]&&H.slice(1,-1).every(c=>!c)){found.add([j,w,v,m,n,u].join(','));bruteMatches++}
 }
 if(found.size!==expected.size||[...found].some(k=>!expected.has(k)))throw Error('direct product mismatch');
}
const out={...result,bruteControls,bruteMatches};
if(typeof module!=='undefined'){module.exports=out;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
