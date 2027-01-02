'use strict';
const C=typeof require==='function'?require('./two-sparse-composite-contraction-replay.cjs'):compositeInput;
const O=typeof require==='function'?require('./two-sparse-ordered-joint-observation-replay.cjs'):observationInput;
const T=typeof require==='function'?require('./two-sparse-two-clipped-quotient-count-replay.cjs'):twoInput;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,Q)=>(a%Q+Q)%Q,floor=(a,b)=>(a-mod(a,b))/b,ceil=(a,b)=>-floor(-a,b),gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a,prod=x=>x.reduce((a,b)=>a*b,1n),I1=n=>n*(n-1n)/2n,I2=n=>n*(n-1n)*(2n*n-1n)/6n;
function div(a,b){assert(b>0n&&a%b===0n,'exact moment division');return a/b;}
// (sum f_i, sum i f_i, sum f_i^2), f_i=floor((a i+b)/m).
function floors(n,m,a,b){if(n<=0n)return[0n,0n,0n];let A=floor(a,m),B=floor(b,m),r=mod(a,m),s=mod(b,m),G0=0n,G1=0n,G2=0n;if(r){let Y=(r*(n-1n)+s)/m;if(Y){let[F0,F1,F2]=floors(Y,r,m,m-s+r-1n);G0=n*Y-F0;G1=Y*I1(n)-(F2-F0)/2n;G2=n*Y*Y-2n*F1-F0;}}
 return[G0+A*I1(n)+B*n,G1+A*I2(n)+B*I1(n),G2+A*A*I2(n)+2n*A*B*I1(n)+B*B*n+2n*A*G1+2n*B*G0];}
function plan(n,M,L,Q){let ix=M.map((_,j)=>j),prep=ix=>O.prepare(C.plan(n,ix.map(j=>M[j]),Q),L.map(row=>ix.map(j=>row[j]))),A=prep(ix),P=M.map((c,i)=>Q/[...c.map(x=>x[1]),...L.map(r=>r[i])].reduce(gcd,Q)),g=ix.map(j=>A.joint/prep(ix.filter(i=>i!==j)).joint),pairs=[];for(let j=0;j<ix.length;j++)for(let k=j+1;k<ix.length;k++)pairs.push(T.plan(n,M,L,Q,j,k));return{n,M,L,Q,A,P,g,pairs};}
function moments(H,I,h,t,c,c0=0n){let{x}= {x:O.solve(H.A,h,t)},m=H.M.length,W=I.map(([a,b])=>b-a+1n);if(!x||W.some(x=>x<=0n))return{count:0n,sum:0n,sq:0n};assert(W.every((w,j)=>w%H.P[j]===0n),'full combined cycles');let count=div(prod(W),H.A.joint),first=[],second=[],cross=[];for(let j=0;j<m;j++){let g=H.g[j],a=I[j][0]+mod(x[j]-I[j][0],g),n=div(W[j],g);first[j]=div(count*(2n*a+g*(n-1n)),2n);second[j]=div(count*(6n*a*a+6n*a*g*(n-1n)+g*g*(n-1n)*(2n*n-1n)),6n);}
 let sum=c0*count,sq=c0*c0*count;for(let j=0;j<m;j++){sum+=c[j]*first[j];sq+=2n*c0*c[j]*first[j]+c[j]*c[j]*second[j];}
 for(let S of H.pairs){let{j,k,g1,g2,r}=S,lo=I[j][0],lo2=I[k][0],n1=div(W[j],g1),n2=div(W[k],g2),t0=ceil(lo2-x[k],g2),y=x[k]+g2*t0,A=-r,B=x[j]-r*t0-lo,[F0,F1]=floors(n2,g1,A,B),R0=A*I1(n2)+B*n2-g1*F0,R1=A*I2(n2)+B*I1(n2)-g1*F1,Y0=n2*y+g2*I1(n2),RY=y*R0+g2*R1;
  let v=div(count*((2n*lo+g1*(n1-1n))*Y0+2n*RY),2n*n2);cross.push({j,k,v});sq+=2n*c[j]*c[k]*v;}
 return{count,sum,sq,first,second,cross};}
