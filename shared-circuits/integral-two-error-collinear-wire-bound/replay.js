console.log(JSON.stringify((()=>{
const W=[[1,1,1],[-2,-1,4],[2,-4,1]],rng=n=>[...Array(n).keys()], mod=(x,p)=>(x%p+p)%p;
const digits=(x,q,n)=>Array.from({length:n},(_,i)=>Math.floor(x/q**i)%q);
const pack=(x,q)=>x.reduce((a,b,i)=>a+b*q**i,0);
function matrix(A,q,S){
 const I=rng(6).filter(i=>S>>i&1),J=rng(6).filter(i=>!(S>>i&1));
 const cols=q**J.length,rows=q**I.length,M=rng(rows).map(()=>new Int32Array(cols));
 for(let j=0;j<q**3;j++){const x=digits(j,q,3),v=[...x,...A.map(row=>mod(row.reduce((n,a,i)=>n+a*x[i],0),q))];M[pack(I.map(i=>v[i]),q)][pack(J.map(i=>v[i]),q)]=1;}
 return M;
}
function blocks(M){
 const groups=new Map();
 for(const [i,r] of M.entries()){
  const z=[];for(let j=0;j<r.length;j++)if(r[j])z.push(j);
  if(!z.length)continue;
  const k=z.join();if(!groups.has(k))groups.set(k,[[],z]);
  groups.get(k)[0].push(i);
 }
 return [...groups.values()];
}
function rank(A,p){
 const U=A.map(r=>Array.from(r,x=>mod(x,p))),n=A.length,m=A[0].length;let q=0;
 for(let j=0;j<m&&q<n;j++){
  let a=q;while(a<n&&!U[a][j])a++;if(a===n)continue;
  [U[q],U[a]]=[U[a],U[q]];let inv=1;while(inv*U[q][j]%p!==1)inv++;
  for(let i=q+1;i<n;i++)if(U[i][j]){
   let c=inv*U[i][j]%p;for(let k=j;k<m;k++)U[i][k]=mod(U[i][k]-c*U[q][k],p);
  }q++;
 }return q;
}
let tested=0,tight=0,report=[];
for(const q of [2,3,5])for(const S of [3,7,11,25,35,56]){
 const M=matrix(W,q,S),b=blocks(M),R=b.length,ab=b[0][0].length*b[0][1].length;
 if(!b.every(([x,y])=>x.length===b[0][0].length&&y.length===b[0][1].length))throw Error("uneven blocks");
 const pairs=new Set(b.flatMap(([x,y])=>y));if(pairs.size!==b.reduce((a,[x,y])=>a+y.length,0))throw Error("overlap");
 for(const p of [2,3,5])for(let k=0;k<7;k++){
  const Z=M.map(row=>row.slice());let count=0;
  if(k<4){const t=Math.min(k,R);for(const [x,y] of b.slice(0,t))for(const i of x)for(const j of y){Z[i][j]-=1;count++;}}
  else for(let i=0;i<Z.length;i++)for(let j=0;j<Z[i].length;j++)if((19*i+7*j+k)%29===0){Z[i][j]+=k%2?-1:1;count++;}
  for(let i=0;i<Z.length;i++)for(let j=0;j<Z[i].length;j++)if((5*i+3*j+k)%41===0)Z[i][j]+=p;
  let r=rank(Z,p),lim=Math.max(0,R-Math.floor(count/ab));
  if(r<lim)throw Error("bound violated");
  if(k<4){if(r!==lim)throw Error("erasure not tight");tight++;}
  tested++;
 }
 if(q===5&&S===7)report.push({q,S,R,ab});
}
return {tested,tight,report};
})()));
