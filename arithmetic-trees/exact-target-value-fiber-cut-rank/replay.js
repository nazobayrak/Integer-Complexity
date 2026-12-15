"use strict";
const assert=(x,s)=>{if(!x)throw Error(s||'assert');};
const direct=(L,R,H,op,n)=>L.map(u=>R.map(v=>+(u.e===v.e&&u.x+v.x<=H[0]-u.e&&u.y+v.y<=H[1]&&op(u.w,v.w)===n)));
function rank(A,p){
 A=A.map(r=>r.slice());const m=A[0]?.length??0;let z=0;const mod=x=>(x%p+p)%p;
 for(let c=0;c<m&&z<A.length;c++){
  let i=z;while(i<A.length&&!A[i][c])i++;
  if(i===A.length)continue;[A[i],A[z]]=[A[z],A[i]];
  let inv=1;while(mod(inv*A[z][c])!==1)inv++;
  for(i=z+1;i<A.length;i++){const f=mod(A[i][c]*inv);if(!f)continue;for(let j=c;j<m;j++)A[i][j]=mod(A[i][j]-f*A[z][j]);}
  z++;
 }
 return z;
}
function graph(L,R,H,n,product){
 const groups=new Map(),gl=new Map();for(const p of R){const k=p.e+':'+p.w;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p);}
 for(const p of L){const k=p.e+':'+p.w;if(!gl.has(k))gl.set(k,[]);gl.get(k).push(p);}
 let r=0,count=0,blocks=0;
 for(const [k,A] of gl){
  const {e,w}=A[0];if(product&&n%w)continue;
  const w2=product?n/w:n-w,B=groups.get(e+':'+w2);
  if(!B)continue;
  blocks++;
  B.sort((a,b)=>a.x-b.x);for(let i=1;i<B.length;i++)assert(B[i-1].x<B[i].x&&B[i-1].y>B[i].y,'antichain');
  const P=Array.from({length:B.length+1},(_,i)=>i);const get=i=>P[i]===i?i:(P[i]=get(P[i]));
  for(const a of A){
   let l=0;while(l<B.length&&B[l].y>H[1]-a.y)l++;
   let b=B.length;while(b>0&&B[b-1].x>H[0]-e-a.x)b--;
   if(l>=b)continue;
   count+=b-l;const i=get(l),j=get(b);if(i!==j){P[j]=i;r++;}
  }
 }
 return {r,count,blocks};
}
const pairs=Array.from({length:25},(_,i)=>[Math.floor(i/5),i%5]);
const fixture=[[1,3],[2,2],[3,1],[0,0]];
const make=(E,Q,a,b)=>E.flatMap(e=>Q.map(([x,y])=>({e,x,y,w:(3**e+a*3**x)*(1+b*3**y)})));
const testData=[
 {id:'S67',L:make([1],fixture,1,1),R:make([1],fixture,1,1),H:[5,4]},
 {id:'full',L:make([0,1,2],pairs,1,1),R:make([0,1,2],pairs,1,1),H:[5,6]},
 {id:'asymmetric',L:make([0,1],pairs,1,2),R:make([0,1],pairs,2,1),H:[4,5]},
];
const result={};
for(const {id,L,R,H} of testData){
 const modes=[];
 for(const product of [false,true]){
  let checked=0,maxrank=0,assignments=0,blocks=0;
  const op=product?(x,y)=>x*y:(x,y)=>x+y,targets=new Set();
  for(const a of L)for(const b of R)if(a.e===b.e&&a.x+b.x<=H[0]-a.e&&a.y+b.y<=H[1])targets.add(op(a.w,b.w));
  targets.add(1);
  const values=[];
  for(const t of targets){
   const A=direct(L,R,H,op,t),expected=A.reduce((s,r)=>s+r.reduce((a,b)=>a+b,0),0);
   const Y=graph(L,R,H,t,product);
   assert(Y.count===expected,'assignment count');
   if(expected){
    for(const p of [2,3,37])assert(rank(A,p)===Y.r,'rank');
   }else assert(Y.r===0,'empty rank');
   assignments+=Y.count;maxrank=Math.max(maxrank,Y.r);checked++;blocks+=Y.blocks;
   if(id==='S67')values.push([t,Y.count,Y.r]);
  }
  modes.push({product,checked,maxrank,assignments,blocks,values});
 }
 result[id]=modes;
}
const S=make([1],fixture,1,1),G=direct(S,S,[5,4],()=>1,1);
assert(rank(G,2)===3&&rank(G,3)===4);
console.log(JSON.stringify({result,unconditionedS67:{rank2:rank(G,2),rank3:rank(G,3)}},null,2));
