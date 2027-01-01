"use strict";

function sums(W){let s=[0];for(let w of W)s=s.concat(s.map(x=>x+w));return s}
const distinct=x=>new Set(x).size===x.length;
let stats=[];
for(let type=0;type<3;type++){let cases=0,pass=0,max=0,marked=0,violations=0;
 for(let t=2;t<=12;t++)for(let u=2;u<=12;u++)for(let v=1;v<=12;v++)for(let w=1;w<=12;w++){
  // t,u are nonatom root weights in the two anti2 factors for types0/1;
  // in type2 t is anti2 extra, u,w anti3 extras, v chain child.
  if(type===0){if(w<2||!distinct([0,w,w+v].flatMap(x=>[x,x+1])))continue}
  if(type===1){if(w<2||!distinct([0,1,1+v].flatMap(x=>[x,x+w])))continue}
  if(type===2){if(w<2||!distinct(sums([1,u,w])))continue}
  let H=new Map,D=new Map,vis=0;
  function block(base,len,high){for(let j=0;j<len;j++){let k=base+j;H.set(k,(H.get(k)||0)+1);vis++;if(j===0&&k>0||j===len-1&&high){D.set(k,(D.get(k)||0)+1);marked++;}}}
  if(type===0){for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k of [0,w,w+v])block(i*t+j*u+k,4,false)}
  else for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){let b=i*t+j*u+k*w;block(b,4,type===2||!(i&&j&&k));block(b+1+v,3,type===1?!(i&&j):!i)}
  let d=[...D.values()].reduce((a,b)=>a+b,0);if(vis!==(type===0?48:56)||d!==(type===0?11:type===1?28:27))throw Error("marked count");
  cases++;if([...D.keys()].some(k=>H.get(k)<2))continue;pass++;max=Math.max(max,H.size);if(H.size>vis-Math.ceil(d/2)||H.size>42)throw Error("overlap bound");
 }stats.push({type,cases,pass,max,marked});
}
if(stats.map(x=>[x.cases,x.pass,x.max,x.marked].join(",")).join(";")!=="14641,2009,37,161051;13310,2258,33,372680;11880,2042,33,320760")throw Error("count mismatch");console.log(stats);
