'use strict';
const N=3n**200n-2n**200n;
function digit(x){let s=0;while(x){s+=Number(x%3n);x/=3n;}return s;}
const memo=new Map();
function H(a,u){
 const key=a+':'+u;if(memo.has(key))return memo.get(key);
 const out=new Map(), put=h=>out.set(h.join(','),h);
 if(a===0)put(Array.from({length:u+1},(_,i)=>+(i===u)));
 for(let i=0;i<a;i++)for(let j=0;j<=u;j++)
 for(const x of H(i,j))for(const y of H(a-1-i,u-j))
 put(Array.from({length:u+1},(_,k)=>(x[k]||0)+(y[k]||0)));
 for(let i=0;i<=a;i++)for(let j=0;j<=u;j++){
 if(i+j===0||i+j===a+u)continue;
 for(const x of H(i,j))for(const y of H(a-i,u-j)){
 const z=Array(u+1).fill(0);for(let k=0;k<x.length;k++)for(let l=0;l<y.length;l++)z[k+l]+=x[k]*y[l];put(z);
 }}
 const p=[...out.values()].sort((x,y)=>y.reduce((s,v)=>s+v,0)-x.reduce((s,v)=>s+v,0));
 const keep=[];for(const x of p)if(!keep.some(y=>(x[0]%2===y[0]%2)&&y.every((v,k)=>v>=x[k])))keep.push(x);
 memo.set(key,keep);return keep;
}
const rows=[[4,6,[],259],[5,6,[],285],[4,5,[5],259],[7,5,[],223],[8,5,[],237],[9,5,[],257],[10,5,[],269]];
const result=rows.map(([u,a,odd,expected])=>{
 let products=[1n];for(const p of odd)products=products.concat(products.map(x=>x*BigInt(p)));
 const w=Array.from({length:u+1},(_,i)=>Math.max(...products.map(x=>digit(x*2n**BigInt(i)))));
 const max=Math.max(...H(a+1,u).filter(h=>h[0]%2===1).map(h=>h.reduce((s,v,i)=>s+v*w[i],0)));
 if(max!==expected||max>=digit(N))throw Error('mismatch');
 return {id:'h1:a'+a+':2^'+u+':odd='+odd.join(','),max,w};
});
console.log(JSON.stringify({targetDigits:digit(N),result}));
