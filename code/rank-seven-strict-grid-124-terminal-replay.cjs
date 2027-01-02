'use strict';
// §227: strict 1,2,4 grid with capped degree 8.
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=x=>(x%3n+3n)%3n;
let seed=2272027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,rows9=0,rows10=0,rows11=0,matched=0;
function test(q,l,h,w,v,u){let H=Array.from({length:12},()=>rand(2));H[0]=1;let X=exact([[1,q,w],[2,l,v],[4,h,u]],H,11,3n);
 function digit(t,d,v){let gap=X.G[t]-d;assert(gap<=0||X.A[t]%3n**BigInt(gap)===0n,'depth cap');let z=gap>0?X.A[t]/3n**BigInt(gap):X.A[t]*3n**BigInt(-gap);assert(mod(z-v)===0n,'grid digit');}
 digit(9,2*h+q-1,-u*u*w+(q===1?u*u*BigInt(H[1]):0n));rows9++;
 digit(10,2*h+l-1,-u*u*v+(h===2*l+1?4n*u*v**3n:0n));rows10++;
 if(q===1&&h===2*l+1){digit(11,2*h+l,4n*u*u*v*w-20n*u*v**3n*w+(l===3?-10n*u*u*w**3n:0n));rows11++;if(w===1n&&u===1n&&H[1]===1&&l===3&&v===2n)matched++;}
 fixtures++;}
for(let t=0;t<5000;t++){let q=1+rand(10),l=2*q+1+rand(8),h=2*l+1+rand(6);test(q,l,h,BigInt(1+rand(2)),BigInt(1+rand(2)),BigInt(1+rand(2)));}
for(let l=3;l<=20;l++)for(let w of [1n,2n])for(let v of [1n,2n])for(let u of [1n,2n])test(1,l,2*l+1,w,v,u);
let numerators=0,positive=0,zero9=0,zeroBoth=0,firstNonzero=0;
for(let v=2n;v<27n;v+=3n)for(let u=1n;u<2187n;u+=3n){let X=exact([[1,1,1n],[2,3,v],[4,7,u]],Array(11).fill(1),10,3n);numerators++;let good=X.A.slice(1,9).every((a,j)=>a>=0n&&a<=3n**BigInt(X.G[j+1]));if(good)positive++;if(X.A[9]===0n){zero9++;if(X.A[10]===0n)zeroBoth++;}else firstNonzero++;}
let affine=[];for(let v=2n;v<27n;v+=3n){let f=u=>{let X=exact([[1,1,1n],[2,3,v],[4,7,u]],Array(10).fill(1),9,3n);return X.A[9]*3n**BigInt(15-X.G[9]);},a=f(0n),b=f(1n)-a;assert(f(2n)===a+2n*b&&b!==0n&&a%b!==0n,'affine numerator exclusion');affine.push([String(v),String(a),String(b)]);}
assert(zeroBoth===0,'canonical all-one grid exclusion');let out={fixtures,rows9,rows10,rows11,matched,numerators,positive,zero9,zeroBoth,firstNonzero,affine};if(typeof module!=='undefined')module.exports=out;console.log(JSON.stringify(out));