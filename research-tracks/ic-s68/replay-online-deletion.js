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

function online(p,q,stats){let I=inv(q,p),E=Array(q).fill(null),par,sz,pot,g,C,out=[[p,0]];
function reset(){par=Array.from({length:p},(_,i)=>i);sz=par.map(()=>1);pot=par.map(()=>0);g=0;C=p;stats.resets++;stats.vertexInit+=p}
function find(u){let x=0;while(par[u]!==u){x+=pot[u];u=par[u];stats.parentSteps++}return [u,x]}
function add([u,v,w]){stats.insertions++;let [a,x]=find(u),[b,y]=find(v);if(a===b){g=gcd(g,w+x-y);return}let t=w+x-y;if(sz[a]<sz[b]){[a,b]=[b,a];t=-t}par[b]=a;pot[b]=t;sz[a]+=sz[b];C--}
reset();for(let n=0;n<p*q;n++){let c=n%q,z=Math.floor(n/q)+1,u=c*I%p;if(E[c]){stats.deletions++;E[c]=null;reset();for(let e of E){stats.slotScans++;if(e)add(e)}}let e=[u,(u+z)%p,Math.floor((u+z)/p)];E[c]=e;add(e);out.push([C,g])}return out}
function run(){let cases=[],total={pairs:0,states:0,off:{insertions:0,parentSteps:0},on:{insertions:0,parentSteps:0,resets:0,vertexInit:0,deletions:0,slotScans:0}};for(let p=1;p<=24;p++)for(let q=p;q<=32;q++)if(gcd(p,q)===1){let off={insertions:0,parentSteps:0},on={insertions:0,parentSteps:0,resets:0,vertexInit:0,deletions:0,slotScans:0},A=offline(p,q,off),B=online(p,q,on);for(let n=0;n<A.length;n++)if(A[n].join()!=B[n].join())throw Error(JSON.stringify({p,q,n,A:A[n],B:B[n]}));total.pairs++;total.states+=A.length;for(let k in off)total.off[k]+=off[k];for(let k in on)total.on[k]+=on[k];if([[3,4],[11,13],[23,29],[1,32]].some(([a,b])=>a===p&&b===q))cases.push({p,q,states:A.length,off,on})}return {total,cases}}
console.log(JSON.stringify(run(),null,2));
