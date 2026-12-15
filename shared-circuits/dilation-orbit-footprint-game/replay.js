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

const boxes=[...candidates(5),[0,1,6,7]], columns=q**3, m=x=>(x%q+q)%q;
function spec(k,s){
 return k===4?(s===4?{w:[0,1,1,1,1,0],T:1,L:4}:{w:[0,3,2,2,1,0],T:4,L:4})
  :k===3?(s===4?{w:[0,3,2,1,0,0],T:4,L:8}:{w:[0,4,2,1,0,0],T:8,L:8})
  :s===4?{w:[0,3,1,0,0,0],T:6,L:30}:{w:[0,4,1,0,0,0],T:10,L:30};
}
function apply(j,t){
 let a=Math.floor(j/(q*q)),b=Math.floor(j/q)%q,c=j%q;
 return (m(a*t)*q+m(b*t))*q+m(c*t);
}
function orbitVec(S,k){
 const H=hist(S),{w,T,L}=spec(k,S.length),v=new Uint32Array(columns);
 for(let j=1;j<columns;j++){
  const z=H.reduce((a,H,i)=>a+(i>=2?w[i]*H[j]:0),0)*L/T;if(!z)continue;
  for(let t=1;t<q;t++)v[apply(j,t)]+=z;
 }
 return {v,L,T,d:S.length*w[1]*L/T};
}
function data(k){
 const g=boxes.map(x=>orbitVec(x,k));
 const maxima=g.map(a=>Math.max(...a.v));
 const types=new Map();
 for(let j=1;j<columns;j++){
  const v=g.map(a=>a.v[j]),key=v.join(',');if(!types.has(key))types.set(key,{j,v});
 }
 let equal=g.slice(1,6).every(x=>g[0].v.every((v,i)=>v===x.v[i]));
 const distinct=Array.from(types.values());
 let skyline=distinct.filter(a=>!distinct.some(b=>a!==b&&a.v.every((x,i)=>x<=b.v[i])));
 return {k,g,maxima,equal,types:types.size,skyline};
}

for(const S of boxes){
 const H=hist(S);
 for(const t of [2,7,36]){
  const K=hist(S.map(x=>m(t*x)));
  for(let j=0;j<columns;j++)for(let sz=1;sz<=S.length;sz++)assert.equal(H[sz][j],K[sz][apply(j,t)]);
 }
}
const summary=[2,3,4].map(k=>{
 const {g,maxima,equal,types,skyline}=data(k);
 const expected={
  2:[[180,180,180,180,180,180,180]],
  3:[[207,207,207,207,207,207,192]],
  4:[[170,184,170,170,184,170,368],[336,336,336,336,336,336,240]],
 }[k];
 assert.deepEqual(skyline.map(x=>x.v),expected);
 for(const [,s] of [[k,4],[k,5]]){
  const {w,T}=spec(k,s);
  assert.equal(Math.min(...Array.from({length:s+1},(_,d)=>d*w[1]+cover(s-d,k,w))),T);
 }
 return {k,scale:g[0].L,diag:g.map(x=>x.d),maxima,types,skyline,checkedNonzeroSyndromes:columns-1};
});
const exactSupport=['6/1','3/2','441/863'];
assert.equal(fraction(144*147,128*336/2+83*240),'441/863');
assert.equal(128*336/2+83*240,128*170/2+83*368);
console.log(JSON.stringify({q,n,boxes,dilationSamples:[2,7,36],summary,coverStates,exactSupport},null,2));
