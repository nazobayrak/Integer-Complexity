'use strict';
const assert=(c,m)=>{if(!c)throw Error(m)};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const C=(a,b=1)=>({t:'c',q:Q(BigInt(a),BigInt(b))}), X=i=>({t:'x',i}), op=(t,l,r)=>({t,l,r});
const pop=m=>{let c=0;while(m){m&=m-1;c++}return c};
function exact(T){
 if(T.t==='c')return new Map([[0,T.q]]);
 if(T.t==='x')return new Map([[1<<T.i,[1n,1n]]]);
 let A=exact(T.l),B=exact(T.r),H=new Map;
 if(T.t==='+'){for(let [m,c] of [...A,...B])H.set(m,H.has(m)?add(H.get(m),c):c);}
 else for(let [m,c] of A)for(let [n,d] of B){assert(!(m&n),'read once');let z=m|n;assert(!H.has(z),'unique union');H.set(z,mul(c,d))}
 return H;
}
function push(M,s,c,n,K){let L=M.get(s)||[],r=L.find(x=>cmp(x.c,c)===0);if(r)r.n+=n;else L.push({c,n});L.sort((a,b)=>-cmp(a.c,b.c));if(L.length>K)L.length=K;M.set(s,L);}
function vars(T){if(T.vm!==undefined)return T.vm;return T.vm=T.t==='x'?1<<T.i:T.t==='c'?0:vars(T.l)|vars(T.r);}
function solve(T,S,K,Qc=null){
 if(T.t==='c')return {e:T.q,M:new Map};
 if(T.t==='x')return {e:null,M:Qc&&(Qc.no>>T.i&1)?new Map:new Map([[S.var(T.i),[{c:[1n,1n],n:1n}] ]])};
 let A=solve(T.l,S,K,Qc),B=solve(T.r,S,K,Qc),H=new Map,e=null;
 if(T.t==='+'){
   if(!Qc||!(Qc.yes&vars(T)))e=A.e&&B.e?add(A.e,B.e):A.e||B.e;
   for(let [Q,opp] of [[A,T.r],[B,T.l]])if(!Qc||!(Qc.yes&vars(opp)))for(let [s,L] of Q.M)for(let r of L)push(H,s,r.c,r.n,K);
 }else{
   if(A.e&&B.e)e=mul(A.e,B.e);
   if(A.e)for(let [s,L] of B.M)for(let r of L)push(H,S.scale?S.scale(s,A.e):s,mul(A.e,r.c),r.n,K);
   if(B.e)for(let [s,L] of A.M)for(let r of L)push(H,S.scale?S.scale(s,B.e):s,mul(B.e,r.c),r.n,K);
   for(let [s,L] of A.M)for(let [t,R] of B.M)for(let r of L)for(let u of R)push(H,S.plus(s,t),mul(r.c,u.c),r.n*u.n,K);
 }
 return {e,M:H};
}
let seed=992834,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
function randomFormula(n){
 let L=Array.from({length:n},(_,i)=>X(i));for(let j=0;j<1+rnd(n+2);j++)L.push(C(1+rnd(9),1+rnd(9)));
 while(L.length>1){let i=rnd(L.length),a=L.splice(i,1)[0],j=rnd(L.length),b=L.splice(j,1)[0];L.push(op(rnd(2)?'+':'*',a,b))}return L[0];
}
function randomForest(n){
 let p=Array.from({length:n},(_,i)=>rnd(i+1)-1),children=p.map((_,i)=>p.map((j,k)=>j===i?k:-1).filter(k=>k>=0)),positive=children.map(c=>c.length===0||rnd(3)>0);
 function tree(i){let prod=children[i].reduce((a,j)=>op('*',a,tree(j)),C(1));if(positive[i])prod=op('*',X(i),prod);return op('+',C(1+rnd(9),1+rnd(9)),prod);}
 let T=p.map((v,i)=>v<0?tree(i):null).filter(Boolean).reduce((a,b)=>op('*',a,b),C(1));
 return {T,positive};
}
function record(D,S,K){let M=new Map;for(let [m,c] of D){if(!m)continue;let s=S.zero??0;for(let i=0;i<16;i++)if(m>>i&1)s=S.plus(s,S.var(i));if(S.scale)s=S.scale(s,c);push(M,s,c,1n,K)}return M;}
function equalMap(A,B){assert(A.size===B.size,'state count');for(let [s,L] of A){let R=B.get(s);assert(R&&L.length===R.length,'top length');for(let i=0;i<L.length;i++)assert(cmp(L[i].c,R[i].c)===0&&L[i].n===R[i].n,'top value or tie multiplicity');}}
function global(D){let M=null,count=0n;function visit(c,n){if(!M||cmp(c,M)>0){M=c;count=n}else if(cmp(c,M)===0)count+=n;}
 if(D.e)visit(D.e,1n);for(let L of D.M.values())if(L.length)visit(L[0].c,L[0].n);return {M,count};}
