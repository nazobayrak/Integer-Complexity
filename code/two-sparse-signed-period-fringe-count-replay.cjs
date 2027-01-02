'use strict';
const C=typeof require==='function'?require('./two-sparse-composite-contraction-replay.cjs'):compositeInput;
const O=typeof require==='function'?require('./two-sparse-ordered-joint-observation-replay.cjs'):observationInput;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,Q)=>(a%Q+Q)%Q,gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a,prod=x=>x.reduce((a,b)=>a*b,1n);
function plan(n,M,L,Q,I){let m=M.length,d=L.length,P=M.map((c,j)=>Q/[...c.map(x=>x[1]),...L.map(r=>r[j])].reduce(gcd,Q)),B=I.map(([lo,hi],j)=>{let w=hi-lo+1n;if(w<=0n)return{q:0n,s:0n,start:0n,sign:1n};let p=P[j],a=w/p,r=w%p;if(2n*r<=p)return{q:a,s:r,start:mod(lo,p),sign:1n};return{q:a+1n,s:p-r,start:mod(lo+r,p),sign:-1n};});
 let groups=[],signedTerms=0n,plans=0,negative=0,shift=Array(n+d).fill(0n);
 function rec(j,free,fixed,coeff){if(!coeff)return;if(j===m){let F=C.plan(n,free.map(k=>M[k]),Q),T=O.prepare(F,L.map(r=>free.map(k=>r[k]))),fiber=prod(free.map(k=>P[k]))/T.joint,weight=coeff*fiber;assert(weight!==0n,'nonzero plan weight');let terms=prod(fixed.map(k=>B[k].s));signedTerms+=terms;if(weight<0n)negative++;groups.push({free,fixed,T,weight,terms});plans++;return;}
  let b=B[j];if(b.q)rec(j+1,[...free,j],fixed,coeff*b.q);if(b.s)rec(j+1,free,[...fixed,j],coeff*b.sign);}
 rec(0,[],[],1n);let F=C.plan(n,M,Q),T=O.prepare(F,L),fiber=prod(P)/T.joint,low=prod(I.map(([a,b],j)=>b<a?0n:(b-a+1n)/P[j]))*fiber,high=prod(I.map(([a,b],j)=>b<a?0n:(b-a+P[j])/P[j]))*fiber;
 return{n,d,M,L,Q,I,P,B,groups,signedTerms,plans,negative,full:T,low,high};}
function count(H,h,t){let{n,d,M,L,Q,B,groups}=H,target=[...h,...t].map(x=>mod(x,Q));if(!O.solve(H.full,h,t))return 0n;let total=0n;
 for(let G of groups){function rec(i,R){if(i===G.fixed.length){if(O.solve(G.T,R.slice(0,n),R.slice(n)))total+=G.weight;return;}
   let j=G.fixed[i],b=B[j];for(let z=0n;z<b.s;z++){let x=b.start+z,S=R.slice();for(let[v,a]of M[j])S[v]=mod(S[v]-a*x,Q);for(let k=0;k<d;k++)S[n+k]=mod(S[n+k]-L[k][j]*x,Q);rec(i+1,S);}}
  rec(0,target);}
 assert(total>=H.low&&total<=H.high,'full period sandwich');return total;}
