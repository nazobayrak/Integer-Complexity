'use strict';
// General primitive catalogue for sparse four-term P and smaller cofactor Q.
// The two-generator lift proves D<=M, J<=2M-1 after gcd normalization.
const gcd=(a,b)=>b?gcd(b,a%b):a;
function catalogue(p,M){
 const mod=x=>(x%p+p)%p,rows=[];let profiles=0,prefixes=0,products=0;
 for(let D=1;D<=M;D++)for(let J=D+1;J<=2*M-1;J++)if(gcd(D,J)===1)
 for(let w=1;w<p;w++)for(let v=1;v<p;v++){
  profiles++;let q=new Map([[0,1]]),pending=new Map([[D,w],[J,v]]);
  const insert=(H,t,c)=>{c=mod((H.get(t)??0)+c);if(c)H.set(t,c);else H.delete(t);};
  for(let count=1;count<M;count++){
   if(!pending.size)throw Error('nonconstant polynomial has finite inverse');
   let F=Math.min(...pending.keys()),c=mod(-pending.get(F));pending.delete(F);q.set(F,c);
   insert(pending,F+D,w*c);insert(pending,F+J,v*c);prefixes++;
   if(!pending.size)throw Error('nonconstant polynomial has finite inverse');
   let E=Math.min(...pending.keys()),u=mod(-pending.get(E));if(E<=J||E<=F)continue;products++;
   let H=new Map(pending);for(let [t,c] of q)insert(H,t+E,u*c);
   if(H.size===1&&H.has(F+E))rows.push({D,J,E,F,w,v,u,edge:[...q.keys()]});
  }
 }
 return {p,M,profiles,prefixes,products,rows};
}
const result=catalogue(3,24);
if(result.rows.length!==46||result.rows.some(x=>x.D!==1||x.E!==x.D+x.J||x.F!==x.J-1))throw Error('unexpected catalogue');
let bruteControls=0,bruteMatches=0;
for(let p of [2,3,5])for(let M=2;M<=5;M++){
 const mod=x=>(x%p+p)%p,expected=new Set(catalogue(p,M).rows.map(x=>[x.D,x.J,x.E,x.F,x.w,x.v,x.u].join(','))),found=new Set;
 for(let D=1;D<=M;D++)for(let J=D+1;J<=2*M-1;J++)if(gcd(D,J)===1)for(let w=1;w<p;w++)for(let v=1;v<p;v++){
  let Q=[1],cap=(M-1)*J;for(let t=1;t<=cap;t++)Q[t]=mod(-w*(Q[t-D]??0)-v*(Q[t-J]??0));
  let nz=1;
  for(let F=1;F<=cap;F++){if(!Q[F])continue;if(++nz>M)break;
   for(let E=Math.max(F,J)+1;E<=F+J;E++)for(let u=1;u<p;u++){
    bruteControls++;let H=Array(E+F+1).fill(0);for(let [a,c] of [[0,1],[D,w],[J,v],[E,u]])for(let t=0;t<=F;t++)H[a+t]=mod(H[a+t]+c*Q[t]);
    if(H[0]===1&&H[E+F]&&H.slice(1,-1).every(c=>!c)){found.add([D,J,E,F,w,v,u].join(','));bruteMatches++}
   }
  }
 }
 if(found.size!==expected.size||[...found].some(k=>!expected.has(k)))throw Error('direct product mismatch');
}
const out={...result,bruteControls,bruteMatches};
if(typeof module!=='undefined'){module.exports=out;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
