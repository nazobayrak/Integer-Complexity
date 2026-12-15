'use strict';
let cells=0,examples=0,boundary=0,degreeCells=0;
for(const [m,M,g] of [[8,32,5],[9,27,4],[16,64,5],[25,125,6]]){
 const a=[];let v=1;
 for(let i=0;i<m;i++){a.push(v);v=v*g%M;}
 if(v!==1||new Set(a).size!==m)throw Error('wrong order');
 for(let L=1;L<m;L++){
  let wraps=0;
  for(let i=0;i<=L;i++)for(let j=0;j<=L;j++)for(let k=0;k<=L;k++){
   const sum=i+j+k,z=(a[i]*a[j]*a[k])%M===a[L];
   if(z!==(sum===L||sum===L+m))throw Error('wrong budget fiber');
   if(z&&sum!==L)wraps++;
   cells++;
  }
  if((wraps===0)!==(2*L<m))throw Error('wrong threshold');
  if(2*L===m){if(wraps!==1)throw Error('wrong first wrap');boundary++;}
  examples++;
 }
}
for(let L=1;L<=5;L++){
 const n=3,m=(L+1)**n,opts=[];
 for(let i=0;i<m;i++){
  let a=i;const v=Array.from({length:n},()=>{const z=a%(L+1);a=Math.floor(a/(L+1));return z;});
  opts.push(v);
 }
 const cap=n*L/3;
 for(const a of opts)for(const b of opts){
  const c=a.map((x,i)=>L-x-b[i]);
  if(c.some(x=>x<0))continue;
  const totals=[a,b,c].map(x=>x.reduce((r,z)=>r+z,0));
  if(totals.every(x=>x<=cap)&&!totals.every(x=>x===cap))throw Error('balanced cap');
  degreeCells++;
 }
}

let cappedMod=0,cappedAccepted=0;
for(const [m,L] of [[4,3],[5,3],[6,4]]){
 const n=3,cap=n*L/3,opts=[];
 for(let i=0;i<(L+1)**n;i++){
  let a=i;const v=Array.from({length:n},()=>{const z=a%(L+1);a=Math.floor(a/(L+1));return z;});
  if(v.reduce((r,z)=>r+z,0)<=cap)opts.push(v);
 }
 for(const a of opts)for(const b of opts)for(const c of opts){
  const modOK=a.every((x,i)=>(x+b[i]+c[i])%m===L);
  const exact=a.every((x,i)=>x+b[i]+c[i]===L);
  if(modOK!==exact)throw Error('cap did not kill wrap');
  cappedMod++;if(exact)cappedAccepted++;
 }
}
console.log(JSON.stringify({cells,examples,boundary,degreeCells,cappedMod,cappedAccepted}));