function direct(n,M,L,Q,I,c,c0){let q=Number(Q),R=new Map,X=[];function go(i){if(i===M.length){let H=[...C.apply(n,M,X,Q),...L.map(r=>mod(r.reduce((s,a,j)=>s+a*X[j],0n),Q))],key=H.reduceRight((a,x)=>a*q+Number(x),0),w=c0+c.reduce((s,a,j)=>s+a*X[j],0n),r=R.get(key)??{count:0n,sum:0n,sq:0n};r.count++;r.sum+=w;r.sq+=w*w;R.set(key,r);return;}for(let x=I[i][0];x<=I[i][1];x++){X.push(x);go(i+1);X.pop();}}go(0);return R;}
let seed=1182027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let floorChecks=0,fixtures=0,queries=0,admitted=0,correlated=0,large=0;
for(let z=0;z<6000;z++){let n=BigInt(rand(50)),m=BigInt(1+rand(90)),a=BigInt(rand(300)-150),b=BigInt(rand(400)-200),F=[0n,0n,0n];for(let i=0n;i<n;i++){let x=floor(a*i+b,m);F[0]+=x;F[1]+=i*x;F[2]+=x*x;}assert(floors(n,m,a,b).join(',')===F.join(','),'weighted floor moments');floorChecks++;}
for(let z=0;z<240;z++){let q=[3,4,6,8,9][rand(5)],Q=BigInt(q),n=1+rand(2),d=1+rand(2),m=1+rand(4),M=[],L=Array.from({length:d},()=>[]);for(let j=0;j<m;j++){let u=rand(n),v=n===1?u:(u+1+rand(n-1))%n;M.push([[u,BigInt(rand(q))],...(n>1&&rand(2)?[[v,BigInt(rand(q))]]:[])]);for(let a of L)a.push(BigInt(rand(q)));}let S=plan(n,M,L,Q),I=S.P.map(p=>{let lo=BigInt(rand(2*q)-q),w=p*BigInt(1+rand(2));return[lo,lo+w-1n];}),cost=M.map(()=>BigInt(rand(11)-5)),c0=BigInt(rand(15)-7),R=direct(n,M,L,Q,I,cost,c0);
 for(let t=0;t<q**(n+d);t++){let v=t,H=[],Y=[];for(let a=0;a<n+d;a++){(a<n?H:Y).push(BigInt(v%q));v=Math.floor(v/q);}let a=moments(S,I,H,Y,cost,c0),b=R.get(t)??{count:0n,sum:0n,sq:0n};assert(a.count===b.count&&a.sum===b.sum&&a.sq===b.sq,'exact fiber moments');if(a.count){assert(a.count*a.sq>=a.sum*a.sum,'variance nonnegative');admitted++;if(a.cross.some(({j,k,v})=>v*a.count!==a.first[j]*a.first[k]))correlated++;}queries++;}fixtures++;}
for(let z=0;z<100;z++){let Q=2n**BigInt(40+rand(80))*3n**BigInt(25+rand(40)),M=[[[0,1n]],[[0,1n]]],L=[],S=plan(1,M,L,Q),W=Q*10n**25n,N=W/Q,I=[[0n,W-1n],[0n,W-1n]],c=[1n,-1n];for(let j=0;j<10;j++){let b=BigInt(rand(100)),a=moments(S,I,[b],[],c);let n=Q*N*N; // residues x1=r, x2=(b-r mod Q), independent cycle indices.
 let sx=Q*I1(Q)/Q,square=Q*I2(Q)/Q; // sum residue squares
 // Sum r*(b-r) when r<=b and r*(b-r+Q) for r>b.
 let cross=b*I1(Q)-I2(Q)+Q*(I1(Q)-I1(b+1n));
 let residueSq=2n*(I2(Q)-cross),cycleSq=2n*Q*Q*(N*I2(N)-I1(N)**2n);
 let want= N*N*residueSq+Q*cycleSq;assert(a.count===n&&a.sum===0n&&a.sq===want,'huge coupled-difference moment oracle');large++;}}
let out={floorChecks,fixtures,queries,admitted,correlated,large};if(typeof module!=='undefined'){module.exports={floors,plan,moments,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
