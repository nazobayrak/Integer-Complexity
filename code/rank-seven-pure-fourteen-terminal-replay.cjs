'use strict';
// §223: the pure-fourteen larger-winner line at strict depths.
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=x=>(x%3n+3n)%3n;
let seed=2232027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,early=0,unique=0,prefixTie=0,compatible=0,prefixDigits=0,targeted=0;
function check(d,z,q,l,h,w,v,u,target=false){let e=(14*d-z)/2;if(!Number.isInteger(e)||!(3*d<z&&z<4*d&&e>z+d&&e<=2*z&&l*d>q*z&&h*z>l*e&&2*h+l===14*q+1))return;let N=11*d,H=Array.from({length:N+1},()=>rand(2));H[0]=1;let X=exact([[d,q,w],[z,l,v],[e,h,u]],H,N,3n),t=N,D=11*q,expected=-w;
 function digitAt(T,depth,digit){let gap=X.G[T]-depth;assert(gap<=0||X.A[T]%3n**BigInt(gap)===0n,'depth cap');let scaled=gap>0?X.A[T]/3n**BigInt(gap):X.A[T]*3n**BigInt(-gap);assert(mod(scaled-digit)===0n,'pure fourteen terminal digit');}
 if(3*l===11*q){t=3*z;assert(2*e<t&&t<N,'early terminal');expected=-(v**3n);early++;}
 else if(l===3*q+1){let s=z-3*d;assert(q%2===0&&h===11*q/2&&s*q<d,'prefix corridor');expected+=u*u*BigInt(H[s]);prefixTie++;if(!mod(expected)){assert(w===1n&&H[s]===1,'forced unit');compatible++;}if(H[s])for(let j=1;j<=2;j++){digitAt(j*d+s,j*q,(-w)**BigInt(j));prefixDigits++;}}
 else unique++;digitAt(t,D,expected);fixtures++;if(target)targeted++;}
for(let t=0;t<9000;t++){let d=4+rand(45),z=3*d+1+rand(d-1),q=2+rand(35),l=Math.floor(q*z/d)+1,h=(14*q+1-l)/2;if(!Number.isInteger(h))continue;check(d,z,q,l,h,BigInt(1+rand(2)),BigInt(1+rand(2)),BigInt(1+rand(2)));}
for(let q=2;q<=18;q+=2)for(let k of [7,9,11])for(let w of [1n,2n]){let d=q*k,z=3*d+k-1;check(d,z,q,3*q+1,11*q/2,w,1n,1n,true);}
for(let q=3;q<=15;q+=6)for(let k of [4,6,8]){let d=3*q*k,z=11*d/3-2,l=11*q/3,h=(14*q+1-l)/2;check(d,z,q,l,h,1n,2n,1n,true);}
let out={fixtures,early,unique,prefixTie,compatible,prefixDigits,targeted};if(typeof module!=='undefined')module.exports=out;console.log(JSON.stringify(out));