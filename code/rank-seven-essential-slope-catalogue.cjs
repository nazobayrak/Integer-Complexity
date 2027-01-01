'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a;
const p=3,M=24;
function lucas(k,j,p){while(k||j){if(k%p+j%p>=p)return false;k=Math.floor(k/p);j=Math.floor(j/p);}return true}
let strict=[],strictHist={};
for(let J=2;J<M;J++)for(let L=1;L<M;L++){
 let fail=false;for(let j=1;j<=L;j++)if(lucas(J,j,p))fail=true;if(fail)continue;
 let terms=[];for(let k=0;k<J;k++)for(let j=0;j<=L;j++)if(lucas(k,j,p))terms.push([k,j]);terms.push([J,0]);
 if(terms.length<=M){strict.push({J,L,count:terms.length,terms});strictHist[J]=(strictHist[J]||0)+1;}
}
let trinomials=0,orders=0,multiples=0,supportReject=0,profiles=[],hist={};
for(let E=3;E<=M;E++)for(let D=2;D<E;D++)if(gcd(E,D)===1)for(let w=1;w<p;w++)for(let u=1;u<p;u++){
 trinomials++;let R=new Uint8Array(E);R[0]=1;let ord=0,iu=u===1?1:2;
 for(let j=1;j<=M*E;j++){let top=R[E-1];for(let i=E-1;i>0;i--)R[i]=R[i-1];R[0]=(p-top*iu%p)%p;R[D]=(R[D]+p-top*iu*w%p)%p;if(R[0]&&R.slice(1).every(x=>!x)){ord=j;break;}}
 if(!ord)continue;orders++;
 for(let K=ord;K<=M*E;K+=ord){let F=K-E;if(F<=E)continue;multiples++;let Q=[1];for(let j=1;j<=F;j++)Q.push(((-w*(Q[j-D]||0)-u*(Q[j-E]||0))%p+p)%p);
 let H=Array(K+1).fill(0);for(let i=0;i<=F;i++)for(let [j,v] of [[0,1],[D,w],[E,u]])H[i+j]=(H[i+j]+v*Q[i])%p;assert(H[0]===1&&H[K]&&H.slice(1,-1).every(x=>!x),'binomial quotient');
 let edge=Q.map((v,j)=>v&&j?j:0).filter(Boolean),count=edge.length+1;if(count>M){supportReject++;continue;}
 profiles.push({E,D,F,w,u,ord,count,edge});hist[E]=(hist[E]||0)+1;
 }
}
const patterns=[];for(let x of profiles){let key=[x.E,x.D,x.F,...x.edge].join(',');if(!patterns.some(v=>v.key===key))patterns.push({...x,key})}

// Independent recurrence checks of every allowed primitive degree, not quotient-ring orders.
let direct=[],directProducts=0,strictBinomialChecks=0;
for(let E=3;E<=M;E++)for(let D=2;D<E;D++)if(gcd(E,D)===1)for(let w=1;w<p;w++)for(let u=1;u<p;u++){
 let Q=[1],Fmax=(M-1)*E;for(let j=1;j<=Fmax;j++)Q.push(((-w*(Q[j-D]||0)-u*(Q[j-E]||0))%p+p)%p);
 let count=0;for(let F=0;F<=Fmax;F++){if(Q[F])count++;if(F<=E||!Q[F]||count>M)continue;directProducts++;let okay=true;
  for(let j=F+1;j<F+E;j++){let a=j-D<=F?(Q[j-D]||0):0,b=j-E<=F?(Q[j-E]||0):0;if((w*a+u*b)%p){okay=false;break;}}
  if(okay)direct.push([E,D,F,w,u].join(','));
 }
}
let keys=profiles.map(x=>[x.E,x.D,x.F,x.w,x.u].join(',')).sort();assert(JSON.stringify(keys)===JSON.stringify(direct.sort()),'direct profile catalogue');
function binom(n,k){let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-k+i)/BigInt(i);return b;}
for(let J=0;J<M;J++)for(let L=0;L<M;L++){assert(lucas(J,L,p)===(binom(J+L,L)%BigInt(p)!==0n),'Lucas');strictBinomialChecks++;}
let strictInverseProfiles=0,strictInverseDigit=0,strictInverseCancel=0;
for(let p0 of [2n,3n,5n]){let p=p0;const norm=(a,d)=>{if(!a)return[0n,0];while(d>0&&a%p===0n){a/=p;d--;}return[a,d]};const add=(x,y)=>{let d=Math.max(x[1],y[1]);return norm(x[0]*p**BigInt(d-x[1])+y[0]*p**BigInt(d-y[1]),d)},mul=(x,y)=>norm(x[0]*y[0],x[1]+y[1]),neg=x=>[-x[0],x[1]],mod=x=>(x%p+p)%p;
 for(let delta=1;delta<=4;delta++)for(let e=delta+1;e<=2*delta+4;e++)for(let q=1;q<=3;q++){let h=Math.floor(q*e/delta)+1,w=1n+(BigInt(e)% (p-1n)),u=1n+(BigInt(delta)% (p-1n)),P=Array.from({length:e+1},(_,i)=>i===0?[1n,0]:i===delta?[w,q]:i===e?[u,h]:[BigInt((i+e+q)%2),0]);
 let Q=[[1n,0]],N=4*e-1;for(let t=1;t<=N;t++){let a=[BigInt((t+delta)%5===0),0];for(let i=1;i<=Math.min(t,e);i++)a=add(a,neg(mul(P[i],Q[t-i])));Q.push(a);}
 strictInverseProfiles++;
 for(let k=0;k<=3;k++)for(let j=0;j*delta<e;j++){if(!k&&!j)continue;let d=k*h+j*q,t=k*e+j*delta,expected=mod((-1n)**BigInt(k+j)*binom(k+j,j)*u**BigInt(k)*w**BigInt(j)),a=Q[t];if(expected){assert(a[1]===d&&mod(a[0])===expected,'strict stripe digit');strictInverseDigit++;}else{assert(a[1]<d,'strict stripe cancellation');strictInverseCancel++;}}
 }
}
const controls={directProducts,strictBinomialChecks,strictInverseProfiles,strictInverseDigit,strictInverseCancel};

const result={strict,strictHist,trinomials,orders,multiples,supportReject,profiles,hist,patterns,controls};
if(typeof module!=='undefined'){module.exports=result;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(result));}