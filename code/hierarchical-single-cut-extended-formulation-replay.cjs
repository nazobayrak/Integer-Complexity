'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0n),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const subset=(n,m)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
class Flow{constructor(n){this.G=Array.from({length:n},()=>[]);}edge(u,v,c){let a={v,c,r:this.G[v].length},b={v:u,c:0n,r:this.G[u].length};this.G[u].push(a);this.G[v].push(b);return a;}run(s,t){let total=0n;for(;;){let p=Array(this.G.length).fill(null),q=[s];p[s]=[-1,-1];for(let k=0;k<q.length&&p[t]===null;k++){let u=q[k];for(let i=0;i<this.G[u].length;i++){let e=this.G[u][i];if(e.c>0n&&p[e.v]===null){p[e.v]=[u,i];q.push(e.v);}}}if(p[t]===null)break;let d=null;for(let v=t;v!==s;){let[u,i]=p[v],e=this.G[u][i];d=d===null?e.c:min(d,e.c);v=u;}for(let v=t;v!==s;){let[u,i]=p[v],e=this.G[u][i];e.c-=d;this.G[v][e.r].c+=d;v=u;}total+=d;}return total;}reach(s){let q=[s],V=new Set(q);for(let i=0;i<q.length;i++)for(let e of this.G[q[i]])if(e.c>0n&&!V.has(e.v)){V.add(e.v);q.push(e.v);}return V;}}
function byParent(levels,j){return j===0?[levels[0].reduce((a,b)=>a|b,0)]:levels[j-1];}
function typesAt(J,j,C){return J[j].filter(x=>(x.m&C)===x.m);}
function groupFlow(C,child,ts,cap){let s=0,t=1+ts.length+child.length,G=new Flow(t+1),inf=sum(ts.map(x=>x.n))+1n;for(let i=0;i<ts.length;i++){G.edge(s,1+i,ts[i].n);for(let k=0;k<child.length;k++)if(ts[i].m&child[k])G.edge(1+i,1+ts.length+k,inf);}for(let k=0;k<child.length;k++)G.edge(1+ts.length+k,t,cap[k]);return G.run(s,t);}
function rank(w,B,levels,J,S){let P=new Map(levels.at(-1).map(g=>[g,0n]));for(let j=levels.length-1;j>=0;j--){let Q=new Map;for(let C of byParent(levels,j)){let child=levels[j].filter(g=>(g&C)===g),ts=typesAt(J,j,C),h=child.map(g=>P.get(g)),U=child.map(g=>sum(subset(B.length,g&S).map(t=>B[t]/w[j]*w[j]))),cap=U.map((x,i)=>(x-h[i])/w[j]);assert(cap.every(x=>x>=0n),'cap');Q.set(C,sum(h)+w[j]*groupFlow(C,child,ts,cap));}P=Q;}return [...P.values()][0];}
function priority(w,B,levels,J,order){let R=B.slice();for(let j=levels.length-1;j>=0;j--)for(let C of byParent(levels,j)){let ts=typesAt(J,j,C),T=order.filter(t=>C>>t&1),s=0,t=1+ts.length+T.length,G=new Flow(t+1),inf=sum(ts.map(z=>z.n))+1n;
 for(let i=0;i<ts.length;i++){G.edge(s,1+i,ts[i].n);for(let k=0;k<T.length;k++)if(ts[i].m>>T[k]&1)G.edge(1+i,1+ts.length+k,inf);}let arcs=T.map((x,k)=>G.edge(1+ts.length+k,t,0n));
 for(let k=0;k<T.length;k++){arcs[k].c+=R[T[k]]/w[j];G.run(s,t);}for(let k=0;k<T.length;k++){let used=G.G[t][arcs[k].r].c;R[T[k]]-=used*w[j];}}
 return B.map((b,t)=>b-R[t]);}
function sep(w,B,levels,J,x){let P=new Map(levels.at(-1).map(g=>[g,{v:-sum(subset(B.length,g).map(t=>x[t])),S:g}]));
 for(let j=levels.length-1;j>=0;j--){let Q=new Map;for(let C of byParent(levels,j)){let child=levels[j].filter(g=>(g&C)===g),ts=typesAt(J,j,C),A=child.map(g=>{let T=subset(B.length,g).filter(t=>x[t]>B[t]/w[j]*w[j]);return{v:sum(T.map(t=>B[t]/w[j]*w[j]-x[t])),S:T.reduce((m,t)=>m|1<<t,0)};}),H=child.map(g=>P.get(g)),s=0,t=1+ts.length+child.length,G=new Flow(t+1),base=0n,finite=sum(ts.map(z=>z.n*w[j]));
 for(let k=0;k<child.length;k++){let a=A[k].v,b=H[k].v;base+=min(a,b);finite+=max(a,b)-min(a,b);}let inf=finite+1n;
 for(let i=0;i<ts.length;i++){G.edge(s,1+i,ts[i].n*w[j]);for(let k=0;k<child.length;k++)if(ts[i].m&child[k])G.edge(1+i,1+ts.length+k,inf);}
 for(let k=0;k<child.length;k++){let v=1+ts.length+k,a=A[k].v,b=H[k].v;if(a<b)G.edge(s,v,b-a);else if(a>b)G.edge(v,t,a-b);}
 let val=base+G.run(s,t),reach=G.reach(s),S=0;for(let k=0;k<child.length;k++)S|=(reach.has(1+ts.length+k)?A[k]:H[k]).S;Q.set(C,{v:val,S});}P=Q;}return [...P.values()][0];}
