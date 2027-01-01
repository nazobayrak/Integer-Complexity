// Exact rank-obligation search, forced cone closure, exhaustive comparison.
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assertion')};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},norm=(v,sign=false)=>{let g=v.reduce(gcd,0n);if(g===0n)return v;if(sign&&v.find(x=>x!==0n)<0n)g=-g;return v.map(x=>x/g)},key=v=>v.join(','),kMat=M=>M.map(key).join(';'),nonzero=v=>v.some(x=>x!==0n);
function basis(M,n){let A=M.filter(nonzero).map(x=>norm(x,true)),r=0;for(let k=0;k<n&&r<A.length;k++){let j=r;while(j<A.length&&A[j][k]===0n)j++;if(j===A.length)continue;[A[r],A[j]]=[A[j],A[r]];A[r]=norm(A[r],true);for(let i=0;i<A.length;i++)if(i!==r&&A[i][k]!==0n){let u=A[r][k],v=A[i][k];A[i]=norm(A[i].map((x,l)=>u*x-v*A[r][l]),true);}r++;}return A.slice(0,r);}
function quotient(E,r){let piv=E.map(x=>x.findIndex(y=>y!==0n)),D=1n;for(let i=0;i<E.length;i++){let p=E[i][piv[i]];D=D/gcd(D,p)*p;}let z=scale(r,D);for(let i=0;i<E.length;i++)z=sub(z,scale(E[i],D/E[i][piv[i]]*r[piv[i]]));return z;}
const has=(E,r,n)=>!nonzero(quotient(E,r));
const add=(x,y)=>x.map((v,i)=>v+y[i]),sub=(x,y)=>x.map((v,i)=>v-y[i]),scale=(v,k)=>v.map(x=>x*k);
function feasible(E,P,Q,n){let rows=[...P.map(x=>[...x,1n]),...Q.map(x=>[...x,0n]),...E.flatMap(x=>[[...x,0n],[...scale(x,-1n),0n]])];function compact(R){let m=new Map;for(let r of R){if(!nonzero(r.slice(0,-1))){if(r.at(-1)>0n)return null;continue;}let v=norm(r);m.set(key(v),v);}return [...m.values()];}
rows=compact(rows);if(!rows)return false;for(let k=n-1;k>=0;k--){let p=rows.filter(x=>x[k]>0n),q=rows.filter(x=>x[k]<0n),z=rows.filter(x=>x[k]===0n).map(x=>x.filter((_,i)=>i!==k));for(let a of p)for(let b of q)z.push(add(scale(a,-b[k]),scale(b,a[k])).filter((_,i)=>i!==k));rows=compact(z);if(!rows)return false;}return true;}
let closureChecks=0,weakForced=0;
function coneClose(E,I){let {n,P,Q}=I;if(!feasible(E,P,Q,n))return null;let forced=Q.filter(q=>!has(E,q,n)&&!feasible(E,[...P,q],Q,n));let alt=Q.filter(q=>!has(E,q,n)&&!feasible(E,[q],Q,n));assert(kMat(basis([...E,...forced],n))===kMat(basis([...E,...alt],n)),'weak cone closure');closureChecks++;weakForced+=alt.length;return basis([...E,...forced],n);}
function support(E,L,n){if(!L)return Infinity;return new Set(L.map(x=>key(quotient(E,x)))).size;}
function valid(E,I){return E.length<=I.K&&I.F.every(x=>!has(E,x,I.n))&&support(E,I.L,I.n)>=I.floor;}
function search(I,exact){let seen=new Set,solutions=new Set,stats={nodes:0,forces:0,coneReject:0,rankReject:0,dedup:0,branches:0};
function go(E){stats.nodes++;if(!valid(E,I)){stats.rankReject++;return;}let C=coneClose(E,I);if(!C){stats.coneReject++;return;}stats.forces+=C.length-E.length;if(!valid(C,I)){stats.rankReject++;return;}let k=kMat(C);if(seen.has(k)){stats.dedup++;return;}seen.add(k);
let unmet=I.clauses.filter(S=>!S.some(r=>has(C,r,I.n)));if(!unmet.length){if(!exact||C.length===I.K)solutions.add(k);if(C.length===I.K||!exact)return;}
if(C.length===I.K)return;let rows=unmet.length?unmet.reduce((a,b)=>a.length<=b.length?a:b):I.D;
let choices=new Map;for(let r of rows){if(has(C,r,I.n))continue;let N=basis([...C,r],I.n);choices.set(kMat(N),N);}for(let N of choices.values()){stats.branches++;go(N);}
}go(basis(I.E0,I.n));return {solutions,stats};}
function orth(E,n){let B=basis(E,n),piv=B.map(r=>r.findIndex(x=>x!==0n)),free=Array.from({length:n},(_,i)=>i).filter(i=>!piv.includes(i)),D=1n;for(let i=0;i<piv.length;i++){let p=abs(B[i][piv[i]]);D=D/gcd(D,p)*p;}return free.map(j=>{let r=Array(n).fill(0n);r[j]=D;for(let i=0;i<piv.length;i++)r[piv[i]]=-B[i][j]*(D/B[i][piv[i]]);return norm(r,true);});}
function meet(A,B,n){return basis(orth(basis([...orth(A,n),...orth(B,n)],n),n),n);}
function propagate(I,exact){let seen=new Set,solutions=new Set,stats={nodes:0,meetForces:0,abandoned:0};function go(E){stats.nodes++;if(!valid(E,I))return;let C=coneClose(E,I);if(!C||!valid(C,I))return;
for(;;){let unmet=I.clauses.filter(S=>!S.some(r=>has(C,r,I.n)));if(!unmet.length){let k=kMat(C);if(seen.has(k))return;seen.add(k);if(!exact||C.length===I.K){solutions.add(k);return;}for(let r of I.D)if(!has(C,r,I.n))go(basis([...C,r],I.n));return;}
let options=[],forced=null;
for(let S of unmet){let M=new Map;for(let r of S){let E2=basis([...C,r],I.n);if(!valid(E2,I))continue;let Q=coneClose(E2,I);if(Q&&valid(Q,I))M.set(kMat(Q),Q);}let candidates=[...M.values()];if(!candidates.length){stats.abandoned++;return;}let W=candidates.reduce((a,b)=>meet(a,b,I.n));let X=basis([...C,...I.D.filter(r=>has(W,r,I.n))],I.n);if(X.length>C.length){forced=X;break;}options.push(candidates);}
if(forced){stats.meetForces+=forced.length-C.length;C=coneClose(forced,I);if(!C||!valid(C,I))return;continue;}
let k=kMat(C);if(seen.has(k))return;seen.add(k);for(let N of options.reduce((a,b)=>a.length<=b.length?a:b))go(N);return;}
}go(basis(I.E0,I.n));return {solutions,stats};}
function brute(I){let M=new Map,exact=new Set;let any=false;for(let mask=0;mask<2**I.D.length;mask++){let E=basis([...I.E0,...I.D.filter((_,j)=>mask>>j&1)],I.n),k=kMat(E);if(M.has(k))continue;M.set(k,E);if(!valid(E,I)||!I.clauses.every(S=>S.some(r=>has(E,r,I.n))))continue;
let C=coneClose(E,I);if(!C||C.length!==E.length)continue;any=true;if(E.length===I.K)exact.add(k);}return{any,exact,spaces:M.size};}
let seed=91499;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;}const unit=(i,n)=>Array.from({length:n},(_,j)=>i===j?1n:0n),choose=(a,n)=>Array.from({length:n},()=>a[rnd(a.length)]),dedup=(a,sg)=>[...new Map(a.filter(nonzero).map(x=>{let r=norm(x,sg);return[key(r),r]})).values()];
let stats={fixtures:0,withSupport:0,bruteSpaces:0,atMostYes:0,exactSpaces:0,nodes:0,exactNodes:0,atMostNodes:0,forced:0,coneReject:0,rankReject:0,duplicateStates:0,propagationNodes:0,meetForces:0,abandonedClauses:0};
function test(I){let b=brute(I),a=search(I,false),e=search(I,true),z=propagate(I,true);assert(z.solutions.size===b.exact.size&&[...b.exact].every(k=>z.solutions.has(k)),'propagated exact');stats.propagationNodes+=z.stats.nodes;stats.meetForces+=z.stats.meetForces;stats.abandonedClauses+=z.stats.abandoned;assert((a.solutions.size>0)===b.any,'at-most');assert(e.solutions.size===b.exact.size&&[...b.exact].every(k=>e.solutions.has(k)),'exact');
stats.exactNodes+=e.stats.nodes;stats.atMostNodes+=a.stats.nodes;stats.fixtures++;stats.withSupport+=!!I.L;stats.bruteSpaces+=b.spaces;stats.atMostYes+=b.any;stats.exactSpaces+=b.exact.size;for(let x of [a,e]){stats.nodes+=x.stats.nodes;stats.forced+=x.stats.forces;stats.coneReject+=x.stats.coneReject;stats.rankReject+=x.stats.rankReject;stats.duplicateStates+=x.stats.dedup;}}
for(let i=0;i<360;i++){let n=2+rnd(3),P=Array.from({length:n},(_,j)=>unit(j,n));let D=dedup(Array.from({length:7},()=>Array.from({length:n},()=>BigInt(rnd(3)-1))),true);if(!D.length)continue;let Q=choose(D,rnd(4)).map(x=>scale(x,rnd(2)?1n:-1n)),F=choose(D,rnd(3)),E0=rnd(5)===0?[D[rnd(D.length)]]:[],clauses=Array.from({length:rnd(5)},()=>choose(D,1+rnd(4)));test({n,P,Q,F,E0,clauses,D,K:rnd(n),L:null,floor:0});}
for(let i=0;i<120;i++){let n=2+rnd(2),P=Array.from({length:n},(_,j)=>unit(j,n));let L=dedup([...P,...Array.from({length:2},()=>Array.from({length:n},()=>BigInt(rnd(2))))],false);L.unshift(Array(n).fill(0n));let D=dedup(L.flatMap(x=>L.map(y=>sub(x,y))),true);if(D.length>11||!D.length)continue;let Q=choose(D,rnd(4)).map(x=>scale(x,rnd(2)?1n:-1n)),F=choose(D,rnd(2)),E0=[],clauses=Array.from({length:rnd(4)},()=>choose(D,1+rnd(3)));test({n,P,Q,F,E0,clauses,D,K:rnd(n),L,floor:1+rnd(L.length)});}
let x=[1n,-1n],P=[[1n,0n],[0n,1n]],Q=[x,scale(x,-1n)];assert(!feasible([], [...P,x], Q,2));assert(kMat(coneClose([],{n:2,P,Q}))===key(norm(x,true)));assert(feasible([x],P,Q,2));
if(JSON.stringify({...stats,closureChecks,weakForced})!=="{\"fixtures\":480,\"withSupport\":120,\"bruteSpaces\":8338,\"atMostYes\":104,\"exactSpaces\":142,\"nodes\":1925,\"exactNodes\":1195,\"atMostNodes\":730,\"forced\":29,\"coneReject\":790,\"rankReject\":260,\"duplicateStates\":30,\"propagationNodes\":1020,\"meetForces\":73,\"abandonedClauses\":174,\"closureChecks\":1788,\"weakForced\":111}")throw Error('matched random count mismatch');console.log(JSON.stringify({...stats,closureChecks,weakForced}));
function templates(){
let counts={nodes:0,leaves:0,formHigh:0,unitPattern:0,rawOK:0},out=[];const S=[1,0,0],G=[0,1,0],T=[0,0,1],Z=[0,0,0],add=(x,y)=>[x[0]+y[0],x[1]+y[1],x[2]+y[2]],K=x=>x.join(","),AA=[Z,S,G,T,add(S,T),add(G,T)],AP=AA.slice(1);
function B(V,I){let U=[Z];for(let x of I)U=U.concat(U.map(y=>add(x,y)));return U.flatMap(x=>V?[x,add(x,S),add(x,V)]:[x,add(x,S)])}
function rec(V,I,L){counts.nodes++;if(V&&I.length===2){counts.leaves++;let b=B(V,I),H=AA.flatMap(x=>b.map(y=>add(x,y))),m=new Map;for(let x of H){let k=K(x);m.set(k,(m.get(k)||0)+1)}if(m.size<=44)return;counts.formHigh++;let f=add(add(V,I[0]),I[1]),f2=add(add(S,I[0]),I[1]),pats=[[S,G,add(S,T),add(G,T)],[T,add(S,T),add(G,T)]],ok=pats.map(p=>p.every(x=>m.get(K(add(x,f)))===1&&m.get(K(add(x,f2)))===1));if(!ok.some(Boolean))return;counts.unitPattern++;out.push({V,I,L,H:[...m.keys()].map(x=>x.split(",").map(Number)),ok});return;}let c=[...new Map(B(V,I).flatMap(x=>AP.map(y=>add(x,y))).map(x=>[K(x),x])).values()];for(let x of c){if(!V)rec(x,I,[...L,x]);if(I.length<2)rec(V,[...I,x],[...L,x]);}}
rec(null,[],[]);return {counts,out}}

