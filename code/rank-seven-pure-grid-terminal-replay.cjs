'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
function choose(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
function vp(a,p){let v=0;while(a%p===0n){a/=p;v++;}return v;}
function gap(p,e,d,h,q,J){let m=Math.floor(J*e/d)+1,g=q;for(let a=1;a<=J;a++)for(let b=0;b<=m-Math.ceil(a*e/d);b++)g=Math.min(g,q*(m-b)-a*h+vp(choose(a+b,a),p));return{m,g};}
let seed=2052027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},generic=0,forced=0,strictRefinement=0,open=0,boundary=0;
for(let t=0;t<2200;t++){let p=BigInt([2,3,5,7][rand(4)]),d=2+rand(12),e=d+1+rand(3*d),eps=1+rand(d-1),q=1+rand(8),h=Math.floor(q*e/d)+1+rand(4),J=2+rand(7),w=BigInt(1+rand(Number(p)-1)),u=BigInt(1+rand(Number(p)-1)),{m,g}=gap(p,e,d,h,q,J),T=m*d,H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;let X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,p);generic++;if(g>0){let diff=X.G[T]-m*q,scale=p**BigInt(diff);assert(diff>=0&&X.A[T]%scale===0n,'scaled integral');let W=X.A[T]/scale;assert(mod(W-(-w)**BigInt(m),p**BigInt(g))===0n,'pure terminal digit');forced++;if(diff)strictRefinement++;}}
for(let q of [3,5,7,9,11])for(let d=4;d<=48;d++)for(let e=Math.ceil(3*d/2);2*q*e<(3*q+1)*d;e++)for(let eps=1;eps<d;eps+=Math.max(1,Math.floor(d/5))){let h=(3*q+1)/2,w=BigInt(1+rand(2)),u=BigInt(1+rand(2)),T=4*d,H=Array.from({length:T+1},()=>rand(2));H[0]=H[eps]=1;let X=exact([[eps,0,1n],[d,q,w],[e,h,u]],H,T,3n),{m,g}=gap(3n,e,d,h,q,2);assert(m===4,'first grid terminal');if(2*e===3*d){boundary++;continue;}assert(g>0&&X.G[T]===4*q&&mod(X.A[T],3n)===1n,'open half-band impossible');open++;}
let out={generic,forced,strictRefinement,open,boundary};if(typeof module!=='undefined')module.exports={gap,controls:out};console.log(JSON.stringify(out));
