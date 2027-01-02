'use strict';
// Exact finite-field dual-coordinate quotient criterion. Product rows may
// merge; fixed rows remain independent.
const mod=(x,p)=>(x%p+p)%p,assert=(x,m)=>{if(!x)throw Error(m)};
function reduce(M,n,p){
 let A=M.map(r=>r.map(x=>mod(x,p))),m=A.length,k=0,Y=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>+(i===j)));
 for(let c=0;c<n;c++){let a=k;while(a<m&&!A[a][c])a++;if(a===m)continue;[A[k],A[a]]=[A[a],A[k]];[Y[k],Y[a]]=[Y[a],Y[k]];let u=1;while(mod(u*A[k][c],p)!==1)u++;
 for(let j=c;j<=n;j++)A[k][j]=mod(A[k][j]*u,p);for(let j=0;j<m;j++)Y[k][j]=mod(Y[k][j]*u,p);
 for(let i=k+1;i<m;i++){let f=A[i][c];if(!f)continue;for(let j=c;j<=n;j++)A[i][j]=mod(A[i][j]-f*A[k][j],p);for(let j=0;j<m;j++)Y[i][j]=mod(Y[i][j]-f*Y[k][j],p);}k++;}
 return{basis:Y.slice(k),b:A.slice(k).map(r=>r[n]),consistent:A.slice(k).every(r=>!r[n])};
}
function span(vectors,target,p){let a=vectors.map(r=>r.slice()),b=target.slice(),k=0;
 for(let j=0;j<b.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length){if(b[j])return false;continue;}[a[k],a[i]]=[a[i],a[k]];let u=1;while(mod(a[k][j]*u,p)!==1)u++;a[k]=a[k].map(x=>mod(x*u,p));let f=b[j];b=b.map((x,h)=>mod(x-f*a[k][h],p));for(let i=k+1;i<a.length;i++){let f=a[i][j];a[i]=a[i].map((x,h)=>mod(x-f*a[k][h],p));}k++;}return true;}
const dualVectors=(basis,edges,p)=>edges.map(([i,j])=>basis.map(y=>mod(y[i]-y[j],p)));
function merged(M,edges,p){let parent=M.map((_,i)=>i),root=i=>parent[i]===i?i:parent[i]=root(parent[i]);for(let[i,j]of edges)parent[root(i)]=root(j);let G=new Map;for(let i=0;i<M.length;i++){let k=root(i),v=G.get(k)??M[i].map(()=>0);G.set(k,v.map((x,j)=>mod(x+M[i][j],p)));}return[...G.values()];}
let seed=173004,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>4)%n;},tests=0,consistent=0,allEdgeDead=0,oneFamilyDead=0,permuted=0;
for(let p of [2,3,5])for(let trial=0;trial<600;trial++){let n=1+rand(4),m=3+rand(6),g=m-1-rand(2),M=Array.from({length:m},()=>Array.from({length:n+1},()=>rand(p))),D=reduce(M,n,p),E=[];for(let i=0;i<g;i++)for(let j=i+1;j<g;j++)if(rand(3))E.push([i,j]);let groups=Array.from({length:3},()=>[]);for(let e of E)groups[rand(3)].push(e);
 for(let mask=0;mask<8;mask++){let edges=groups.flatMap((x,i)=>mask>>i&1?x:[]),yes=span(dualVectors(D.basis,edges,p),D.b,p),actual=reduce(merged(M,edges,p),n,p).consistent;assert(yes===actual,'coarsening dual criterion');tests++;consistent+=+yes;if(mask===7&&!yes)allEdgeDead++;if([1,2,4].includes(mask)&&!yes)oneFamilyDead++;}
 let e=E.filter(()=>rand(2));let base=span(dualVectors(D.basis,e,p),D.b,p);assert(base===span(dualVectors(D.basis,e.slice().reverse(),p),D.b,p),'span ordering');permuted++;
}
// Each individual basis certificate has the eligible pair, but their joint
// constant coefficient is not in its span.
const J=[[0,1],[0,1]],D=reduce(J,1,3),jv=dualVectors(D.basis,[[0,1]],3);assert(D.b.every(Boolean)&&jv[0].every(Boolean)&&!span(jv,D.b,3),'joint obstruction');
const out={jointObstruction:true,tests,consistent,allEdgeDead,oneFamilyDead,permuted};if(typeof module!=='undefined'){module.exports={reduce,span,dualVectors,merged,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
