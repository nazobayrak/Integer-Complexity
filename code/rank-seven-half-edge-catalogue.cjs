'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):a;
function catalogue(p,M,essential){
 const mod=x=>(x%p+p)%p,rows=[];let profiles=0,prefixes=0;
 for(let J=3;J<2*M;J+=2)for(let a=essential?2:1;a<=(essential?M:1);a++)for(let E=J*a+1;E<=J*M;E++)if(gcd(a,E)===1)
 for(let w=1;w<p;w++)for(let v=1;v<p;v++)for(let u=1;u<p;u++){
  profiles++;let q=[0],pending=new Map([[2*a,w],[J*a,v],[E,u]]);
  for(let count=1;count<M;count++){if(!pending.size)throw Error('finite inverse');let F=Math.min(...pending.keys()),c=mod(-pending.get(F));pending.delete(F);q.push(F);
   for(let[b0,b]of[[2*a,w],[J*a,v],[E,u]]){let t=F+b0,d=mod((pending.get(t)??0)+b*c);if(d)pending.set(t,d);else pending.delete(t);}prefixes++;
   if(F>E&&pending.size===1&&pending.has(F+E))rows.push({J,a,E,F,w,v,u,edge:q.slice(1),count:q.length});}
 }
 let patterns=[...new Map(rows.map(x=>[[x.J,x.a,x.E,x.F,...x.edge].join(','),x])).values()];return{rows,patterns,profiles,prefixes};
}
const p=3,M=24,A=catalogue(p,M,true),B=catalogue(p,M,false),nonreflected=B.patterns.filter(x=>x.E!==(x.J+2)*x.a);
if(A.rows.length!==0||B.rows.length!==48||B.patterns.length!==24||nonreflected.length!==12)throw Error('half-edge catalogue');
function product(p,x,Q){let mod=z=>(z%p+p)%p,H=Array(x.E+x.F+1).fill(0);for(let[a,b]of[[0,1],[2*x.a,x.w],[x.J*x.a,x.v],[x.E,x.u]])for(let i=0;i<=x.F;i++)H[i+a]=mod(H[i+a]+b*Q[i]);return H[0]===1&&H.at(-1)!==0&&H.slice(1,-1).every(v=>!v);}
let denseControls=0,denseMatches=0,validControls=0;
for(let x of B.rows){let mod=z=>(z%3+3)%3,Q=[1];for(let t=1;t<=x.F;t++)Q[t]=mod(-x.w*(Q[t-2*x.a]??0)-x.v*(Q[t-x.J*x.a]??0)-x.u*(Q[t-x.E]??0));if(!product(3,x,Q)||Q.filter(Boolean).length!==x.count)throw Error('valid dense product');validControls++;}
for(let p of [2,3,5])for(let M=3;M<=6;M++)for(let essential of [false,true]){
 let mod=x=>(x%p+p)%p,key=x=>[x.J,x.a,x.E,x.F,x.w,x.v,x.u].join(','),expected=new Set(catalogue(p,M,essential).rows.map(key)),found=new Set;
 for(let J=3;J<2*M;J+=2)for(let a=essential?2:1;a<=(essential?M:1);a++)for(let E=J*a+1;E<=J*M;E++)if(gcd(a,E)===1)for(let w=1;w<p;w++)for(let v=1;v<p;v++)for(let u=1;u<p;u++){
  let Q=[1],nz=1;for(let F=1;F<=(M-1)*E;F++){Q[F]=mod(-w*(Q[F-2*a]??0)-v*(Q[F-J*a]??0)-u*(Q[F-E]??0));if(!Q[F])continue;if(++nz>M)break;if(F<=E)continue;denseControls++;let x={J,a,E,F,w,v,u};if(product(p,x,Q)){found.add(key(x));denseMatches++;}}
 }
 if(found.size!==expected.size||[...found].some(x=>!expected.has(x)))throw Error('half dense comparison');
}
const out={p,M,essential:A,dominated:B,nonreflected,denseControls,denseMatches,validControls};
if(typeof module!=='undefined'){module.exports=out;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
