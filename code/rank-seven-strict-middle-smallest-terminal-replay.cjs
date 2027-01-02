'use strict';
// §219: earliest strict winning-smallest terminal.
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
function choose(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x;}
const pairs=[[0,3],[4,0],[3,1],[1,3],[0,4]];
let seed=2192027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,early=0,pure=0,ties=0,boundary=0,boundaryTie=0,compatible=0,types={},interiorStripe=0,halfStripe=0;
function check(d,z,e,q,l,h,w,v,u){let N=2*e+d,T=N,D=2*h+q-1,H=Array.from({length:N+1},()=>rand(7)-3);H[0]=1;let X=exact([[d,q,w],[z,l,v],[e,h,u]],H,N,3n),expected=-u*u*w,candidates=[];
 if(e<2*d){for(let [b,c]of pairs)if(b*q+c*l===D&&b*d+c*z<=N)candidates.push({b,c,t:b*d+c*z});candidates.sort((a,b)=>a.t-b.t);if(candidates.length){let a=candidates[0],B=BigInt((-1)**(a.b+a.c))*choose(a.b+a.c,a.c)*w**BigInt(a.b)*v**BigInt(a.c);assert(a.t>2*e,'earliest terminal beyond cap');assert(candidates.length===1||candidates[1].t>a.t,'unique earliest');types[[a.b,a.c].join(',')]=(types[[a.b,a.c].join(',')]??0)+1;if(a.t<N){T=a.t;expected=B;early++;}else{expected+=B;ties++;if(!mod(expected,3n))compatible++;}}else pure++;}
 else{boundary++;if(h===2*q+1){expected+=4n*u*w**3n;boundaryTie++;if(!mod(expected,3n))compatible++;}}
 function digitAt(t,depth,digit){let gap=X.G[t]-depth;assert(gap<=0||X.A[t]%3n**BigInt(gap)===0n,'stripe depth');let scaled=gap>0?X.A[t]/3n**BigInt(gap):X.A[t]*3n**BigInt(-gap);assert(mod(scaled-digit,3n)===0n&&mod(digit,3n)!==0n,'strict middle interior stripe');}
 if(e<2*d&&candidates[0]?.t===N){assert(h<=2*q,'interior depth');digitAt(d+z,q+l,2n*w*v);interiorStripe++;if(candidates[0].c===0){assert(h<2*q,'half strict depth');digitAt(2*d,2*q,w*w);halfStripe++;}}
 let gap=X.G[T]-D;assert(gap<=0||X.A[T]%3n**BigInt(gap)===0n,'depth cap');let scaled=gap>0?X.A[T]/3n**BigInt(gap):X.A[T]*3n**BigInt(-gap);assert(mod(scaled-expected,3n)===0n,'earliest terminal digit');fixtures++;
}
for(let t=0;t<18000;t++){let d=2+rand(19),e=d+2+rand(d-1),z=d+1+rand(e-d-1),q=2+rand(24),lo=q+1,hi=Math.ceil(q*z/d)-1;if(lo>hi)continue;let l=lo+rand(hi-lo+1),h=Math.floor(q*e/d)+1+(t%4===0?rand(6):0),w=BigInt(1+rand(2)),v=BigInt(1+rand(2)),u=BigInt(1+rand(2));check(d,z,e,q,l,h,w,v,u);}
let out={fixtures,early,pure,ties,boundary,boundaryTie,compatible,types,interiorStripe,halfStripe};if(typeof module!=='undefined')module.exports={pairs,controls:out};console.log(JSON.stringify(out));