'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0n),min=(a,b)=>a<b?a:b,par=x=>Number((x%2n+2n)%2n);
// A rational point uses common positive denominator q. Edge capacities U
// are integral; b numerator may vary continuously inside a fixed parity class.
function split(n,E,x,b,parity,q){let d=b.slice();for(let j=0;j<E.length;j++){let e=E[j];assert(0n<=x[j]&&x[j]<=q*e.U,'edge box');d[e.u]-=x[j];d[e.v]-=x[j];}assert(d.every(z=>z>=0n),'degree bound');
 let P=parity.slice(),A=[],root=n;P.push(0);
 for(let j=0;j<n;j++)A.push({u:root,v:j,c:d[j]});
 for(let j=0;j<E.length;j++){let e=E[j],c=x[j],C=q*e.U-c;if(par(e.U)){let w=P.length;P.push(1);P[e.v]^=1;A.push({u:e.u,v:w,c},{u:w,v:e.v,c:C});}else A.push({u:e.u,v:e.v,c:min(c,C)});}
 P[root]=P.reduce((a,b)=>a^b,0);return{A,P,root};
}
function blossom(n,E,x,b,parity,q){let best=null,who=null;for(let mask=0;mask<1<<n;mask++){let S=Array.from({length:n},(_,i)=>!!(mask>>i&1)),p=parity.reduce((s,v,i)=>s^(S[i]?v:0),0),B=sum(b.filter((_,i)=>S[i])),inside=0n,delta=[];for(let j=0;j<E.length;j++){let e=E[j];if(S[e.u]&&S[e.v])inside+=x[j];else if(S[e.u]!==S[e.v])delta.push(j);}
 for(let F=0;F<1<<delta.length;F++){let v=p,w=B-2n*inside;for(let i=0;i<delta.length;i++)if(F>>i&1){let j=delta[i];v^=par(E[j].U);w+=q*E[j].U-2n*x[j];}if(v&&(best===null||w<best)){best=w;who={S,F};}}}return{best,who};}
function cutWeight(A,S){return sum(A.filter(e=>S[e.u]!==S[e.v]).map(e=>e.c));}
function oddBrute(A,P,root){let n=P.length,best=null;for(let m=0;m<1<<n;m++){if(m>>root&1)continue;let S=Array.from({length:n},(_,i)=>!!(m>>i&1));if(!P.reduce((s,p,i)=>s^(S[i]?p:0),0))continue;let w=cutWeight(A,S);if(best===null||w<best)best=w;}return best;}
// Exact Edmonds-Karp in the small replay, and a Gomory-Hu tree.
function mincut(A,n,s,t){let R=Array.from({length:n},()=>Array(n).fill(0n));for(let e of A){R[e.u][e.v]+=e.c;R[e.v][e.u]+=e.c;}let flow=0n;for(;;){let p=Array(n).fill(-1),Q=[s];p[s]=s;for(let i=0;i<Q.length&&p[t]<0;i++){let u=Q[i];for(let v=0;v<n;v++)if(R[u][v]>0n&&p[v]<0){p[v]=u;Q.push(v);}}if(p[t]<0)return{flow,S:p.map(x=>x>=0)};let a=null;for(let v=t;v!==s;v=p[v])a=a===null?R[p[v]][v]:min(a,R[p[v]][v]);for(let v=t;v!==s;v=p[v]){R[p[v]][v]-=a;R[v][p[v]]+=a;}flow+=a;}}
function oddTree(A,P,root){let n=P.length,p=Array(n).fill(0),w=Array(n).fill(0n);for(let s=1;s<n;s++){let t=p[s],r=mincut(A,n,s,t),S=r.S;for(let i=1;i<n;i++)if(i!==s&&p[i]===t&&S[i])p[i]=s;if(t!==0&&S[p[t]]){p[s]=p[t];p[t]=s;w[s]=w[t];w[t]=r.flow;}else w[s]=r.flow;}
 let adj=Array.from({length:n},()=>[]);for(let i=1;i<n;i++){adj[i].push(p[i]);adj[p[i]].push(i);}let best=null,set=null;
 for(let i=1;i<n;i++){let S=Array(n).fill(false),Q=[i];S[i]=true;for(let k=0;k<Q.length;k++)for(let j of adj[Q[k]]){if(Q[k]===i&&j===p[i]||Q[k]===p[i]&&j===i||S[j])continue;S[j]=true;Q.push(j);}let parity=P.reduce((s,v,j)=>s^(S[j]?v:0),0);if(!parity)continue;let c=cutWeight(A,S);if(c!==w[i]){ // Gusfield parent topology may require recovering a mincut.
  let r=mincut(A,n,i,p[i]);assert(r.flow===w[i],'cut-tree weight'); // Using the fundamental cut remains correct if tree is proper.
  assert(c===w[i],'fundamental mincut');}
 if(best===null||c<best){best=c;set=S[root]?S.map(v=>!v):S;}}
 return{best,set};}
