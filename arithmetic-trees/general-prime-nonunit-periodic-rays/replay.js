"use strict";
const ok=x=>{if(!x)throw Error("mismatch")};
const vp=(x,p)=>{let v=0;while(x%p===0){x/=p;v++}return v};
function orbit(a,m){const F=[],seen=new Map();let x=1%m;
 while(!seen.has(x)){seen.set(x,F.length);F.push(x);x=x*a%m}
 return {F,L:seen.get(x),period:F.length-seen.get(x)};
}
function compressed(A,m,R,B,p){
 let classes=0,loop=0,max=-1;
 const F=A.map(([a,c])=>[c,vp(a,p),orbit(a,m)]);
 function visit(i,x,c,h,C){
  if(c>B)return;
  if(i===F.length){
   classes++;if(x!==R)return;
   const D=new Int32Array(B-c+1);
   for(let b=1;b<D.length;b++)for(const [w,v] of C)if(w<=b){D[b]=Math.max(D[b],v+D[b-w]);loop++}
   max=Math.max(max,h+D.at(-1));return;
  }
  const [w,v,{F:Y,L,period}]=F[i];for(let j=0;j<Y.length;j++)visit(i+1,x*Y[j]%m,c+w*j,h+v*j,j<L?C:[...C,[period*w,period*v]]);
 }
 visit(0,1%m,0,0,[]);return {max,classes,loop};
}
function direct(A,m,R,B,p){
 let count=0,max=-1;
 function visit(i,x,c,h){if(i===A.length){count++;if(x===R)max=Math.max(max,h);return;}
  const [a,w]=A[i],v=vp(a,p);for(let j=0;j*w+c<=B;j++,x=x*a%m)visit(i+1,x,c+w*j,h+v*j);
 }visit(0,1%m,0,0);return {max,count};
}
let seed=64251;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
let cls=0,dp=0,n=0,e=0,unstable=0;
for(let i=0;i<540;i++){
 const m=2+rnd(24),R=rnd(m),B=4+rnd(23),p=[2,3,5,7][i%4],A=Array.from({length:2+rnd(3)},()=>[2+rnd(55),1+rnd(5)]);
 if(A.some(([a])=>orbit(a,m).L>0))unstable++;
 const f=compressed(A,m,R,B,p),slow=direct(A,m,R,B,p);
 ok(f.max===slow.max);cls+=f.classes;dp+=f.loop;n+=slow.count;if(f.max>=0)e++;
}
for(let W=0;W<=60;W++){
 const z=compressed([[6,1],[3,2],[5,1]],8,3,W,3);
 const q=Math.floor(W/2);
 ok(z.max===(q===0?-1:q-(q%2===0?1:0)));
}
console.log(JSON.stringify({cases:540,nonunitMenus:unstable,feasible:e,classes:cls,dpUpdates:dp,directCountVectors:n}));
