'use strict';
// §221: first effective-depth candidates for strict larger-lower winner.
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=x=>(x%3n+3n)%3n;
function choose(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x;}
function candidates(d,z,e,q,l,h){let T=2*e+z,U=2*h+l-1,out=[];for(let a=0;a<=2;a++)for(let c=0;c<=Math.floor((T-a*e)/z);c++){let b=(U-a*h-c*l)/q;if(!Number.isInteger(b)||b<0)continue;let t=a*e+b*d+c*z;if(t>T)continue;let C=choose(a+b+c,a)*choose(b+c,c);if(C%3n)out.push({a,b,c,t,C});}return out.sort((a,b)=>a.t-b.t);}
let seed=2212027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,pure=0,earlyUnique=0,earlyTie=0,terminal=0,compatible=0,maxCandidates=0,earlyKinds={},terminalKinds={},mixedStripe=0,pureStripe=0;
function check(d,z,e,q,l,h,w,v,u){let T=2*e+z,U=2*h+l-1,H=Array.from({length:T+1},()=>rand(7)-3);H[0]=1;let X=exact([[d,q,w],[z,l,v],[e,h,u]],H,T,3n),rows=candidates(d,z,e,q,l,h),t=rows.length?rows[0].t:T,first=rows.filter(r=>r.t===t),expected=t===T?-u*u*v:0n;assert(t>2*e,'beyond opposing endpoint');assert(new Set(first.map(r=>r.a)).size===first.length,'one per endpoint count');
 for(let r of first)expected+=BigInt((-1)**(r.a+r.b+r.c))*r.C*u**BigInt(r.a)*w**BigInt(r.b)*v**BigInt(r.c);
 let loss=X.G[t]-U;assert(loss<=0||X.A[t]%3n**BigInt(loss)===0n,'depth bound');let scaled=loss>0?X.A[t]/3n**BigInt(loss):X.A[t]*3n**BigInt(-loss);assert(mod(scaled-expected)===0n,'earliest larger winning digit');
 function digitAt(t,depth,digit){let gap=X.G[t]-depth;assert(gap<=0||X.A[t]%3n**BigInt(gap)===0n,'stripe depth');let scaled=gap>0?X.A[t]/3n**BigInt(gap):X.A[t]*3n**BigInt(-gap);assert(mod(scaled-digit)===0n&&mod(digit)!==0n,'strict larger interior stripe');}
 for(let j=1;j*d<z;j++){digitAt(j*d,j*q,(-w)**BigInt(j));pureStripe++;}if(d+z<e){digitAt(d+z,q+l,2n*w*v);mixedStripe++;}
 if(!rows.length)pure++;else if(t<T){if(first.length===1)earlyUnique++;else{earlyTie++;let k=first.map(x=>x.a).join(',');earlyKinds[k]=(earlyKinds[k]??0)+1;assert(first.some(x=>x.a===0),'early tie involves no endpoint words');}}else{terminal++;let k=first.map(x=>x.a).join(',');terminalKinds[k]=(terminalKinds[k]??0)+1;}
 if(!mod(expected))compatible++;maxCandidates=Math.max(maxCandidates,rows.length);fixtures++;
}
for(let t=0;t<14000;t++){let d=1+rand(9),z=d+1+rand(Math.min(23*d,40)),e=z+1+rand(z),q=1+rand(15),l=Math.floor(q*z/d)+1+rand(5),h=Math.floor(l*e/z)+1+(t%5===0?rand(8):0);check(d,z,e,q,l,h,BigInt(1+rand(2)),BigInt(1+rand(2)),BigInt(1+rand(2)));}
let out={fixtures,pure,earlyUnique,earlyTie,terminal,compatible,maxCandidates,earlyKinds,terminalKinds,mixedStripe,pureStripe};if(typeof module!=='undefined')module.exports={candidates,controls:out};console.log(JSON.stringify(out));