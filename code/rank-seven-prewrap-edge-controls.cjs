'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(x,p)=>(x%p+p)%p;
let cases=0,stripChecks=0,rankChecks=0,products=0,degreeChecks=0;
for(let p of [2,3,5])for(let D=2;D<=5;D++)for(let J=D+1;J<=D+5;J++)if(gcd(D,J)===1)for(let a=2;a<=6;a++)for(let E=a*J+1;E<=a*J+5;E++)if(gcd(a,E)===1)for(let w of [1,p-1])for(let v of [1,p-1]){
 let u=p-1,N=a*E-1,Q=[1];for(let t=1;t<=N;t++)Q[t]=mod(-w*(Q[t-D*a]??0)-v*(Q[t-J*a]??0)-u*(Q[t-E]??0),p);
 let prev=[1],cap=Math.floor((E-1)/a),count=0;
 for(let s=0;s<a;s++){let cur=[];for(let t=0;t<=cap;t++){let q=mod((prev[t]??0)-w*(cur[t-D]??0)-v*(cur[t-J]??0),p);cur.push(q);let expected=mod((-u)**s*q,p);if(Q[s*E+a*t]!==expected)throw Error('pre-wrap inverse');stripChecks++;if(q)count++;}prev=cur;}
 if(count<3*a-2*Math.floor(a/p))throw Error('rank reserve');rankChecks++;cases++;
 // Independent finite binomial products, if any, through the local test horizon.
 let H=Array(N+E+1).fill(0),nz=0;for(let F=0;F<=N;F++)if(Q[F]){nz++;for(let [i,c]of[[0,1],[D*a,w],[J*a,v],[E,u]])H[F+i]=mod(H[F+i]+c*Q[F],p);if(F>E&&H[F+E]&&H.slice(1,F+E).every(x=>!x)){products++;if(F<(a-1)*E||nz<count)throw Error('degree/support bound');degreeChecks++;}}
}
const out={cases,stripChecks,rankChecks,products,degreeChecks};
if(typeof module!=='undefined'){module.exports=out;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
