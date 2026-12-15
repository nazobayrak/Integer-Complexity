"use strict";
const assert=require("node:assert/strict");
const q=37,n=9, old=[0,9,0,2,9,2];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fraction=(a,b)=>{if(!b)return "infinity";const g=gcd(a,b);return (a/g)+"/"+(b/g);};
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function candidates(k){
 const out=[];
 function rec(s,lo){if(s.length===k){out.push(s);return}for(let a=lo;a<=Math.floor((q-1)/3);a++){const t=[...s,a];if(t.every(x=>t.every(y=>t.every(z=>(x===y&&y===z)||(x+y+z)%3||!t.includes((x+y+z)/3)))))rec(t,a+1);}}
 rec([],0);
 return out.filter(a=>a[0]===0);
}
function hist(S){
 const m=x=>(x%q+q)%q, H=Array.from({length:S.length+1},()=>new Uint16Array(q**3));
 for(const a of S)for(const b of S)for(const c of S){
  const u=n*(a+b+c),v=(-n-1)*a-n*b+(3*n+1)*c,w=(n+1)*a+(-3*n-1)*b+n*c;
  for(const x of S)for(const y of S)for(const z of S){
   const j=(m(3*n*x-u)*q+m(n*y-v))*q+m(-n*z-w), s=new Set([a,b,c,x,y,z]).size;
   H[s][j]++;
  }
 }
 assert.equal(H[1][0],S.length);
 for(let sz=2;sz<H.length;sz++)assert.equal(H[sz][0],0);
 return H;
}
let coverStates=0;
function cover(m,k,w){
 if(m<k)return 0;
 const T=Array.from({length:1<<m},(_,i)=>i).filter(v=>pop(v)===k);
 const M=(1<<T.length)-1;
 let D=Array(M+1).fill(1e6);D[0]=0;
 for(let f=1;f<(1<<m);f++)if(pop(f)>=2&&pop(f)<=k){
  const z=T.reduce((h,v,i)=>h|((v&f)===f?1<<i:0),0);
  const E=D.slice();
  for(let a=0;a<=M;a++){E[a|z]=Math.min(E[a|z],D[a]+w[pop(f)]);coverStates++;}
  D=E;
 }
 return D[M];
}
const H5=candidates(5).map(hist),H4=hist([0,1,6,7]),spec=[
 {m:4,k:2,w:[0,3,1,0,0,0],need:6},
 {m:4,k:3,w:[0,3,2,1,0,0],need:4},
 {m:5,k:2,w:[0,4,1,0,0,0],need:10},
 {m:5,k:3,w:[0,4,2,1,0,0],need:8},
 {m:5,k:4,w:[0,3,2,2,1,0],need:4},
];
const rep=[];
for(const {m,k,w,need} of spec){
 const obstruction=[];
 for(let d=0;d<=m;d++){const v=d*w[1]+cover(m-d,k,w);assert.ok(v>=need);obstruction.push(v);}
 assert.equal(Math.min(...obstruction),need);
 const H=m===5?H5:[H4],P=m===5?old:[1],W=P.reduce((a,b)=>a+b,0),profiles=new Map();
 let max=0,wit=-1,totalActive=0,newActive=0;
 for(let j=1;j<q**3;j++){
  const z=H.map(h=>h.reduce((s,V,sz)=>s+(sz>=2?w[sz]*V[j]:0),0));
  if(H.some(h=>h.some(V=>V[j]>0)))totalActive++;
  if(z.some(x=>x))newActive++;
  const v=z.reduce((a,b,i)=>a+b*P[i],0);
  if(v>max){max=v;wit=j;}
  profiles.set(z.join(","),z);
 }
 let best={num:max,den:W,P}; 
 if(m===5){
  // A finite exact search over small rational mixture weights; no optimum claim outside this grid.
  let V=[...profiles.values()].filter(z=>z.some(x=>x));
  V=V.filter((z,i)=>!V.some((y,j)=>i!==j&&z.every((x,k)=>x<=y[k])));
  function search(z,total=0){
   if(z.length===H.length){
    if(!total)return;
    let v=0;
    for(const f of V){v=Math.max(v,f.reduce((s,x,i)=>s+x*z[i],0));if(v*best.den>=best.num*total)return;}
    best={num:v,den:total,P:z};return;
   }
   for(let w=0;w<=10-total;w++)search([...z,w],total+w);
  }
  search([]);
  assert.equal(Math.max(...[...profiles.values()].map(z=>z.reduce((a,b,i)=>a+b*best.P[i],0))),best.num);
 }
 rep.push({m,k,obstruction,diagonalCoefficient:m*w[1],totalActive,newActive,oldMixture:P,oldCoefficient:fraction(max,W),oldWitness:wit,oldOffDiagonalThreshold:fraction(need*W,max),bestMixture:best.P,bestCoefficient:fraction(best.num,best.den),bestOffDiagonalThreshold:fraction(need*best.den,best.num)});
}
console.log(JSON.stringify({coverStates,rep},null,2));