function brute(w,B,J){let P=new Map([[B.map(()=>0n).join(','),B.map(()=>0n)]]);for(let j=0;j<J.length;j++)for(let z of J[j])for(let n=0;n<Number(z.n);n++){let Q=new Map(P);for(let x of P.values())for(let t of subset(B.length,z.m))if(x[t]+w[j]<=B[t]){let y=x.slice();y[t]+=w[j];Q.set(y.join(','),y);}P=Q;}return [...P.values()];}

function flat(w,B,levels,J,x,raised=false){
 let L=levels.length,t=B.length,hs=Array.from({length:L+1},(_,j)=>x.map((v,i)=>j===L?v:(raised?max(v/2n,max(0n,v-B[i]/w[j]*w[j])):max(0n,v-B[i]/w[j]*w[j])))),nodes=levels.map(()=>new Map),types=J.map(()=>[]),n=2;
 for(let j=0;j<L;j++){for(let H of levels[j])nodes[j].set(H,n++);for(let q of J[j])types[j].push(n++);}
 let s=0,sink=1,G=new Flow(n),records=[],total=sum(x),inf=total+sum(J.flatMap((ts,j)=>ts.map(q=>q.n*w[j])))+1n;
 const add=(u,v,c)=>{assert(c>=0n,'negative capacity');let e=G.edge(u,v,c);records.push({u,v,c,e});};
 for(let j=0;j<L;j++){for(let H of levels[j]){let h=nodes[j].get(H),cap=sum(subset(t,H).map(i=>hs[j+1][i]-hs[j][i]));add(s,h,cap);if(j){let parent=levels[j-1].find(C=>(C&H)===H);add(h,nodes[j-1].get(parent),inf);}for(let i=0;i<J[j].length;i++)if(J[j][i].m&H)add(h,types[j][i],inf);}
 for(let i=0;i<J[j].length;i++)add(types[j][i],sink,J[j][i].n*w[j]);}
 let value=G.run(s,sink),reach=G.reach(s),S=0,bal=Array(n).fill(0n);
 for(let a of records){let f=G.G[a.v][a.e.r].c;assert(f>=0n&&f<=a.c,'flow certificate capacity');bal[a.u]-=f;bal[a.v]+=f;}assert(bal[0]===-value&&bal[1]===value&&bal.slice(2).every(z=>!z),'flow conservation');
 for(let i=0;i<t;i++){let j=0;for(;j<L;j++){let H=levels[j].find(g=>g>>i&1);if(!reach.has(nodes[j].get(H)))break;}if(j===L?x[i]>0n:x[i]>B[i]/w[j]*w[j])S|=1<<i;}
 return{v:value-total,S,cert:records.length,value};
}
let seed=822027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let cases=0,checks=0,valid=0,raisedChecks=0,witnessArcs=0,huge=0,overlap=0;
for(let z=0;z<1400;z++){let t=1+rand(5),L=1+rand(4),w=[1n];for(let j=0;j<L;j++)w.push(w.at(-1)*BigInt(2+rand(3)));let full=(1<<t)-1,levels=[],old=[full];for(let j=0;j<L;j++){let next=[];for(let g of old){let S=subset(t,g),a=0,b=0;if(S.length>1&&rand(3)){for(let i of S){if(rand(2))a|=1<<i;else b|=1<<i;}if(a&&b)next.push(a,b);else next.push(g);}else next.push(g);}levels.push(next);old=next;}
 let J=levels.map(()=>[]);for(let j=0;j<L;j++)for(let C of byParent(levels,j)){let child=levels[j].filter(g=>(g&C)===g);for(let z=0;z<1+rand(3);z++){let m=child.reduce((v,g)=>rand(2)?v|g:v,0);if(m)J[j].push({m,n:BigInt(1+rand(4))});}}
 if(J.some(ts=>ts.some(a=>ts.some(b=>a.m!==b.m&&(a.m&b.m)!==0))))overlap++;let B=Array.from({length:t},()=>BigInt(rand(Math.min(24,Number(w.at(-1))))));let R=Array.from({length:1<<t},(_,S)=>rank(w,B,levels,J,S));cases++;
 for(let k=0;k<10;k++){let den=BigInt(1+rand(4)),BB=B.map(x=>x*den),ww=w.map(x=>x*den); // capacities and denomination masses scaled; x tests include fractions of the original unit
 let xx=BB.map(v=>BigInt(rand(Number(v)+3)));let a=flat(ww,BB,levels,J,xx),b=sep(ww,BB,levels,J,xx),trueMin=R.reduce((v,r,S)=>min(v,r*den-sum(subset(t,S).map(i=>xx[i]))),0n);
 assert(a.v===b.v&&a.v===trueMin&&R[a.S]*den-sum(subset(t,a.S).map(i=>xx[i]))===a.v,'flattened cut');checks++;if(a.v===0n)valid++;witnessArcs+=a.cert;let raised=flat(ww,BB,levels,J,xx,true);assert(raised.v<=a.v,'raised hinge safety');raisedChecks++;}
}
for(let z=0;z<100;z++){let a=10n**BigInt(20+rand(60))+3n,w=[1n,a,3n*a,100n*a*a],B=[3n*a*a+1n,2n*a*a,2n*a*a+7n],levels=[[7],[3,4],[1,2,4]],J=[[{m:7,n:a+2n}],[{m:3,n:a},{m:4,n:a},{m:7,n:a}],[{m:1,n:a},{m:3,n:a},{m:4,n:2n*a}]],x=priority(w,B,levels,J,[2,0,1]),R=flat(w,B,levels,J,x);assert(R.v===0n&&R.value===sum(x),'huge flow certificate');huge++;}
const out={cases,checks,valid,raisedChecks,witnessArcs,huge,overlap};
if(typeof module!=='undefined'){module.exports={flat,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
