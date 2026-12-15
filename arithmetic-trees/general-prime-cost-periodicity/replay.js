"use strict";
let seed=16103;
const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
const ok=x=>{if(!x)throw Error('mismatch')};
function prepare(menu){
 const [v,c]=menu.reduce((a,b)=>a[1]*b[0]<=b[1]*a[0]?a:b);
 const H=(v-1)*Math.max(...menu.map(x=>x[0]));
 let dp=[0],best=[0];
 for(let k=1;k<v;k++){
  const next=[];
  dp.forEach((a,z)=>{for(const [d,w] of menu){
    next[z+d]=Math.min(next[z+d]??Infinity,a+w);
  }});
  next.forEach((a,z)=>{best[z]=Math.min(best[z]??Infinity,a)});dp=next;
 }
 return {H,v,c,at(q){let out=Infinity;best.forEach((a,z)=>{
   out=Math.min(out,a+c*Math.max(0,Math.ceil((q-z)/v)));
 });return out}};
}
let checks=0,periods=0,marked=0;
for(let i=0;i<420;i++){
 const m=Array.from({length:2+rnd(5)},()=>[1+rnd(10),1+rnd(35)]);
 const u=prepare(m),Q=u.H+45,D=[0];if(u.v>1)marked++;
 for(let q=1;q<=Q;q++){
  D[q]=Math.min(...m.map(([d,w])=>w+D[Math.max(0,q-d)]));
  ok(u.at(q)===D[q]);checks++;
  if(q>=Math.max(1,u.H)&&q+u.v<=Q){
   ok(u.at(q+u.v)===D[q]+u.c);periods++;
  }
 }
}
const T=prepare([[3,5],[2,4],[1,3]]);
ok([1,2,3,4,5,6].map(q=>T.at(q)).join()==='3,4,5,8,9,10');
console.log(JSON.stringify({menus:420,nonunitPeriods:marked,checks,periods}));
