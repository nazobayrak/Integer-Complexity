'use strict';
function det(A){if(A.length===1)return A[0][0];return A[0].reduce((v,x,j)=>x?v+(j%2?-1:1)*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))):v,0);}
const perm=(n,f)=>{
 function run(a,u){if(a.length===n){f(a);return;}for(let i=0;i<n;i++)if(!(u>>i&1))run([...a,i],u|1<<i);}
 run([],0);
};
let smallMinors=0,absmax=0;
for(let n=1;n<=3;n++)perm(n,P=>{
 const patterns=new Map();
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const a=P.map((p,k)=>+(k<=i&&p<=j));patterns.set(a.join(''),a);
 }
 const L=[...patterns.values()];
 function check(a,start) {
   if(a.length===n){const d=det(a);if(Math.abs(d)>1)throw Error('unexpected small minor');absmax=Math.max(absmax,Math.abs(d));smallMinors++;return;}
   for(let i=start;i<L.length;i++)check([...a,L[i]],i+1);
 }
 check([],0);
});
const C=[[0,0],[1,3],[2,2],[3,1]],R=[[1,3],[2,2],[3,1],[3,3]];
const Q=45n;
const Y=C.map(([i,j])=>({y:1n+Q*BigInt(4-j),w:i+1}));
const N=Y.reduce((u,x)=>u*x.y,1n);
const X=R.map(([i,j],k)=>({x:N/(1n+Q*BigInt(4-j))+(k===0?Q:0n),w:5-i}));
const A=X.map(u=>Y.map(v=>+(u.w+v.w+1<=7&&u.x*v.y>=N&&u.x*v.y%Q===1n)));
const B=R.map(([i,j])=>C.map(([a,b])=>+(a<=i&&b<=j)));
if(JSON.stringify(A)!==JSON.stringify(B)||Math.abs(det(A))!==2)throw Error('lift failure');
const gray=A.map(r=>r.reduce((m,x,j)=>m|(x<<j),0));
function rank2(A){const g=[];for(let r of A){for(const b of g)r=Math.min(r,r^b);if(r){g.push(r);g.sort((a,b)=>b-a);}}return g.length;}
console.log(JSON.stringify({smallMinors,absmax,N:N.toString(),matrix:A,det:det(A),rankF2:rank2(gray)}));
