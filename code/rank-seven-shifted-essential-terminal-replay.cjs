'use strict';
// §213: primitive-grid essential off-edge terminal window.
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
function inv(D,E,F,w,u,p){let R=[1n];for(let j=1;j<=F;j++)R.push(mod(-w*(R[j-D]||0n)-u*(R[j-E]||0n),p));return R;}
function digits(D,E,F,w,u,p){let R=inv(D,E,F,w,u,p);return R.map((_,j)=>mod(R.slice(0,j+1).reduce((s,v,i)=>s+v*R[j-i],0n),p));}
let seed=2132027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let profiles=0,checks=0,early=0,nonzero=0,canonical=0;
function control(p,D,E,F,g,a,eta,b,w,u,v){let N=F*g+eta,H=Array.from({length:N+1},()=>rand(7)-3);H[0]=1;let X=exact([[D*g,D*a,w],[E*g,E*a,u],[eta,b,v]],H,N,p),sq=digits(D,E,F,w,u,p);
 for(let j=F-Math.floor(eta/g);j<=F;j++){let t=j*g+eta,depth=j*a+b,loss=X.G[t]-depth,digit=mod(-v*sq[j],p);assert(t>F*g&&t<(E+F)*g,'window');assert(loss<=0||X.A[t]%p**BigInt(loss)===0n,'depth bound');let scaled=loss>0?X.A[t]/p**BigInt(loss):X.A[t]*p**BigInt(-loss);assert(mod(scaled-digit,p)===0n,'shifted terminal digit');checks++;if(j<F)early++;if(digit)nonzero++;}
 profiles++;
}
for(let t=0;t<1100;t++){let p=BigInt([2,3,5,7][rand(4)]),D=1+rand(4),E=D+1+rand(4),F=E+1+rand(12),g=2+rand(8),a=g+1+rand(4),eta=1+rand(E*g-1);if(eta%g===0)continue;let lo=a*Math.floor(eta/g)+1,hi=Math.ceil(a*eta/g)-1;if(lo>hi)continue;let b=lo+rand(hi-lo+1),w=BigInt(1+rand(Number(p)-1)),u=BigInt(1+rand(Number(p)-1)),v=BigInt(1+rand(Number(p)-1));control(p,D,E,F,g,a,eta,b,w,u,v);}
for(let w of [1n,2n])for(let u of [1n,2n]){let s=digits(2,3,5,w,u,3n);assert(s[3]!==0n&&s[4]===0n&&s[5]===0n,'primitive early digit');for(let g=2;g<=8;g++)for(let eta=2*g+1;eta<3*g;eta++){let a=g+2,b=2*a+1;control(3n,2,3,5,g,a,eta,b,w,u,1n);canonical++;}}
for(let w of [1n,2n]){let s=digits(1,2,7,w,1n,3n);assert(s[6]===0n&&s[7]===0n,'preserved m2n7 obstruction not established');}
let out={profiles,checks,early,nonzero,canonical};if(typeof module!=='undefined')module.exports={digits,controls:out};console.log(JSON.stringify(out));