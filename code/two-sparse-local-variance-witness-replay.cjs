'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,q)=>(x%q+q)%q,gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),sum=x=>x.reduce((a,b)=>a+b,0n);
function model(q,c,I,terms,target){return{q,c,I,terms,target};}
let localQueries=0,uniformChecks=0,matched=0,bisections=0;
function marginal(M,prefix,clip,ids,fun){
 const{q,c,I,target}=M,j=prefix.length,shift=mod(target-prefix.reduce((s,x,i)=>s+c[i]*x,0),q),S=[...new Set([...ids.filter(i=>i>=j),...(j<c.length?[j]:[])])].sort((a,b)=>a-b),C=c.map((_,i)=>i).filter(i=>i>=j&&!S.includes(i));let D=Array(q).fill(0n);D[0]=1n;
 for(let i of C){let E=Array(q).fill(0n);for(let v=I[i][0];v<=I[i][1];v++)for(let r=0;r<q;r++)E[mod(r+c[i]*v,q)]+=D[r];D=E;}
 let nonzero=D.filter(x=>x>0n);assert(nonzero.every(x=>x===nonzero[0]),'uniform omitted full-cycle fiber');uniformChecks+=nonzero.length;
 let X=prefix.slice(),N=0n,W=0n;function go(k,t){if(k===S.length){let n=D[mod(shift-t,q)];N+=n;if(n)W+=n*fun(X);return;}let i=S[k],[a,b]=i===j?clip:I[i];for(let v=a;v<=b;v++){X[i]=v;go(k+1,mod(t+c[i]*v,q));}}go(0,0);localQueries++;return[N,W];
}
function stats(M,prefix,clip){let [N]=marginal(M,prefix,clip,[],()=>0n),S1=0n,S2=0n;for(let a of M.terms){let[n,v]=marginal(M,prefix,clip,a.ids,a.f);assert(n===N,'projection mass');S1+=v;}for(let a of M.terms)for(let b of M.terms){let[n,v]=marginal(M,prefix,clip,[...a.ids,...b.ids],x=>a.f(x)*b.f(x));assert(n===N,'pair projection mass');S2+=v;}return[N,S1,S2];}
function brute(M,prefix,clip){let X=prefix.slice(),j=prefix.length,N=0n,S1=0n,S2=0n;function go(i){if(i===M.c.length){if(mod(X.reduce((s,x,k)=>s+x*M.c[k],0),M.q)!==M.target)return;let v=sum(M.terms.map(t=>t.f(X)));N++;S1+=v;S2+=v*v;return;}let[a,b]=i===j?clip:M.I[i];for(let x=a;x<=b;x++){X.push(x);go(i+1);X.pop();}}go(j);return[N,S1,S2];}
function checked(M,prefix,clip){let S=stats(M,prefix,clip);assert(S.join(',')===brute(M,prefix,clip).join(','),'conditional moments');matched++;return S;}
function witness(M){let root=checked(M,[],M.I[0]),[N0,S0,T0]=root;if(!N0)return null;let P=[],variance=N0*T0-S0*S0;function merit([N,S,T]){return N0*N0*T-2n*N0*S0*S+S0*S0*N;}
 for(let i=0;i<M.c.length;i++){let [a,b]=M.I[i];while(a<b){let k=Math.floor((a+b)/2),L=checked(M,P,[a,k]),R=checked(M,P,[k+1,b]);if(!R[0]||L[0]&&merit(L)*R[0]<=merit(R)*L[0])b=k;else a=k+1;bisections++;}P.push(a);}
 assert(mod(P.reduce((s,x,i)=>s+M.c[i]*x,0),M.q)===M.target,'physical feasible witness');let cost=sum(M.terms.map(t=>t.f(P)));assert((N0*cost-S0)**2n<=variance,'variance bound');return P;}
let seed=1252027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,witnesses=0,nonseparable=0;
for(let z=0;z<130;z++){let q=2+rand(4),m=3+rand(3),c=Array.from({length:m},()=>rand(q)),I=c.map(x=>{let a=rand(5)-2;return[a,a+q/gcd(x,q)-1];}),terms=[];for(let t=0;t<4;t++){let i=rand(m),j=(i+1+rand(m-1))%m,a=BigInt(rand(7)-3),b=BigInt(rand(7)-3),cut=rand(5)-2;terms.push({ids:[i,j],f:X=>X[i]+X[j]<=cut?a*BigInt(X[i]*X[j])+b*BigInt(X[i]):b*BigInt(X[j]**2)+a});}let target=rand(q),M=model(q,c,I,terms,target),X=witness(M);if(X)witnesses++;fixtures++;nonseparable+=terms.length;}
let out={fixtures,witnesses,nonseparable,localQueries,uniformChecks,matched,bisections};if(typeof module!=='undefined')module.exports={marginal,stats,witness,controls:out};console.log(JSON.stringify(out));
