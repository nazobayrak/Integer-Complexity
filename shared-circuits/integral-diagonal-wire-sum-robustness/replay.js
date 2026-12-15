// node replay.js
const got=(function replay(){
let supports=0,full=0,caps=0,edits=0;
const field=5, mod=x=>((x%field)+field)%field;
for(const [q,k] of [[2,3],[3,3],[4,3],[2,4],[3,4]]){
 const rows=[];function tuples(a){if(a.length===k){rows.push(a);return;}for(let i=0;i<q;i++)tuples([...a,i]);}tuples([]);
 const diag=a=>a.every(x=>x===a[0]);
 function test(ids){
  const zE=new Map(ids.map((j,i)=>[j,diag(rows[j])?1:i%2?-1:1]));
  const B=new Set(ids.map(j=>rows[j][0]));
  for(let j=0;j<rows.length;j++){
   const a=rows[j];if(a.some(x=>B.has(x)))continue;
   const Y=+diag(a),G=field*((j%3)-1),Z=Y-G-(zE.get(j)??0);
   if(mod(Z)!==Y)throw Error('restriction');full++;
  }
  if(q-B.size<q-ids.length)throw Error('count');supports++;
 }
 for(let a=0;a<rows.length;a++){test([a]);for(let b=0;b<a;b++)test([b,a]);}
 for(let e=0;e<q;e++)for(let s=1;s<=q+1;s++){
  const mass=q-e, chunks=[];
  for(let r=0;r<mass;r++)(chunks[r%s]??=[]).push(r);
  if(Math.max(...chunks.map(x=>x.length))!==Math.ceil(mass/s))throw Error('balanced');
  const concentrated=Array(Math.min(s,mass)-1).fill(1).concat(Math.max(1,mass-s+1));
  if(concentrated.reduce((a,x)=>a+x,0)!==mass||concentrated.reduce((a,x)=>a*x,1)!==Math.max(1,mass-s+1))throw Error('concentrated');
  for(const t of rows){const remaining=chunks.filter(c=>c.includes(t[0])).length*+diag(t);
   const L=+(diag(t)&&t[0]>=mass);
   if(remaining+L!==+diag(t))throw Error('tight');edits++;}
  caps++;
 }
}
return {supports,full,caps,edits};
})();
if(JSON.stringify(got)!=="{\"supports\":5951,\"full\":48722,\"caps\":56,\"edits\":2720}")throw Error('counter mismatch');
console.log(JSON.stringify(got));
