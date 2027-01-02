'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,p)=>(a%p+p)%p,gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const key=x=>x.join(','),plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]);
function normalize(r){let g=r.reduce(gcd,0n);if(!g)return null;r=r.map(x=>x/g);if(r.find(Boolean)<0n)r=r.map(x=>-x);return r;}
function groups(P,Q,p,topDigit){
 let map=new Map,top=plus(P.at(-1).v,Q.at(-1)),zero=P[0].v,keys=[key(zero),key(top)];
 for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++){let v=plus(P[i].v,Q[j]),k=key(v),r=map.get(k);if(!r){r={v,a:Array(Q.length+1).fill(0),pair:[i,j]};map.set(k,r);}r.a[j]=mod(r.a[j]+P[i].c,p);}
 let rows=[...map.values()];for(let r of rows){let k=key(r.v);r.a[Q.length]=k===keys[0]?1:k===keys[1]?mod(P.at(-1).c*topDigit,p):0;}
 let first=Array(Q.length+1).fill(0);first[0]=1;first[Q.length]=1;let last=Array(Q.length+1).fill(0);last[Q.length-1]=1;last[Q.length]=topDigit;
 return {rows,M:[...rows.map(x=>x.a),first,last]};
}
function certificate(M,p,n){
 let m=M.length,A=M.map(x=>x.slice()),Y=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?1:0)),k=0;
 for(let j=0;j<n;j++){let r=A.findIndex((x,i)=>i>=k&&x[j]!==0);if(r<0)continue;[A[k],A[r]]=[A[r],A[k]];[Y[k],Y[r]]=[Y[r],Y[k]];let inv=1;while(mod(inv*A[k][j],p)!==1)inv++;A[k]=A[k].map(x=>mod(x*inv,p));Y[k]=Y[k].map(x=>mod(x*inv,p));for(let i=0;i<m;i++)if(i!==k&&A[i][j]){let c=A[i][j];A[i]=A[i].map((x,l)=>mod(x-c*A[k][l],p));Y[i]=Y[i].map((x,l)=>mod(x-c*Y[k][l],p));}k++;}
 let bad=A.findIndex(r=>r.slice(0,n).every(x=>!x)&&r[n]!==0);if(bad<0)return null;
 let y=Y[bad];for(let i=0;i<=n;i++)assert(mod(M.reduce((s,r,j)=>mod(s+y[j]*r[i],p),0),p)===A[bad][i],'dual');return y;
}
function dualBranches(rows,y){let candidates=new Map;for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)if(y[i]!==y[j]){let r=normalize(minus(rows[i].v,rows[j].v));if(r&&r.some(x=>x<0n)&&r.some(x=>x>0n))candidates.set(key(r),{r,left:rows[i].pair,right:rows[j].pair});}return [...candidates.values()];}
function branch(P,Q,p,topDigit,maxNodes=10000){
 let stats={nodes:0,consistent:0,certificate:0,empty:0,edges:0,maxDepth:0},seen=new Map,unknown=false;
 function rec(P,Q,depth){stats.nodes++;stats.maxDepth=Math.max(stats.maxDepth,depth);if(stats.nodes>maxNodes){unknown=true;return 'unknown';}
  if(new Set(P.map(x=>key(x.v))).size!==P.length||P.slice(1).some(x=>!x.v.some(y=>y>0n))||Q.slice(1).some(x=>!x.some(y=>y>0n))||Q.slice(1,-1).some(x=>!minus(Q.at(-1),x).some(y=>y>0n))||P.slice(1,-1).some(x=>!minus(P.at(-1).v,x.v).some(y=>y>0n)))return 'reject';
  let state=[...P.map(x=>key(x.v)),...Q.map(key)].join(';');if(seen.has(state))return seen.get(state);
  let {rows,M}=groups(P,Q,p,topDigit),y=certificate(M,p,Q.length);if(y===null){stats.consistent++;seen.set(state,'pass');return 'pass';}
  stats.certificate++;let candidates=dualBranches(rows,y);
  if(!candidates.length){stats.empty++;seen.set(state,'reject');return 'reject';}
  let un=false;for(let {r} of candidates){stats.edges++;let pivot=r.findIndex(Boolean),proj=v=>v.map((x,i)=>r[pivot]*x-v[pivot]*r[i]),V=[...P.map(x=>x.v),...Q].map(proj),g=V.flat().reduce(gcd,0n)||1n;V=V.map(v=>v.map(x=>x/g));let W=P.map((x,i)=>({...x,v:V[i]})),T=V.slice(P.length),ans=rec(W,T,depth+1);if(ans==='pass'){seen.set(state,ans);return ans;}if(ans==='unknown')un=true;}
  let ans=un?'unknown':'reject';seen.set(state,ans);return ans;
 }
 let status=rec(P,Q,0);return{status,stats,unknown};
}
function scalar(P,Q,p,topDigit,x,y){
 let evalv=v=>v[0]*x+v[1]*y,PP=P.map(z=>({...z,v:[evalv(z.v)]})),QQ=Q.map(v=>[evalv(v)]);
 if(new Set(PP.map(z=>key(z.v))).size!==P.length||PP.slice(1).some(z=>z.v[0]<=0n)||PP.slice(1,-1).some(z=>z.v[0]>=PP.at(-1).v[0])||QQ.slice(1,-1).some(v=>v[0]<=0n||v[0]>=QQ.at(-1)[0]))return false;
 let G=groups(PP,QQ,p,topDigit);return certificate(G.M,p,Q.length)===null;
}
function exhaustive(P,Q,p,topDigit){let {rows}=groups(P,Q,p,topDigit),ratios=new Map,largest=1n;for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let [a,b]=minus(rows[i].v,rows[j].v);if(a*b<0n){let x=b<0n?-b:b,y=a<0n?-a:a,g=gcd(x,y);x/=g;y/=g;ratios.set([x,y].join(','),[x,y]);largest=max(largest,x+y);}}ratios.set('generic',[largest+1n,1n]);return [...ratios.values()].some(([x,y])=>scalar(P,Q,p,topDigit,x,y));}
const max=(a,b)=>a>b?a:b;
let seed=1712027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>9)%n;};
let cases=0,accepted=0,rejected=0,certs=0,edges=0,empty=0,depth=0;
for(let p of [2,3,5])for(let z=0;z<600;z++){let e=2+rand(4),f=e+1+rand(5),P=[{v:[0n,0n],c:1}],Q=[[0n,0n]];let k=1+rand(3),m=1+rand(5);for(let i=0;i<k;i++)P.push({v:[BigInt(rand(e)),BigInt(rand(e))],c:1+rand(p-1)});P=P.filter(x=>x.v.some(Boolean)).filter((x,i,A)=>A.findIndex(y=>key(x.v)===key(y.v))===i);P.unshift({v:[0n,0n],c:1});P.push({v:[BigInt(e),BigInt(e)],c:1+rand(p-1)});for(let i=0;i<m;i++){let q=[BigInt(rand(f)),BigInt(rand(f))];if(q.some(Boolean))Q.push(q);}Q.push([BigInt(f),BigInt(f)]);let d=1+rand(p-1),r=branch(P,Q,p,d),a=exhaustive(P,Q,p,d);assert(!r.unknown&&(r.status==='pass')===a,'rank-two exhaustive mismatch');cases++;accepted+=Number(a);rejected+=Number(!a);certs+=r.stats.certificate;edges+=r.stats.edges;empty+=r.stats.empty;depth=Math.max(depth,r.stats.maxDepth);}
let positiveControls=0,positivePass=0,positiveUnknown=0;
// Embed known scalar geometric binomial cofactors in independent three-coordinate forms.
for(let p of [2,3,5])for(let z=0;z<60;z++){let d=1+rand(6),n=2+rand(5),w=1+rand(p-1),embed=t=>{let c=rand(Math.floor(t/3)+1);t-=3*c;let b=rand(Math.floor(t/2)+1);return [BigInt(t-2*b),BigInt(b),BigInt(c)];},P=[{v:[0n,0n,0n],c:1},{v:embed(d),c:w}],Q=Array.from({length:n+1},(_,i)=>embed(i*d)),digit=mod((-w)**n,p);let r=branch(P,Q,p,digit,500);assert(r.status!=='reject','false rejection of known binomial embedding');positiveControls++;if(r.status==='pass')positivePass++;else positiveUnknown++;}
const out={cases,accepted,rejected,certs,edges,empty,depth,positiveControls,positivePass,positiveUnknown};
if(typeof module!=='undefined'){module.exports={branch,certificate,groups,dualBranches,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
