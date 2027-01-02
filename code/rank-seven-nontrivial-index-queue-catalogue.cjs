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
// a nontrivial lower-grid index. Before the first grid collision
// (DJ), each lower count pair contributes independently of digits.
function thresholds(D,J,a,M,p){let cap=Math.min(Math.floor((M*M-1)/a),D*J-1),C=new Int16Array(cap+2);
 for(let m=0;m*D<=cap;m++)for(let b=0;m*D+b*J<=cap;b++)if(luc(m+b,m,p)){let w=0;for(let s=0;s<a;s++)if(luc(m+b+s,s,p))w++;C[m*D+b*J]+=w;}
 for(let t=1;t<C.length;t++)C[t]+=C[t-1];return C;}
function indexedCensus(M,Dlo,Dhi,amin,amax){let T=new Int32Array(M+1),C=new Int8Array(M+1),raw=0,passed=0,profiles=0,events=0,returns=[],by=[];
 for(let a=amin;a<=amax;a++){if(3*a-2*Math.floor(a/3)>M)continue;let row={a,raw:0,passed:0,profiles:0,returns:0};for(let D=Dlo;D<=Math.min(Dhi,Math.floor((M*M-1)/a)-1);D++)for(let J=D+1;J<M*M/a&&J<D*M;J++)if(gcd(D,J)===1){let cap=Math.min(J*M,M*M);if(cap<=J*a)continue;let L=thresholds(D,J,a,M,3);
  for(let E=J*a+1;E<=cap;E++)if(gcd(a,E)===1){raw++;row.raw++;let t=Math.min(Math.floor((E-1)/a),L.length-2);if(L[t]>M)continue;passed++;row.passed++;
   let d=D*a,j=J*a,odd=d%2?0:j%2?1:2;for(let w=1;w<=(odd===0?1:2);w++)for(let v=1;v<=(odd===1?1:2);v++)for(let u=1;u<=(odd===2?1:2);u++){let n=returns.length;events+=scan(d,j,E,w,v,u,3,M,T,C,returns);for(let k=n;k<returns.length;k++)returns[k]={...returns[k],D,J,a};profiles++;row.profiles++;row.returns+=returns.length-n;}
  }}by.push(row);
 }return{Dlo,Dhi,amin,amax,raw,passed,profiles,events,returns,by};}
let seed=1922027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let controls=0,digits=0,boundChecks=0,known=0;
for(let z=0;z<4000;z++){let p=[2,3,5][rand(3)],a=2+rand(8),D=2+rand(14),J=D+1+rand(17);if(gcd(D,J)!==1)continue;let E=J*a+1+rand(10*a);if(gcd(a,E)!==1)continue;let w=1+rand(p-1),v=1+rand(p-1),u=1+rand(p-1),M=24,Q=[1],L=thresholds(D,J,a,M,p),R=[];for(let k=1;k<a*E;k++)Q[k]=mod(-w*(Q[k-D*a]??0)-v*(Q[k-J*a]??0)-u*(Q[k-E]??0),p);let cap=Math.min(Math.floor((E-1)/a),D*J-1,L.length-2),n=0;
 for(let s=0;s<a;s++)for(let m=0;m*D<=cap;m++)for(let b=0;m*D+b*J<=cap;b++){let i=s*E+a*(m*D+b*J),nz=luc(m+b,m,p)&&luc(m+b+s,s,p);if(Boolean(Q[i])!==nz)throw Error('pre-wrap unique count digit');digits++;n+=+nz;}
 if(n!==L[cap])throw Error('prefix count');scan(D*a,J*a,E,w,v,u,p,M,new Int32Array(M+1),new Int8Array(M+1),R);let D0=dense(D*a,J*a,E,w,v,u,p,M);if(R.map(x=>x.F).join(',')!==D0.join(','))throw Error('dense comparison');for(let x of R){if(n>x.count||x.F<(a-1)*E)throw Error('pre-wrap reserve');boundChecks++;}known+=R.length;controls++;}
let low=indexedCensus(24,2,5,2,10);if(low.returns.length!==4)throw Error('prior nontrivial low catalogue (eight digit rows in four orbits)');for(let x of low.returns){if(!dense(x.D*x.a,x.J*x.a,x.E,x.w,x.v,x.u,3,24).includes(x.F)||x.F<(x.a-1)*x.E)throw Error('known low cofactor control');let L=thresholds(x.D,x.J,x.a,24,3);if(L[Math.min(Math.floor((x.E-1)/x.a),L.length-2)]>x.count)throw Error('known low support reserve');}let high=indexedCensus(24,6,575,2,10);if(high.raw!==5282709||high.passed!==4164778||high.profiles!==16659112||high.events!==742220974||high.returns.length)throw Error('entire indexed catalogue');
let out={controls,digits,boundChecks,known,low,high};if(typeof module!=='undefined'){module.exports={thresholds,indexedCensus,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
