'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,p)=>(a%p+p)%p;
function luc(n,k,p){while(n||k){if(k%p>n%p)return false;n=Math.floor(n/p);k=Math.floor(k/p)}return true}
function inv(a,p){let x=1,y=0,b=p;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}return mod(x,p);}
function gap(D,J,E,B,t,b,k){return k*E+t<J*((k*B+b)%D);}
function prefilter(D,J,E,B,lower,M){let count=0;for(let q of lower){if(q.t>=E)break;count++;}if(count+2>M)return false;
 let pool=lower.filter(q=>q.t<E);for(let s=1;s<=M;s++){if(!gap(D,J,E,B,0,0,s))return true;let mixed=false;pool=pool.filter(q=>gap(D,J,E,B,q.t,q.b,s));for(let q of pool)if(luc(q.a+q.b+s,s,3)){count++;if(q.t>0)mixed=true;}if(count>M)return false;if(s>=2&&!mixed)return true;}throw Error('support cap');
}
// Fixed three streams, each event is consumed only once. Position/field
// arrays are reusable between coefficient profiles for the full box.
function scan(D,J,E,w,v,u,p,M,T,C,returns){let n=1,i=0,j=0,k=0,events=0;T[0]=0;C[0]=1;
 while(n<=M){let a=i<n?T[i]+D:Infinity,b=j<n?T[j]+J:Infinity,c=k<n?T[k]+E:Infinity,t=Math.min(a,b,c),z=0;if(t===Infinity)throw Error('polynomial inverse cannot terminate');
  if(a===t){z+=w*C[i++];events++;}if(b===t){z+=v*C[j++];events++;}if(c===t){z+=u*C[k++];events++;}z=mod(-z,p);if(!z)continue;
  let F=T[n-1];if(t-F>E)throw Error('degree gap');if(F>E&&t-F===E)returns.push({D,J,E,F,w,v,u,count:n,positions:Array.from(T.slice(0,n))});
  T[n]=t;C[n]=z;n++;
 }return events;}
function dense(D,J,E,w,v,u,p,M){let Q=[1],positions=[0],out=[];for(let t=1;positions.length<=M;t++){let z=mod(-w*(Q[t-D]??0)-v*(Q[t-J]??0)-u*(Q[t-E]??0),p);Q[t]=z;if(!z)continue;let f=positions.at(-1);if(f>E&&t-f===E)out.push(f);positions.push(t);}return out;}
function census(M,Dlo,Dhi){let T=new Int32Array(M+1),C=new Int8Array(M+1),raw=0,passed=0,profiles=0,events=0,returns=[];
 for(let D=Dlo;D<=Dhi;D++)for(let J=D+1;J<M*M&&J<D*M;J++)if(gcd(D,J)===1){let cap=Math.min(J*M,M*M,D*J-D-J);if(cap<=J)continue;let B=inv(J%D,D),lower=[];for(let a=0;a*D<=cap;a++)for(let b=0;a*D+b*J<=cap;b++)if(luc(a+b,a,3))lower.push({t:a*D+b*J,a,b});lower.sort((a,b)=>a.t-b.t);
  for(let E=J+1;E<=cap;E++){let bE=E*B%D;if(E>=bE*J)continue;raw++;if(!prefilter(D,J,E,bE,lower,M))continue;passed++;
   for(let w=1;w<=(D%2?1:2);w++)for(let v=1;v<=(D%2?2:1);v++)for(let u=1;u<=2;u++){events+=scan(D,J,E,w,v,u,3,M,T,C,returns);profiles++;}
  }
 }return{Dlo,Dhi,raw,passed,profiles,events,returns};}
let seed=1892027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let controls=0,known=0;for(let z=0;z<3000;z++){let p=[2,3,5,7][rand(4)],D=1+rand(9),J=D+1+rand(10),E=J+1+rand(15),M=4+rand(24),w=1+rand(p-1),v=1+rand(p-1),u=1+rand(p-1),R=[];scan(D,J,E,w,v,u,p,M,new Int32Array(M+1),new Int8Array(M+1),R);let D0=dense(D,J,E,w,v,u,p,M);if(R.map(x=>x.F).join(',')!==D0.join(','))throw Error('dense full inverse comparison');known+=R.length;controls++;}
let summary=census(24,6,575);if(summary.raw!==17556138||summary.passed!==9577917||summary.profiles!==38311668||summary.events!==1739585589||summary.returns.length!==0)throw Error('complete primitive gap catalogue');let out={controls,known,...summary};if(typeof module!=='undefined'){module.exports={scan,census,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
