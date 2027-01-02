'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
let seed=2092027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},q1=0,q2=0,openHalf=0,halfBoundary=0,j2Half=0;
function run(d,e,q,h,eps,T,kind){let w=BigInt(1+rand(2)),u=BigInt(1+rand(2)),H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;assert(T>2*e&&T<3*e,'integral-prefix terminal');let X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,3n),D,B;
 if(kind===1){D=7;B=-5n*u*w**4n;q1++;}
 if(kind===2){D=12;B=w**6n;q2++;}
 if(kind===3){D=6*q;B=w**6n;openHalf++;}
 if(kind===4){let r=eps*2>=d?eps-d/2:-1;let c=r<0?0:H[r];if(c){D=h+3*q;B=4n*u*w**3n;}else{D=2*h;B=-2n*u*u;}halfBoundary++;}
 let loss=X.G[T]-D;assert(loss>=0&&X.A[T]%3n**BigInt(loss)===0n&&mod(X.A[T]/3n**BigInt(loss)-B,3n)===0n&&B%3n!==0n,'forced terminal nonzero');
}
for(let d=3;d<=38;d++)for(let e=2*d+1;e<3*d;e++)for(let eps=1;eps<d;eps+=Math.max(1,Math.floor(d/5))){run(d,e,1,3,eps,e+4*d,1);if(2*e<5*d)run(d,e,2,5,eps,6*d,2);}
for(let q of [3,5,7,9,11])for(let d=4;d<=42;d++)for(let e=Math.ceil(5*d/2);2*q*e<(5*q+1)*d;e++)for(let eps=1;eps<d;eps+=Math.max(1,Math.floor(d/5))){let h=(5*q+1)/2;if(2*e>5*d)run(d,e,q,h,eps,6*d,3);else run(d,e,q,h,eps,2*e+eps,4);}
for(let d=2;d<=60;d+=2)for(let eps=d/2+1;eps<d;eps++){let e=3*d/2,T=e+2*d,w=1n,u=1n,H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;let X=exact([[eps,0,1n],[d,3,w],[e,5,u]],H,T,3n),scale=3n**BigInt(X.G[T]-10),B=BigInt(H[d/2])-1n;assert(X.A[T]%scale===0n&&mod(X.A[T]/scale-B,3n)===0n,'J2 half-grid prefix digit');j2Half++;}let out={q1,q2,openHalf,halfBoundary,j2Half};if(typeof module!=='undefined')module.exports={controls:out};console.log(JSON.stringify(out));
