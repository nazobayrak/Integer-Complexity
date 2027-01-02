'use strict';
// §225: pure-fifteen terminal and the competing short prefixes.
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=x=>(x%3n+3n)%3n;
let seed=2252027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,unique=0,early=0,prefix=0,exceptionEarlier=0,exceptionLater=0,wall=0,compatible=0,forced=0,supportDigits=0,targeted=0;
function check(d,z,q,l,h,w,v,u,target=false){let e=(15*d-z)/2;if(!Number.isInteger(e)||!(3*d<z&&z<=4*d&&e>z+d&&e<=2*z&&l*d>q*z&&h*z>l*e&&2*h+l===15*q+1))return;
 let N=12*d,H=Array.from({length:N+1},()=>rand(2));H[0]=1;let X=exact([[d,q,w],[z,l,v],[e,h,u]],H,N,3n),D=12*q,t=N,expected=w**12n,s=z-3*d,f=2*e,diff=l-3*q;
 function digitAt(T,depth,digit){let gap=X.G[T]-depth;assert(gap<=0||X.A[T]%3n**BigInt(gap)===0n,'depth cap');let scaled=gap>0?X.A[T]/3n**BigInt(gap):X.A[T]*3n**BigInt(-gap);assert(mod(scaled-digit)===0n,'pure fifteen digit');}
 if(diff!==1){if(3*l===10*q){t=3*z+2*d;expected=-10n*v**3n*w*w;early++;}else if(l===4*q){t=3*z;expected=-(v**3n);early++;}else unique++;assert(t>f,'absent terminal');}
 else{assert(h===6*q&&s*q<d,'short interval');let t0=e+6*d,t1=q===1?3*z:q===3?3*z+2*d:Infinity;t=Math.min(t0,t1);let p=t-f;assert(0<p&&p<s&&t<N,'short prefix');expected=u*u*BigInt(H[p]);if(t===t0)expected-=7n*u*w**6n;if(t===t1)expected-=q===3?10n*v**3n*w*w:v**3n;prefix++;if(t1<t0)exceptionEarlier++;else if(t1===t0)wall++;else if(t1<Infinity)exceptionLater++;if(!mod(expected)){compatible++;if(t0!==t1){assert(H[p]===1&&(t0<t1?u===1n:v===1n),'forced unit');forced++;}}if(H[p])for(let j=1;j<=3;j++){digitAt(j*d+p,j*q,(-w)**BigInt(j));supportDigits++;}}
 digitAt(t,D,expected);fixtures++;if(target)targeted++;}
for(let t=0;t<12000;t++){let d=4+rand(55),z=3*d+1+rand(d),q=1+rand(35),l=Math.floor(q*z/d)+1,h=(15*q+1-l)/2;if(!Number.isInteger(h))continue;check(d,z,q,l,h,BigInt(1+rand(2)),BigInt(1+rand(2)),BigInt(1+rand(2)));}
for(let q=1;q<=14;q++)for(let k of [7,9,11]){let d=q*k*2,z=3*d+2*k-2;check(d,z,q,3*q+1,6*q,1n,1n,1n,true);}
for(let q of [1,3])for(let d=14;d<=112;d+=14)for(let z=3*d+2;z<4*d;z+=2)for(let u of [1n,2n])for(let v of [1n,2n])check(d,z,q,3*q+1,6*q,1n,v,u,true);
let out={fixtures,unique,early,prefix,exceptionEarlier,exceptionLater,wall,compatible,forced,supportDigits,targeted};if(typeof module!=='undefined')module.exports=out;console.log(JSON.stringify(out));