function rankSixControl(R){
let S=[1n,0n,0n],G=[0n,1n,0n],T=[0n,0n,1n],Z=[0n,0n,0n],A=[Z,S,G,T,add(S,T),add(G,T)],patterns=[[1,2,4,5],[3,4,5]];
let stats={templates:R.out.length,patterns:0,rawRejects:0,searches:0,nodes:0,meetForces:0,abandoned:0,survivors:0};
for(let r of R.out){let V=r.V.map(BigInt),I=r.I.map(x=>x.map(BigInt)),L=r.L.map(x=>x.map(BigInt));let U=[Z,I[0],I[1],add(I[0],I[1])],B=U.flatMap(x=>[x,add(x,S),add(x,V)]),H=A.flatMap(x=>B.map(y=>add(x,y)));
let D=[...new Map(H.flatMap(x=>H.map(y=>sub(x,y))).filter(nonzero).map(x=>{let r=norm(x,true);return[key(r),r]})).values()];
let P=[S,sub(G,S),sub(T,S),sub(V,S),sub(I[0],S),sub(I[1],S)],Q=L.map((v,i)=>sub(v,i?L[i-1]:S)),F0=[sub(G,scale(S,2n)),sub(V,scale(S,2n)),sub(V,G)];
for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)F0.push(sub(A[i],A[j]));
let clauses=[];for(let j=1;j<B.length;j++)clauses.push(A.slice(1).flatMap(x=>B.map(y=>sub(B[j],add(x,y)))));for(let i=1;i<A.length;i++)clauses.push(B.slice(1).flatMap(x=>A.map(y=>sub(A[i],add(x,y)))));
clauses=clauses.filter(c=>c.every(nonzero)).map(c=>[...new Map(c.map(x=>{let y=norm(x,true);return[key(y),y]})).values()]);
for(let pat of patterns){stats.patterns++;let F=F0.slice();for(let i of pat)for(let j of [10,11]){let k=i*B.length+j;for(let h=0;h<H.length;h++)if(h!==k)F.push(sub(H[k],H[h]));}if(F.some(x=>!nonzero(x))){stats.rawRejects++;continue;}F=[...new Map(F.map(x=>{let r=norm(x,true);return[key(r),r]})).values()];
let result=propagate({n:3,P,Q,F,E0:[],clauses,D,K:2,L:H,floor:45},true);
stats.searches++;stats.nodes+=result.stats.nodes;stats.meetForces+=result.stats.meetForces;stats.abandoned+=result.stats.abandoned;stats.survivors+=result.solutions.size;}
}return stats}
let rank=rankSixControl(templates());if(JSON.stringify(rank)!=="{\"templates\":192,\"patterns\":384,\"rawRejects\":192,\"searches\":192,\"nodes\":192,\"meetForces\":4,\"abandoned\":156,\"survivors\":0}")throw Error('rank six matched count mismatch');console.log(JSON.stringify(rank));
