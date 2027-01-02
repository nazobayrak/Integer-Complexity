'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
function inverse(D,E,F,w,u,p){let R=[1n];for(let j=1;j<=F;j++)R.push(mod(-w*(R[j-D]||0n)-u*(R[j-E]||0n),p));return R;}
let seed=2102027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},generic=0,pre=0,terminal=0,nonzero=0,baseRows=0,blockRows=0,canonical=0;
function control(p,D,E,F,g,a,eps,w,u){let R=inverse(D,E,F,w,u,p);if(!R[F])return;let d=eps%g;if(!d)return;let r=Math.floor(eps/g),N=F*g+eps,H=Array.from({length:N+1},()=>rand(2));H[0]=H[eps]=1;
 // All earlier possible highest-grid terms must disappear if each prefix terminal vanishes.
 for(let i=0;i<r;i++){let T=F*g+d+i*g,X=exact([[eps,0,1n],[D*g,a*D,w],[E*g,a*E,u]],H,T,p),scale=p**BigInt(X.G[T]-a*F);assert(X.A[T]%scale===0n&&mod(X.A[T]/scale-R[F]*BigInt(H[d+i*g]),p)===0n,'successive unit-residue terminal');H[d+i*g]=0;pre++;}
 let X=exact([[eps,0,1n],[D*g,a*D,w],[E*g,a*E,u]],H,N,p),scale=p**BigInt(X.G[N]-a*F),sq=R.reduce((s,v,j)=>s+v*R[F-j],0n),v=mod(R[F]-sq,p);assert(X.A[N]%scale===0n&&mod(X.A[N]/scale-v,p)===0n,'unit-shift terminal digit');terminal++;if(v)nonzero++;return v;
}
for(let t=0;t<600;t++){let p=BigInt([3,5,7][rand(3)]),D=2+rand(5),E=D+1+rand(5),F=E+1+rand(14),g=2+rand(7),a=1+rand(7),eps=1+rand(E*g-1),w=BigInt(1+rand(Number(p)-1)),u=BigInt(1+rand(Number(p)-1));control(p,D,E,F,g,a,eps,w,u);generic++;}
for(let w of [1n,2n])for(let u of [1n,2n]){let N=w===1n?8:13,F=N-3,R=inverse(2,3,F,w,u,3n),H=Array(N+1).fill(0n);for(let j=0;j<=F;j++)for(let [d,c]of [[0,1n],[2,w],[3,u]])H[j+d]=mod(H[j+d]+R[j]*c,3n);assert(H[0]===1n&&H[N]&&H.slice(1,N).every(v=>!v),'base return');assert(mod(R.reduce((s,a,j)=>s+a*R[F-j],0n),3n)===0n,'base square coefficient');baseRows++;
 for(let k=1;k<=20;k++){let f=k*N-3,Q=inverse(2,3,f,w,u,3n);assert(mod(Q.reduce((s,a,j)=>s+a*Q[f-j],0n),3n)===0n&&Q[f]!==0n,'all block square digits');blockRows++;}
 for(let k=1;k<=3;k++)for(let g=2;g<=8;g++)for(let eps=1;eps<2*g;eps++)if(eps!==g){let f=k*N-3,a=1+rand(7),W=w+3n*BigInt(rand(5)),U=u+3n*BigInt(rand(5));assert(control(3n,2,3,f,g,a,eps,W,U)!==0n,'canonical nonzero');canonical++;}
}
let out={generic,pre,terminal,nonzero,baseRows,blockRows,canonical};if(typeof module!=='undefined')module.exports={inverse,controls:out};console.log(JSON.stringify(out));
