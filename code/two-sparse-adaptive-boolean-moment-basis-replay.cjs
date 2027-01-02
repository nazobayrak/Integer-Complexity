'use strict';
const L=typeof require==='function'?require('./two-sparse-local-variance-witness-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0n),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),sub=(a,b)=>(a&b)===a,bits=(S,m)=>Array.from({length:m},(_,i)=>i).filter(i=>S&(1n<<BigInt(i))),size=(S,m)=>bits(S,m).length;
function det(A){A=A.map(r=>r.slice());let n=A.length,s=1n,p=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s;}let d=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let v=A[i][j]*d-A[i][k]*A[k][j];assert(v%p===0n,'Bareiss');A[i][j]=v/p;}for(let i=k+1;i<n;i++)A[i][k]=0n;p=d;}return n?s*A[n-1][n-1]:1n;}
function adj(A){let n=A.length;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>((i+j)%2?-1n:1n)*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))));}
function build(m,oracle){let cache=new Map(),maxQuery=0;function F(S){if(!cache.has(S)){let v=oracle(S);assert(v>=0n,'positive moments');cache.set(S,v);maxQuery=Math.max(maxQuery,size(S,m));}return cache.get(S);}
 if(!F(0n))return{empty:true,queries:1};
 let B=[],G=[],pending=new Set([0n]),seen=new Set([0n]),trials=0;
 while(pending.size){let S=[...pending].sort((a,b)=>size(a,m)-size(b,m)||(a<b?-1:a>b?1:0))[0];pending.delete(S);let v=B.map(T=>F(S|T)),GG=[...G.map((r,i)=>[...r,v[i]]),[...v,F(S)]];trials++;if(!det(GG))continue;B.push(S);G=GG;for(let i=0;i<m;i++){let T=S|(1n<<BigInt(i));if(!seen.has(T)){seen.add(T);pending.add(T);}}}
 let s=B.length,d=Math.max(...B.map(S=>size(S,m))),D=det(G),A=adj(G);assert(D>0n&&d<=Math.floor(Math.log2(s))&&trials<=1+m*s,'basis degree and trials');
 for(let S of B)for(let i of bits(S,m))assert(B.includes(S^(1n<<BigInt(i))),'downward basis');
 let H=Array.from({length:m},(_,i)=>B.map(S=>B.map(T=>F(S|T|(1n<<BigInt(i))))));
 assert(maxQuery<=2*d+1&&cache.size<=1+(1+m*s)*(s+1)+m*s*s,'query cap');
 return{B,G,H,D,A,d,s,trials,queries:cache.size,maxQuery};
}
function atoms(R){let rows=[{S:0n,v:R.G[0]}],splits=0;for(let i=0;i<R.H.length;i++){let b=1n<<BigInt(i),next=[];for(let {S,v} of rows){let t=R.A.map(r=>dot(r,v)),pos=R.H[i].map(r=>{let x=dot(r,t);assert(x%R.D===0n,'integer indicator moments');return x/R.D;}),neg=v.map((x,j)=>x-pos[j]);assert(pos[0]>=0n&&neg[0]>=0n,'nonnegative conditional count');if(pos[0])next.push({S:S|b,v:pos});if(neg[0])next.push({S,v:neg});splits++;}rows=next;}assert(rows.length===R.s,'rank equals atoms');return{rows,splits};}
function coefficients(R,rows,accept){let v=R.B.map((_,i)=>sum(rows.filter(r=>accept(r.S)).map(r=>r.v[i])));return R.A.map(r=>dot(r,v));}
function count(R,c,oracle){let z=dot(c,R.B.map(oracle));assert(z%R.D===0n&&z>=0n,'integer restricted count');return z/R.D;}
function oracle(M,prefix,clip){return S=>{let a=bits(S,M.bad.length).map(i=>M.bad[i]);return L.marginal(M,prefix,clip,a.flatMap(f=>f.ids),X=>a.reduce((v,f)=>v*f.f(X),1n))[1];};}
function witness(M,R,c){let X=[];if(!count(R,c,oracle(M,[],M.I[0])))return null;for(let i=0;i<M.c.length;i++){let[a,b]=M.I[i];while(a<b){let k=Math.floor((a+b)/2);if(count(R,c,oracle(M,X,[a,k]))>0n)b=k;else a=k+1;}X.push(a);}return X;}
let seed=1412027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,patterns=0,trials=0,queries=0,conditional=0,lifts=0,wide=0,splits=0,tight=0,largestDegree=0;
function direct(m,H){return S=>sum([...H].filter(([T])=>sub(S,T)).map(([,v])=>v));}
function test(m,H,R){let A=atoms(R);assert(A.rows.length===H.size,'exact support');for(let r of A.rows){assert(H.get(r.S)===r.v[0],'all atom weights');for(let i=0;i<R.s;i++)assert(r.v[i]===(sub(R.B[i],r.S)?r.v[0]:0n),'all indicator moments');}patterns+=A.rows.length;trials+=R.trials;queries+=R.queries;splits+=A.splits;largestDegree=Math.max(largestDegree,R.d);return A.rows;}
for(let z=0;z<36;z++){let q=2+rand(4),c=[1,1,1],I=c.map(()=>[0,q-1]),bad=[];for(let i=0;i<8;i++){let a=rand(3),b=rand(3),t=rand(2*q);bad.push({ids:[a,b],f:X=>X[a]+X[b]>t?1n:0n});}let M={q,c,I,bad,target:rand(q)},m=bad.length,H=new Map(),flag=X=>bad.reduce((s,f,i)=>s|(f.f(X)<<BigInt(i)),0n);
 for(let i=0;i<q;i++)for(let j=0;j<q;j++)for(let k=0;k<q;k++)if((i+j+k)%q===M.target){let S=flag([i,j,k]);H.set(S,(H.get(S)||0n)+1n);}
 let R=build(m,oracle(M,[],I[0])),rows=test(m,H,R),accept=S=>Boolean(S&1n)!==Boolean(S&4n),coef=coefficients(R,rows,accept);
 for(let k=0;k<q;k++){let want=0n;for(let i=0;i<=k;i++)for(let j=0;j<q;j++)for(let l=0;l<q;l++)if((i+j+l)%q===M.target&&accept(flag([i,j,l])))want++;assert(count(R,coef,oracle(M,[],[0,k]))===want,'conditional Boolean');conditional++;}
 let X=witness(M,R,coef);if(X){assert(accept(flag(X))&&X.reduce((s,v)=>s+v,0)%q===M.target,'physical lift');lifts++;}fixtures++;}
for(let k=1;k<=4;k++){let m=48+k*4,H=new Map();for(let x=0;x<2**k;x++){let S=0n;for(let j=0;j<m;j++)if(x>>(j%k)&1)S|=1n<<BigInt(j);H.set(S,BigInt(1+x));}let R=build(m,direct(m,H));test(m,H,R);assert(R.d===k&&R.s===2**k,'complete cube sharp degree');tight++;wide++;}
for(let z=0;z<5;z++){let m=66+z*5,H=new Map();for(let k=0;k<9;k++){let S=0n;for(let j=0;j<m;j++)if(rand(2))S|=1n<<BigInt(j);H.set(S,BigInt(k+1));}let R=build(m,direct(m,H));test(m,H,R);wide++;}
assert(build(100,()=>0n).empty,'empty fiber');let out={fixtures,wide,tight,patterns,trials,queries,splits,conditional,lifts,largestDegree};if(typeof module!=='undefined')module.exports={build,atoms,coefficients,count,controls:out};console.log(JSON.stringify(out));