'use strict';
const N=3n**200n-2n**200n,B=608;
function digit(x){let s=0;while(x){s+=Number(x%3n);x/=3n;}return s;}
const rows=[],counts={raw:0,parity:0,EE:0,EO:0,OE:0,OO:0}, maxima={EE:0,EO:0,OE:0,OO:0};
function go(a,l){
 if(a.length===7){
  if(l)return;
  for(let j=0;j<7;j++){
   counts.raw++;
   if(a.slice(1,5).some(x=>!x))continue;
   const oddW=(!a[5])!==(!a[6]);
   if(!a[0]&&oddW)continue;
   const type=(a[5]?'E':'O')+(a[6]?'E':'O');
   counts.parity++;counts[type]++;
   const c=a.map((x,i)=>2n**BigInt(x)*(j===i?5n:1n));
   let mass=0;
   for(let m=0;m<16;m++){
    let p=1n;
    for(let i=1;i<=4;i++)if(m>>(i-1)&1)p*=c[i];
    mass+=digit(p)+digit(p*c[0]*c[5])+digit(p*c[0]*c[6]);
   }
   maxima[type]=Math.max(maxima[type],mass);
   rows.push({id:'S65-N1-u'+a.join('.')+'-five'+j,type,c:c.map(String),mass});
  }return;
 }
 for(let i=0;i<=l;i++)go([...a,i],l-i);
}
go([],6);
const targetDigits=digit(N),max=Math.max(...rows.map(r=>r.mass));
if(targetDigits!==291||counts.raw!==6468||counts.parity!==126||max!==257||rows.some(r=>r.mass>=targetDigits))throw Error('census mismatch');
console.log(JSON.stringify({budget:Math.floor((B-22)/3),targetDigits,counts,maxima,max,rows}));
