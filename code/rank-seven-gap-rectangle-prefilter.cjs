'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):a;function luc(n,k,p){while(n||k){if(k%p>n%p)return false;n=Math.floor(n/p);k=Math.floor(k/p)}return true}
function census(M,p,Dmin){
 let pairs=0,raw=0,pre=0,pre2=0;
 for(let D=Dmin;D<M*M;D++)for(let J=D+1;J<M*M&&J<D*M;J++)if(gcd(D,J)===1){let cap=Math.min(J*M,M*M,D*J-D-J);if(cap<=J)continue;pairs++;
  let rep=new Uint8Array(2*cap+1),lower=[];for(let a=0;a*D<=2*cap;a++)for(let b=0;a*D+b*J<=2*cap;b++){let t=a*D+b*J;rep[t]=1;if(t<=cap&&luc(a+b,a,p))lower.push({t,a,b});}lower.sort((a,b)=>a.t-b.t);
  for(let E=J+1;E<=cap;E++)if(!rep[E]){raw++;let n=0;for(let q of lower){if(q.t>=E)break;n++;}if(n+2>M)continue;pre++;let count=n;for(let q of lower){if(q.t>=E)break;if(!rep[E+q.t]&&((q.a+q.b+1)%p!==0))count++;}if(count>M)continue;pre2++;}}
 return{pairs,raw,pre,pre2};
}
const summary=census(24,3,6);if(summary.raw!==17556138||summary.pre!==16292168||summary.pre2!==15205150)throw Error('gap census');
let gapChecks=0,fieldChecks=0;const mod=(x,p)=>(x%p+p)%p;
for(let D=2;D<=12;D++)for(let J=D+1;J<=D+12;J++)if(gcd(D,J)===1){
 let cap=D*J,rep=new Uint8Array(2*cap+1);for(let a=0;a*D<=2*cap;a++)for(let b=0;a*D+b*J<=2*cap;b++)rep[a*D+b*J]=1;
 for(let E=J+1;E<=D*J-D-J;E++)if(!rep[E]){let i=0,j=0;for(let k=1;k<D;k++)if((D*J-k*J-E)%D===0){j=k;i=(D*J-k*J-E)/D;break;}if(i<=0||j<=0)throw Error('gap rectangle');
 for(let a=0;a*D<E;a++)for(let b=0;a*D+b*J<E;b++){let t=a*D+b*J;if(Boolean(!rep[E+t])!==(a<i&&b<j))throw Error('gap rectangle test');gapChecks++;}
 for(let p of [2,3,5]){let Q=[1];for(let t=1;t<2*E;t++)Q[t]=mod(-(Q[t-D]??0)-(Q[t-J]??0)-(Q[t-E]??0),p);let n=0,m=0;for(let a=0;a*D<E;a++)for(let b=0;a*D+b*J<E;b++){let t=a*D+b*J;if(Boolean(Q[t])!==luc(a+b,a,p))throw Error('pure');if(Q[t])n++;if(!rep[E+t]){let z=luc(a+b,a,p)&&(a+b+1)%p!==0;if(Boolean(Q[E+t])!==z)throw Error('shifted');if(z)m++;fieldChecks++;}}}
 }}
const out={...summary,gapChecks,fieldChecks};
if(typeof module!=='undefined'){module.exports=out;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
