'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,m)=>(x%m+m)%m;
function choose(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
function vp(x,p){if(x===0n)return Infinity;let n=0;while(x%p===0n){x/=p;n++;}return n;}
function cap(e,d,h,q,J){let g=q,which=[];for(let k=1;k<=J;k++){let z=k*h-q*Math.floor(k*e/d);assert(z>0,'strict slope');g=Math.min(g,z);which.push(z);}return{g,which};}
function exact(P,H,N,p){let G=[0],A=[1n],powers=[1n];function pow(n){while(powers.length<=n)powers.push(powers.at(-1)*p);return powers[n];}
 for(let t=1;t<=N;t++){let g=0;for(let[a,d,u]of P)if(a<=t)g=Math.max(g,d+G[t-a]);G.push(g);let z=BigInt(H[t])*pow(g);for(let[a,d,u]of P)if(a<=t)z-=BigInt(u)*A[t-a]*pow(g-d-G[t-a]);A.push(z);}
 return{G,A};}
let seed=1942027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let fixtures=0,rows=0,strict=0,forbidden=0,compatible=0,integralMixed=0,pureH=0,jRows=0,corridors=0,terminalRefinements=0,forcedSmall=0;
for(let r=0;r<2400;r++){let p=BigInt([2,3,5,7][rand(4)]),d=2+rand(8),e=d+1+rand(2*d),q=1+rand(9),h=Math.floor(q*e/d)+1+rand(6),J=2+rand(8),L=Math.ceil(e/d)-1,N=J*e+L*d,w=1+rand(Number(p)-1),u=1+rand(Number(p)-1),P=[[d,q,w],[e,h,u]],H=Array.from({length:N+1},()=>r%2?rand(7)-3:0);H[0]=1;if(r%2)integralMixed++;else pureH++;
 for(let i=0;i<3;i++){let a=1+rand(e-1);if(a===d||P.some(x=>x[0]===a))continue;P.push([a,0,rand(7)-3]);}
 let{G,A}=exact(P,H,N,p),{g,which}=cap(e,d,h,q,J),s=vp(BigInt(J+1),p),gamma=Math.min(...which);let V=H.slice(0,d+1).map(BigInt),P0=P.filter(x=>x[1]===0);for(let k=0;k<=J;k++){let U=[];for(let t=0;t<=d;t++){let x=V[t];for(let[a,dd,c]of P0)if(a<=t)x-=BigInt(c)*U[t-a];U.push(x);}V=U;}let lead=BigInt(-u)**BigInt(J)*(p**BigInt(q)*V[d]-BigInt((J+1)*w));assert(mod(A[J*e+d]-lead,p**BigInt(gamma))===0n,'exact terminal generating coefficient congruence');terminalRefinements++;if(gamma>q&&q===s&&mod(A[J*e+d],p**BigInt(gamma))===0n){assert(mod(V[d]-BigInt(J+1)/p**BigInt(q)*BigInt(w),p)===0n,'conditional first digit');forcedSmall++;}for(let j=1;j<=L;j++){let t=J*e+j*d,D=J*h+j*q,B=BigInt((-1)**(J+j))*choose(J+j,j)*BigInt(u)**BigInt(J)*BigInt(w)**BigInt(j);assert(G[t]===D,'top word envelope');assert(mod(A[t]-B,p**BigInt(g))===0n,'terminal congruence');let v=vp(B,p);
 if(v<g){assert(vp(A[t],p)===v&&mod(A[t]/p**BigInt(v)-B/p**BigInt(v),p)===0n,'exact surviving higher digit');strict++;if(D>v)forbidden++;}else compatible++;
 if(L<Number(p**BigInt(s))){assert(v===s-vp(BigInt(j),p),'terminal Lucas valuation');jRows++;}rows++;}
 if(L<Number(p**BigInt(s))){let t=s;while(Number(p**BigInt(t))>L)t--;let c=s-t;if(g<=c&&q>c){assert(which.some((z,k)=>z<=c&&k+1>0),'finite corridor');corridors++;}}
 fixtures++;}
let frobenius=0;for(let p0 of [2,3,5,7])for(let J0 of [p0-1,2*p0-1,p0*p0-1])for(let eps=1;eps<=5;eps++)for(let d0=1;d0<Math.min(50,Number(BigInt(p0)**BigInt(vp(BigInt(J0+1),BigInt(p0))))*eps);d0++){let p=BigInt(p0),H=Array.from({length:d0+1},()=>BigInt(rand(5)-2));H[0]=1n;H[d0]=1n;let V=H;for(let k=0;k<=J0;k++){let U=[];for(let t=0;t<=d0;t++)U.push(V[t]-(t>=eps?U[t-eps]:0n));V=U;}assert(mod(V[d0],p)===1n,'gap Frost');frobenius++;}
let out={fixtures,rows,strict,forbidden,compatible,integralMixed,pureH,jRows,corridors,terminalRefinements,forcedSmall,frobenius};if(typeof module!=='undefined'){module.exports={cap,exact,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
