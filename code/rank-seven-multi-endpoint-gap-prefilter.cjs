'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,p)=>(a%p+p)%p;
function luc(n,k,p){while(n||k){if(k%p>n%p)return false;n=Math.floor(n/p);k=Math.floor(k/p)}return true;}
function inverse(a,p){let x=1,y=0,b=p;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}if(a!==1)throw Error('coprime');return mod(x,p);}
function gap(D,J,bE,E,t,b,k){return k*E+t<J*((k*bE+b)%D);}
function rows(D,J,E,p,M,lower,bE){let pool=lower.filter(q=>q.t<E),count=pool.length,degree=0,extra=0;
 if(count+2>M)return{pass:false,stage:0,count};
 for(let k=1;k<=M;k++){if(!gap(D,J,bE,E,0,0,k))return{pass:true,stage:k,count,degree,extra};
  pool=pool.filter(q=>gap(D,J,bE,E,q.t,q.b,k));let mixed=false;for(let q of pool)if(luc(q.a+q.b+k,k,p)){count++;degree=Math.max(degree,k*E+q.t);if(k>=2)extra++;if(q.t>0)mixed=true;}
  if(count>M)return{pass:false,stage:k,count,degree,extra};if(k>=2&&!mixed)return{pass:true,stage:k,count,degree,extra,stall:true};
 }throw Error('M+1 pure endpoint positions');}
function census(M,p,Dmin){let pairs=0,raw=0,pre=0,pre2=0,pre3=0,stage={},wrap={},stalls={},extra=0;
 for(let D=Dmin;D<M*M;D++)for(let J=D+1;J<M*M&&J<D*M;J++)if(gcd(D,J)===1){let cap=Math.min(J*M,M*M,D*J-D-J);if(cap<=J)continue;pairs++;
  let rep=new Uint8Array(2*cap+1),lower=[];for(let a=0;a*D<=2*cap;a++)for(let b=0;a*D+b*J<=2*cap;b++){let t=a*D+b*J;rep[t]=1;if(t<=cap&&luc(a+b,a,p))lower.push({t,a,b});}lower.sort((a,b)=>a.t-b.t);let inv=inverse(J%D,D);
  for(let E=J+1;E<=cap;E++)if(!rep[E]){raw++;let n=0;for(let q of lower){if(q.t>=E)break;n++;}if(n+2>M)continue;pre++;let count=n;for(let q of lower){if(q.t>=E)break;if(!rep[E+q.t]&&((q.a+q.b+1)%p!==0))count++;}if(count>M)continue;pre2++;
   let bE=E*inv%D;if(!gap(D,J,bE,E,0,0,2)){pre3++;wrap[2]=(wrap[2]??0)+1;continue;}let R=rows(D,J,E,p,M,lower,bE);extra+=R.extra;if(R.pass){pre3++;let table=R.stall?stalls:wrap;table[R.stage]=(table[R.stage]??0)+1;}else stage[R.stage]=(stage[R.stage]??0)+1;
  }}
 return{pairs,raw,pre,pre2,pre3,stage,wrap,stalls,extra};}
let summary=census(24,3,6);if(summary.raw!==17556138||summary.pre!==16292168||summary.pre2!==15205150)throw Error('prior gap census');
let fixtures=0,gapChecks=0,digitChecks=0,cofactorChecks=0,coeffChoices=0;
for(let D=2;D<=10;D++)for(let J=D+1;J<=D+9;J++)if(gcd(D,J)===1){
 let cap=D*J-D-J;if(cap<=J)continue;let inv=inverse(J%D,D),rep=new Uint8Array((D+1)*cap+1);for(let a=0;a*D<rep.length;a++)for(let b=0;a*D+b*J<rep.length;b++)rep[a*D+b*J]=1;
 for(let E=J+1;E<=cap;E++)if(!rep[E]){let bE=E*inv%D,tau=1;while(!rep[tau*E])tau++;if(tau>D)throw Error('D E in S');
 for(let k=1;k<=tau;k++)for(let a=0;a*D<E;a++)for(let b=0;a*D+b*J<E;b++){let t=a*D+b*J;if(gap(D,J,bE,E,t,b,k)!==!rep[k*E+t])throw Error('canonical gap');gapChecks++;}
 for(let p of [2,3,5])for(let w of [1,p-1])for(let v of [1,p-1]){let u=p-1,L=[];for(let a=0;a*D<E;a++)for(let b=0;a*D+b*J<E;b++)if(luc(a+b,a,p))L.push({t:a*D+b*J,a,b});let R=rows(D,J,E,p,2000,L,bE),Q=[1];
  for(let n=1;n<tau*E;n++)Q[n]=mod(-w*(Q[n-D]??0)-v*(Q[n-J]??0)-u*(Q[n-E]??0),p);
  for(let s=0;s<tau;s++)for(let a=0;a*D<E;a++)for(let b=0;a*D+b*J<E;b++){let t=a*D+b*J;if(Array.from({length:s},(_,k)=>!rep[(k+1)*E+t]).every(Boolean)){let nz=luc(a+b,a,p)&&luc(a+b+s,s,p);if(Boolean(Q[s*E+t])!==nz)throw Error('unique endpoint digit');digitChecks++;}}
  if(R.count>Q.filter(Boolean).length)throw Error('stripe count');coeffChoices++;
  for(let F=E+1;F<=Math.min(7*E,350);F++){while(Q.length<=F+E){let n=Q.length;Q.push(mod(-w*(Q[n-D]??0)-v*(Q[n-J]??0)-u*(Q[n-E]??0),p));}if(!Q[F]||Q.slice(F+1,F+E).some(Boolean)||!Q[F+E])continue;cofactorChecks++;if(F<R.degree||Q.slice(0,F+1).filter(Boolean).length<R.count)throw Error('degree reserve');}
 }fixtures++;
 }}
let out={...summary,fixtures,gapChecks,digitChecks,cofactorChecks,coeffChoices};if(typeof module!=='undefined'){module.exports={rows,census,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
