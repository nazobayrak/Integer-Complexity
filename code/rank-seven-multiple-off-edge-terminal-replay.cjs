'use strict';
// §217: several strictly off-edge letters in the inverse terminal.
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
function inv(D,E,n,w,u,p){let R=[1n];for(let j=1;j<=n;j++)R.push(mod(-w*(R[j-D]||0n)-u*(R[j-E]||0n),p));return R;}
function powerAt(R,l,j,p){let v=Array(j+1).fill(0n);v[0]=1n;for(let k=0;k<l;k++)v=v.map((_,i)=>mod(v.slice(0,i+1).reduce((s,x,a)=>s+x*R[i-a],0n),p));return v[j];}
let seed=2172027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},profiles=0,checks=0,nonzero=0,canonical=0,canonicalProfiles=0;
function qualifies(g,a,e,b,l){for(let h=1;h<=l;h++)if(h*b<=a*Math.floor(h*e/g))return false;return b*g<a*e;}
function control(p,D,E,F,g,a,e,b,w,u,v,L,canon){let N=(F+E)*g-1,H=Array.from({length:N+1},()=>rand(7)-3);H[0]=1;let X=exact([[D*g,D*a,w],[E*g,E*a,u],[e,b,v]],H,N,p),R=inv(D,E,F+E,w,u,p);
 for(let l=1;l<=L;l++)if(qualifies(g,a,e,b,l))for(let j=0;j<=F+E;j++){let T=j*g+l*e;if(T<=F*g||T>N)continue;let depth=j*a+l*b,loss=X.G[T]-depth,digit=mod((-v)**BigInt(l)*powerAt(R,l+1,j,p),p);assert(loss<=0||X.A[T]%p**BigInt(loss)===0n,'depth bound');let scaled=loss>0?X.A[T]/p**BigInt(loss):X.A[T]*p**BigInt(-loss);assert(mod(scaled-digit,p)===0n,'multiplicity digit');checks++;if(digit)nonzero++;if(canon&&l===4){assert(digit!==0n,'canonical fourth word');canonical++;}}
 profiles++;
}
for(let t=0;t<700;t++){let p=BigInt([2,3,5,7][rand(4)]),D=1+rand(3),E=D+1+rand(3),F=E+1+rand(8),g=2+rand(8),a=g+1+rand(4),e=1+rand(E*g-1),lo=a*Math.floor(e/g)+1,hi=Math.ceil(a*e/g)-1;if(lo>hi)continue;let b=lo+rand(hi-lo+1),w=BigInt(1+rand(Number(p)-1)),u=BigInt(1+rand(Number(p)-1)),v=BigInt(1+rand(Number(p)-1));control(p,D,E,F,g,a,e,b,w,u,v,5,false);}
for(let g=2;g<=20;g++)for(let e=g+1;e<2*g;e++){let a=g+1,b=Math.floor(a*e/g);if(b*g===a*e)b--;if(b<=a||!qualifies(g,a,e,b,4))continue;let j=Math.max(0,Math.floor((7*g-4*e)/g)+1);assert(7*g<j*g+4*e&&j*g+4*e<9*g&&j<=3,'terminal exists');for(let w of [1n,2n]){control(3n,1,2,7,g,a,e,b,w,1n,1n,4,true);canonicalProfiles++;}}
let mandatoryStripe=0;for(let w of [1n,2n]){let R=inv(1,2,7,w,1n,3n);for(let j=0;j<=5;j++){assert(powerAt(R,2,j,3n)!==0n,'mandatory single-copy interior stripe');mandatoryStripe++;}for(let j=6;j<=7;j++)assert(powerAt(R,2,j,3n)===0n,'terminal zero retained');}let out={profiles,checks,nonzero,canonical,canonicalProfiles,mandatoryStripe};if(typeof module!=='undefined')module.exports={qualifies,powerAt,controls:out};console.log(JSON.stringify(out));