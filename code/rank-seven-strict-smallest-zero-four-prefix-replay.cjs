'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=x=>(x%3n+3n)%3n;
let seed=2352027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,high=0,low=0,prefix=0,earlier=0,mixed=0,lowerMixed=0,wall=0;
function coefficient(X,t,D){let k=X.G[t]-D;assert(k<=0||X.A[t]%3n**BigInt(k)===0n,'depth cap');return k<=0?X.A[t]*3n**BigInt(-k):X.A[t]/3n**BigInt(k);}
function check(d,z,e,q,l,h,w,v,u){let T=e+2*d,eps=2*d-e,D=h+2*q-1,P=[[d,q,w],[z,l,v],[e,h,u]],H=Array.from({length:T+1},()=>rand(7)-3);H[0]=1;fixtures++;let X=exact(P,H,T,3n);
 if(h<2*q-1){assert(mod(coefficient(X,T,D)+u*w*w)===0n,'low-depth unique');low++;return;}
 if(h===2*q){assert(mod(coefficient(X,T,2*h)-u*u*BigInt(H[eps]))===0n,'high-depth prefix zero');H[eps]=0;X=exact(P,H,T,3n);assert(mod(coefficient(X,T,D)+u*w*w)===0n,'high-depth next digit');high++;return;}
 prefix++;assert(h===2*q-1&&q%4===3&&q>=7,'necessary corridor');
 for(let j=1;j<eps;j++){assert(mod(coefficient(X,2*e+j,D)-u*u*BigInt(H[j]))===0n,'earliest prefix');earlier++;}
 assert(mod(coefficient(X,T,D)-u*u*BigInt(H[eps])+u*w*w)===0n,'forced prefix');for(let j=1;j<eps;j++)H[j]=0;H[eps]=1;P[2][2]=1n;X=exact(P,H,T,3n);
 assert(mod(coefficient(X,z+eps,l)+v)===0n,'mandatory η+ε');mixed++;
 if(d+eps===z){assert(6*z===7*d&&q===7,'wall');wall++;}else{assert(mod(coefficient(X,d+eps,q)+w)===0n,'mandatory δ+ε');lowerMixed++;}
}
for(let d=5;d<=84;d++)for(let z=d+1;4*z<5*d;z++){if(d%2)continue;let e=2*z-d/2;for(let q=2;q<=105;q++){let l=Math.ceil(q*z/d)-1,h=(4*l-q+1)/2;if(l<=q||!Number.isInteger(h)||4*(q*z-l*d)>=d||q*z<=l*d||h*d<=q*e)continue;check(d,z,e,q,l,h,1n,BigInt(1+rand(2)),BigInt(1+rand(2)));}}
let out={fixtures,high,low,prefix,earlier,mixed,lowerMixed,wall};if(typeof module!=='undefined')module.exports=out;console.log(JSON.stringify(out));