function maxAt(D,s){if(s===0&&D.e){let L=D.M.get(s);return L&&cmp(L[0].c,D.e)>0?L[0].c:D.e}return D.M.get(s)?.[0]?.c??null;}
let formulaCount=0,forestCount=0,supports=0,states=0,levels=0,tieStates=0,queryChecks=0,latticeChecks=0,maximizers=0,primeStates=0,primeLevels=0,primeTieStates=0,prefixQueries=0,unrankChecks=0;
for(let rep=0;rep<700;rep++){
 let n=1+rnd(9),isForest=rep>=350,F=isForest?randomForest(n):{T:randomFormula(n),positive:Array(n).fill(true)},T=F.T,D=exact(T),m=2+rnd(7),K=1+rnd(5),labels=Array.from({length:16},()=>rnd(m)),cap=3;
 let S={var:i=>m+labels[i],plus:(a,b)=>m*Math.min(cap,Math.floor(a/m)+Math.floor(b/m))+(a%m+b%m)%m};
 let A=solve(T,S,K),B=record(D,S,K);
 assert((!A.e&&!D.has(0))||(A.e&&D.has(0)&&cmp(A.e,D.get(0))===0),'empty coefficient');equalMap(A.M,B);supports+=D.size;states+=B.size;
 for(let L of B.values())for(let x of L){levels++;if(x.n>1n)tieStates++}
 // Multiplicative coefficient state: v_3 mod 3 and 3-unit mod 9.
 if(rep%2===0){
 const enc=(s,v,u)=>(s*3+v)*9+u,dec=z=>[Math.floor(z/27),Math.floor(z/9)%3,z%9];
 const chi=c=>{let [a,b]=c,v=0;while(a%3n===0n){a/=3n;v++}while(b%3n===0n){b/=3n;v--}let d=Number(b%9n),inv=1;while(d*inv%9!==1)inv++;return [(v%3+3)%3,Number(a%9n)*inv%9]};
 const P={zero:enc(0,0,1),var:i=>enc(S.var(i),0,1),plus:(a,b)=>{let [s,v,u]=dec(a),[t,w,z]=dec(b);return enc(S.plus(s,t),(v+w)%3,u*z%9)},scale:(s,c)=>{let [f,v,u]=dec(s),[w,z]=chi(c);return enc(f,(v+w)%3,u*z%9)}};
 let A=solve(T,P,K),B=record(D,P,K);equalMap(A.M,B);primeStates+=B.size;for(let L of B.values())for(let x of L){primeLevels++;if(x.n>1n)primeTieStates++;}
 }
 if(!isForest){formulaCount++;continue}
 forestCount++;
 let g=global(solve(T,{var:i=>0,plus:()=>0},1)),max=[...D.values()].reduce((a,b)=>cmp(a,b)>0?a:b),M=[...D].filter(([m,c])=>cmp(c,max)===0).map(([m])=>m),MS=new Set(M);
 assert(cmp(g.M,max)===0&&g.count===BigInt(M.length),'global argmax');maximizers+=M.length;
 for(let a of M)for(let b of M){assert(MS.has(a&b)&&MS.has(a|b),'lattice');latticeChecks++;}
 let P=F.positive.map((x,i)=>x?i:-1).filter(i=>i>=0),must=0,can=0,impl=[];
 for(let i of P){let R=solve(T,{var:j=>i===j?1:0,plus:(a,b)=>a|b},1),yes=maxAt(R,1),no=maxAt(R,0);queryChecks+=2;if(yes&&cmp(yes,max)===0)can|=1<<i;if(!no||cmp(no,max)<0)must|=1<<i;}
 for(let i of P)for(let j of P)if(i!==j){let R=solve(T,{var:k=>(k===i?1:0)|(k===j?2:0),plus:(a,b)=>a|b},1),v=maxAt(R,1);queryChecks++;if(!v||cmp(v,max)<0)impl.push([i,j]);}
 let universe=P.reduce((z,i)=>z|(1<<i),0);
 // Exact constrained maximizer counts and lexicographic unranking.
 const flat={var:()=>0,plus:()=>0};
 const pref=(yes,no)=>{let r=global(solve(T,flat,1,{yes,no}));prefixQueries++;return r.M&&cmp(r.M,max)===0?r.count:0n};
 const lex=M.slice().sort((a,b)=>{for(let i of P){let d=(a>>i&1)-(b>>i&1);if(d)return d}return 0;});
 for(let k=0;k<lex.length;k++){let q=BigInt(k),yes=0,no=0;for(let i of P){let l=pref(yes,no|(1<<i));if(q<l)no|=1<<i;else{q-=l;yes|=1<<i}}assert(q===0n&&yes===lex[k]&&pref(yes,no)===1n,'exact unrank');unrankChecks++;}
 for(let z=universe;;z=(z-1)&universe){let ok=(z&must)===must&&!(z&~can)&&impl.every(([i,j])=>!(z>>i&1)||(z>>j&1));assert(ok===MS.has(z),'implication reconstruction');if(!z)break;}
}
let denseTieChecks=0;for(let n of [32,64,128,256,512]){let L=Array.from({length:n},(_,i)=>op('+',C(1),X(i)));while(L.length>1){let M=[];for(let i=0;i<L.length;i+=2)M.push(i+1<L.length?op('*',L[i],L[i+1]):L[i]);L=M;}let r=global(solve(L[0],{var:i=>0,plus:()=>0},3));assert(cmp(r.M,[1n,1n])===0&&r.count===2n**BigInt(n),'dense tie count');denseTieChecks++;}
let out={denseTieChecks,formulaCount,forestCount,supports,states,levels,tieStates,queryChecks,latticeChecks,maximizers,primeStates,primeLevels,primeTieStates,prefixQueries,unrankChecks};
if(typeof module!=='undefined')console.log(JSON.stringify(out));
