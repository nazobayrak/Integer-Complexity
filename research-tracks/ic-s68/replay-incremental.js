function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
function inv(q,p){if(p===1)return 0;let a=q,b=p,x=1,y=0;while(b){let k=Math.floor(a/b);[a,b]=[b,a-k*b];[x,y]=[y,x-k*y]}return (x%p+p)%p}
function offline(p,q,stats){
 const H=p*q+1, tree=Array.from({length:4*H},()=>[]), I=inv(q,p);
 function put(i,l,r,a,b,e){if(a>=r||b<=l)return;if(a<=l&&r<=b){tree[i].push(e);stats.insertions++;return}let m=(l+r)>>1;put(i*2,l,m,a,b,e);put(i*2+1,m,r,a,b,e)}
 for(let c=0;c<q;c++)for(let z=1;z<=p;z++){let u=c*I%p;put(1,0,H,c+(z-1)*q+1,Math.min(H,c+z*q+1),[u,(u+z)%p,Math.floor((u+z)/p)])}
 let par=Array.from({length:p},(_,i)=>i),sz=par.map(()=>1),pot=par.map(()=>0),hist=[],g=0,C=p,out=[];
 function find(u){let x=0;while(par[u]!==u){x+=pot[u];u=par[u];stats.parentSteps++}return [u,x]}
 function add([u,v,w]){let [a,x]=find(u),[b,y]=find(v);hist.push([g,C,-1]);if(a===b){g=gcd(g,w+x-y);return}let t=w+x-y;if(sz[a]<sz[b]){[a,b]=[b,a];t=-t}hist[hist.length-1]=[g,C,b,a,sz[a]];par[b]=a;pot[b]=t;sz[a]+=sz[b];C--}
 function rollback(h){while(hist.length>h){let [gg,cc,b,a,s]=hist.pop();g=gg;C=cc;if(b>=0){par[b]=b;pot[b]=0;sz[a]=s}}}
 function dfs(i,l,r){let h=hist.length;for(let e of tree[i])add(e);if(r-l===1)out[l]=[C,g];else{let m=(l+r)>>1;dfs(i*2,l,m);dfs(i*2+1,m,r)}rollback(h)}
 dfs(1,0,H);return out
}
function fresh(p,q,n,stats){let I=inv(q,p),k=Math.floor(n/q),h=n%q,A=Array.from({length:p},()=>[]);for(let [l,r,z] of [[0,h,k+1],[h,q,k]]){if(!z)continue;for(let c=l;c<Math.min(r,l+p);c++){let u=c*I%p,v=(u+z)%p,w=Math.floor((u+z)/p);A[u].push([v,w]);A[v].push([u,-w]);stats.freshEdges++}}
 let seen=new Map(),C=0,g=0;for(let u=0;u<p;u++){if(seen.has(u))continue;C++;seen.set(u,0);let st=[u];while(st.length){let a=st.pop();for(let [v,w] of A[a]){let t=seen.get(a)+w;if(!seen.has(v)){seen.set(v,t);st.push(v)}else g=gcd(g,t-seen.get(v))}}}return [C,g]
}
function replay(){let stats={pairs:0,prefixes:0,blocks:0,insertions:0,parentSteps:0,freshEdges:0,parallelCases:0,saturated:0},examples=[];for(let P=1;P<=24;P++)for(let Q=P;Q<=32;Q++){let d=gcd(P,Q),p=P/d,q=Q/d,L=p*q*d;let o=offline(p,q,stats);stats.pairs++;if(q>p)stats.parallelCases++;for(let N=0;N<=L+1;N++){stats.prefixes++;for(let r=0;r<d;r++){let n=Math.max(0,Math.floor((Math.min(N,L)+d-1-r)/d));let a=o[n],b=fresh(p,q,n,stats);stats.blocks++;if(a.join()!=b.join())throw Error(JSON.stringify({P,Q,N,r,a,b}));if(n===p*q){stats.saturated++;if(a.join()!==[p,1].join())throw Error('saturation')}}}if([[3,4],[23,29],[24,32]].some(([a,b])=>P===a&&Q===b))examples.push({P,Q,atL:o[p*q],before:o[p*q-1]})}return {stats,examples}}
console.log(JSON.stringify(replay()));