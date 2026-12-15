"use strict";
// S62: exact CRT arithmetic root, occurrence map, and capped unit minor.
const assert=(b,m)=>{if(!b)throw Error(m)};
const L=27,M=8829n,G=[328n,5671n],mod=(x,m)=>(x%m+m)%m;
const range=n=>Array.from({length:n},(_,i)=>i);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const menus=G.map(g=>{let v=1n,a=[];for(let e=0;e<L;e++){a.push(v);v=v*g%M}assert(v===1n&&new Set(a).size===L,"order");return a});
assert(G[0]%81n===4n&&G[0]%109n===1n&&G[1]%81n===1n&&G[1]%109n===3n,"CRT generators");
const target=new Map;
for(let u of range(L))for(let v of range(L)){let q=menus[0][u]*menus[1][v]%M;assert(!target.has(q),"output coordinates injective");target.set(q,u*L+v)}
const mats=[[[3,3],[3,12]],[[3,6],[3,9]]],caps=[60,61,100,139,229,Infinity];
const rank=(A,p)=>{A=A.map(r=>r.slice());let h=0;for(let j=0;j<(A[0]?.length||0)&&h<A.length;j++){let i=h;while(i<A.length&&!mod(A[i][j],p))i++;if(i===A.length)continue;[A[i],A[h]]=[A[h],A[i]];let inv=1;while(mod(inv*A[h][j],p)!==1)inv++;for(i=h+1;i<A.length;i++){let c=mod(A[i][j]*inv,p);if(c)for(let k=j;k<A[i].length;k++)A[i][k]=mod(A[i][k]-c*A[h][k],p)}h++}return h};
function tree(A,e){let leaves=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<A[i][j];k++)leaves.push(menus[i][e[j]]);function product(a,b){if(b-a===1)return leaves[a];let c=(a+b)>>1;return product(a,c)*product(c,b)}return product(0,leaves.length)}
let stats={arithmeticAssignments:0,capCases:0,rankChecks:0,minorEntries:0,rows:[]};
for(const [id,A] of mats.entries()){
 let d1=A.flat().reduce(gcd),d2=Math.abs(A[0][0]*A[1][1]-A[0][1]*A[1][0])/d1;
 let expected=L/gcd(L,d1)*L/gcd(L,d2),fiber=L*L/expected;
 let records=[];
 for(let x of range(L))for(let y of range(L)){
  let u=mod(A[0][0]*x+A[0][1]*y,L),v=mod(A[1][0]*x+A[1][1]*y,L),q=target.get(tree(A,[x,y])%M);
  assert(q===u*L+v,"arithmetic map");
  let cost=0,leaves=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++){leaves+=A[i][j];cost+=A[i][j]*([x,y][j]+1)}cost+=2*(leaves-1);assert(cost===61+6*x+15*y,"occurrence cost");
  records.push({x,y,q,cost});stats.arithmeticAssignments++;
 }
 for(const B of caps){
  let active=records.filter(r=>r.cost<=B),by=new Map;
  for(let r of active){if(!by.has(r.q))by.set(r.q,[]);by.get(r.q).push(r)}
  let cols=[...by.keys()].sort((a,b)=>a-b),witness=cols.map(q=>by.get(q)[0]),R=cols.length,N=active.length;
  assert(R<=N&&N<=fiber*R,"fiber count");
  if(B===Infinity)assert(R===expected&&N===L*L&&[...by.values()].every(a=>a.length===fiber),"Smith");
  let mat=active.map(r=>cols.map(q=>+(r.q===q)));
  for(let p of [2,3,5,37]){assert(rank(mat,p)===R,"field rank");stats.rankChecks++}
  // Explicitly verify every entry of a unit minor in the arithmetic relation.
  if(id===0&&B===139){
   let cert=range(9).flatMap(x=>range(3).map(y=>records.find(r=>r.x===x&&r.y===y)));
   assert(cert.length===27&&new Set(cert.map(r=>r.q)).size===27&&cert.every(r=>r.cost<=B),"full minor witnesses");
   for(let i=0;i<cert.length;i++)for(let j=0;j<cert.length;j++){let got=+(target.get(tree(A,[cert[i].x,cert[i].y])%M)===cert[j].q&&cert[i].cost<=B);assert(got===+(i===j),"minor");stats.minorEntries++}
   assert(R===expected&&N<L*L,"cap keeps rank but loses witnesses");
  }
  stats.rows.push({id,smith:[d1,d2],B:Number.isFinite(B)?B:"uncapped",N,R});stats.capCases++;
 }
}
console.log(JSON.stringify(stats,null,2));