function decode(n,E,x,b,parity,q,S){let P=S.slice(0,n),i=n+1,F=[],a=0n;for(let j=0;j<E.length;j++){let e=E[j],cross=P[e.u]!==P[e.v],f;if(par(e.U)){f=S[i]!==P[e.v];if(!cross)assert(!f,'noncrossing subdivision in violated cut');i++;}else f=x[j]>q*e.U-x[j];if(cross&&f)F.push(j);}let p=parity.reduce((s,v,j)=>s^(P[j]?v:0),0),v=sum(b.filter((_,j)=>P[j]));for(let j=0;j<E.length;j++)if(P[E[j].u]&&P[E[j].v])v-=2n*x[j];for(let j of F){v+=q*E[j].U-2n*x[j];p^=par(E[j].U);}assert(p===1,'decoded blossom parity');return v;}
let seed=1022027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,violations=0,trees=0,decoded=0,huge=0,interpolated=0;
for(let z=0;z<1800;z++){let n=2+rand(5),E=Array.from({length:1+rand(7)},()=>{let u=rand(n),v=(u+1+rand(n-1))%n;return{u,v,U:BigInt(rand(5))};}),q=BigInt(1+rand(5)),x=E.map(e=>BigInt(rand(Number(q*e.U)+1))),b=Array(n).fill(0n);for(let j=0;j<E.length;j++){b[E[j].u]+=x[j];b[E[j].v]+=x[j];}b=b.map(a=>a+BigInt(rand(4)));let P=Array.from({length:n},()=>rand(2)),S=split(n,E,x,b,P,q),D=blossom(n,E,x,b,P,q),B=oddBrute(S.A,S.P,S.root),T=oddTree(S.A,S.P,S.root);assert(T.best===B,'odd cut tree vs all cuts');trees++;let yes=D.best!==null&&D.best<q,ok=B!==null&&B<q;assert(yes===ok,'parity-parametric odd separation');if(ok){violations++;let V=decode(n,E,x,b,P,q,T.set);assert(V===B&&V<q,'decoded separating blossom');decoded++;}fixtures++;}
for(let z=0;z<150;z++){let n=4,E=[{u:0,v:1,U:3n},{u:1,v:2,U:4n},{u:2,v:3,U:3n},{u:3,v:0,U:4n},{u:0,v:2,U:1n}],q=3n,a=[0n,2n,1n,0n,1n],c=[2n,0n,3n,2n,1n],b0=Array(n).fill(0n),b1=b0.slice();for(let j=0;j<E.length;j++){b0[E[j].u]+=a[j];b0[E[j].v]+=a[j];b1[E[j].u]+=c[j];b1[E[j].v]+=c[j];}if(!b0.every((v,i)=>par(v)===par(b1[i])))throw Error('parity fixture');let r=BigInt(rand(4)),x=a.map((v,j)=>(q-r)*v+r*c[j]),b=b0.map((v,j)=>(q-r)*v+r*b1[j]),P=b0.map(par),D=blossom(n,E,x,b,P,q);assert(D.best===null||D.best>=q,'same parity convex combinations');interpolated++;}
for(let z=0;z<100;z++){let H=10n**BigInt(20+rand(60))+3n,q=2n,E=[{u:0,v:1,U:H},{u:1,v:2,U:H},{u:2,v:0,U:H}],x=[H,H,H],b=[2n*H,2n*H,2n*H],P=[1,1,1],S=split(3,E,x,b,P,q),D=blossom(3,E,x,b,P,q),T=oddTree(S.A,S.P,S.root);assert(D.best===0n&&T.best===0n,'huge odd violation');assert(decode(3,E,x,b,P,q,T.set)===0n,'huge odd decoding');huge++;}
let out={fixtures,violations,trees,decoded,huge,interpolated};if(typeof module!=='undefined'){module.exports={split,oddTree,decode,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