function oneFringe(n,M,L,Q,I,j,h,t){let all=M.map((_,k)=>k),free=all.filter(k=>k!==j),F=C.plan(n,M,Q),A=O.prepare(F,L),x=O.solve(A,h,t);if(!x)return 0n;
 let G=C.plan(n,free.map(k=>M[k]),Q),B=O.prepare(G,L.map(r=>free.map(k=>r[k]))),P=M.map((c,k)=>Q/[...c.map(x=>x[1]),...L.map(r=>r[k])].reduce(gcd,Q)),g=A.joint/B.joint;
 assert(P[j]%g===0n,'cyclic quotient order');let [lo,hi]=I[j],first=lo+mod(x[j]-lo,g),cnt=first>hi?0n:(hi-first)/g+1n;
 return cnt*prod(free.map(k=>{let w=I[k][1]-I[k][0]+1n;assert(w>=0n&&w%P[k]===0n,'complete free periods');return w/P[k];}))*prod(free.map(k=>P[k]))/B.joint;
}
function direct(n,M,L,Q,I){let q=Number(Q),R=new Map([[0,1n]]),d=n+L.length;for(let j=0;j<M.length;j++){let S=new Map;for(let[key,w]of R){let y=key,h=[];for(let k=0;k<d;k++){h.push(y%q);y=Math.floor(y/q);}for(let a=I[j][0];a<=I[j][1];a++){let H=h.slice();for(let[v,b]of [...M[j],...L.map((r,i)=>[n+i,r[j]])])H[v]=Number(mod(BigInt(H[v])+a*b,Q));let k=H.reduceRight((x,v)=>x*q+v,0);S.set(k,(S.get(k)??0n)+w);}}R=S;}return R;}
let seed=1152027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let fixtures=0,queries=0,negativePlans=0,termCount=0n,plans=0,nontrivial=0,huge=0;
for(let r=0;r<320;r++){let q=[3,4,6,8,9,10][rand(6)],Q=BigInt(q),n=1+rand(2),m=1+rand(4),d=1+rand(2),M=[],L=Array.from({length:d},()=>[]),I=[];for(let j=0;j<m;j++){let u=rand(n),v=n===1?u:(u+1+rand(n-1))%n;M.push([[u,BigInt(rand(q))],...(n>1&&rand(2)?[[v,BigInt(rand(q))]]:[])]);for(let a of L)a.push(BigInt(rand(q)));let lo=BigInt(rand(2*q)-q),w=BigInt(rand(2*q+1));I.push([lo,lo+w-1n]);}
 let H=plan(n,M,L,Q,I),R=direct(n,M,L,Q,I);let total=0n;for(let k=0;k<q**(n+d);k++){let v=k,h=[],t=[];for(let i=0;i<n+d;i++){(i<n?h:t).push(BigInt(v%q));v=Math.floor(v/q);}let a=count(H,h,t);assert(a===(R.get(k)??0n),'signed fringe count');total+=a;queries++;}assert(total===prod(I.map(([a,b])=>b-a+1n)),'box total');negativePlans+=H.negative;plans+=H.plans;termCount+=H.signedTerms;nontrivial+=+(H.negative>0);fixtures++;}
for(let r=0;r<100;r++){let Q=2n**BigInt(30+rand(50))*3n**BigInt(20+rand(30)),n=1,M=[[[0,1n]],[[0,0n]]],L=[[0n,1n]],W=Q*10n**20n,lo=BigInt(rand(100)-50),a=BigInt(rand(5)-2),b=BigInt(rand(5)-2),I=[[lo,lo+W+a-1n],[lo-4n,lo-4n+W+b-1n]],H=plan(n,M,L,Q,I);
 for(let k=0;k<10;k++){let h=[lo+BigInt(rand(10)-5)],t=[lo-4n+BigInt(rand(10)-5)],one=(x,[l,u])=>{let first=l+mod(x-l,Q);return first>u?0n:(u-first)/Q+1n;};assert(count(H,h,t)===one(h[0],I[0])*one(t[0],I[1]),'huge independent interval oracle');huge++;}}
let oneChecks=0;for(let r=0;r<150;r++){let Q=BigInt([4,6,8,9,10][rand(5)]),q=Number(Q),n=1,m=3,M=Array.from({length:m},()=>[[0,BigInt(rand(q))]]),L=[Array.from({length:m},()=>BigInt(rand(q)))],P=M.map((c,j)=>Q/gcd(gcd(Q,c[0][1]),L[0][j])),j=rand(m),I=P.map((p,k)=>{let lo=BigInt(rand(q)-q),w=k===j?BigInt(rand(4*q)):p*BigInt(rand(3));return[lo,lo+w-1n];}),R=direct(n,M,L,Q,I);for(let a=0;a<q;a++)for(let b=0;b<q;b++){assert(oneFringe(n,M,L,Q,I,j,[BigInt(a)],[BigInt(b)])===(R.get(a+b*q)??0n),'one fringe cyclic quotient');oneChecks++;}}
let out={fixtures,queries,negativePlans,termCount:String(termCount),plans,nontrivial,huge,oneChecks};if(typeof module!=='undefined'){module.exports={plan,count,oneFringe,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
