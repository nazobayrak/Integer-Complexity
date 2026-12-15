"use strict";
const assert=(v,s)=>{if(!v)throw Error(s||'assert');};
const cmp=(a,b)=>a.x-b.x;
function join(A,B,H,walk,K,sorted=false){
 if(!sorted){A=[...A].sort(cmp);B=[...B].sort(cmp);}
 for(const S of [A,B])assert(S.every((q,i)=>!i||q.x>S[i-1].x&&q.y<S[i-1].y),'antichain');
 const p=Int32Array.from({length:B.length+1},(_,i)=>i),size=new Int32Array(p.length).fill(1);
 const find=x=>{while(x!==p[x]){p[x]=p[p[x]];x=p[x];}return x;};
 const pref=[0];for(const b of B)pref.push(pref.at(-1)+b.n);
 const all=[];let low=B.length,high=B.length,c=0,r=0;
 const first=(f)=>{let a=0,z=B.length;while(a<z){const i=(a+z)>>>1;K.probes++;if(f(B[i]))a=i+1;else z=i;}return a;};
 for(const a of A){
  const X=H[0]-a.x,Y=H[1]-a.y;
  if(walk){
   while(high){K.probes++;if(B[high-1].x<=X)break;high--;}
   while(low){K.probes++;if(B[low-1].y>Y)break;low--;}
  }else{
   low=first(b=>b.y>Y);high=first(b=>b.x<=X);
  }
  if(low<high){
   all.push([a.x,a.y,low,high]);
   c+=a.n*(pref[high]-pref[low]);
   let u=find(low),v=find(high);if(u!==v){if(size[u]<size[v])[u,v]=[v,u];p[v]=u;size[u]+=size[v];r++;}
  }
 }
 return {all,c,r};
}
const grouped=(X)=>{const H=new Map();for(const x of X){
 const k=x.e+'@'+x.v;if(!H.has(k))H.set(k,new Map());const A=H.get(k),q=x.x+','+x.y;
 if(!A.has(q))A.set(q,{x:x.x,y:x.y,n:0,e:x.e,v:x.v});
 A.get(q).n++;
}
return [...H.values()].map(s=>[...s.values()].sort(cmp));};
function blocks(L,R,H,t,prod){
 const rmap=new Map(R.map(X=>[X[0].e+'@'+X[0].v,X]));
 return L.flatMap(A=>{const {e,v}=A[0];if(prod&&t%v!==0n)return [];
 const B=rmap.get(e+'@'+(prod?t/v:t-v));return B?[[A,B,[H[0]-e,H[1]]]]:[];
 });
}
const makes=(P,k,e=1)=>P.map(([x,y])=>({x,y,e,v:(3n**BigInt(e)+3n**BigInt(x))*(1n+BigInt(k)*3n**BigInt(y))}));
const F=[[1,3],[2,2],[3,1],[0,0]],s=makes(F,1),controls=[];
for(const prod of [false,true])for(const t of (prod?[64,960,1344,14400,20160,1]:[16,128,176,240,288,1])){
 const Q=blocks(grouped(s),grouped(s),[5,4],BigInt(t),prod),K={probes:0},L={probes:0};
 let c=0,r=0;for(const [A,B,H] of Q){const x=join(A,B,H,true,K,true),y=join(A,B,H,false,L,true);assert(JSON.stringify(x)===JSON.stringify(y));c+=x.c;r+=x.r;}
 const brute=s.flatMap(a=>s.filter(b=>a.x+b.x<=4&&a.y+b.y<=4&&(prod?a.v*b.v:a.v+b.v)===BigInt(t)));
 assert(c===brute.length);controls.push({prod,t,c,r});
}
// Actual expressions 3^x*3^y at exact local value 3^k; repeated physical provenance is intentional.
let seed=97103;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>10)%n;
const fixtures=[];
for(let j=0;j<48;j++){
 const k=200+rnd(191),l=200+rnd(191),e=rnd(5);
 const M=(n,a)=>Array.from({length:n+1},(_,x)=>({x,y:n-x,e,v:BigInt(a)*3n**BigInt(n)})).filter(()=>rnd(9)>0).flatMap(p=>rnd(11)===0?[p,p]:[p]);
 const rawA=M(k,1),rawB=M(l,2),h=[e+Math.floor((k+l)*0.69)+rnd(30),Math.floor((k+l)*0.66)+rnd(31)];
 fixtures.push({rawA,rawB,h,t:2n*3n**BigInt(k+l)});
}
function run(walk){
 const start=Date.now(),Q=fixtures.map(f=>blocks(grouped(f.rawA),grouped(f.rawB),f.h,f.t,true)),setup=Date.now()-start;const K={probes:0};
 const out=Q.map(X=>{
  assert(X.length===1);
  const [A,B,H]=X[0];return join(A,B,H,walk,K,true);
 });
 return {out,K,setup,ms:Date.now()-start-setup,shape:Q.map(a=>[a[0][0].length,a[0][1].length])};
}
const a=run(false),b=run(true);assert(JSON.stringify(a.out)===JSON.stringify(b.out));
const stats=[];
if((typeof process!=='undefined'&&process.argv.includes('--timing'))||typeof BENCH!=='undefined'){
 for(let i=0;i<9;i++){
  let a,b;if(i%2){b=run(true);a=run(false);}else{a=run(false);b=run(true);}
  assert(JSON.stringify(a.out)===JSON.stringify(b.out));
  stats.push([a.setup,a.ms,b.setup,b.ms]);
 }
 console.log(JSON.stringify({stats},null,2));
}else console.log(JSON.stringify({controls,benchmarks:a.out.map(({all,c,r},i)=>({i,shape:a.shape[i],matchedIntervals:all.length,c,r})),baselineProbes:a.K.probes,sweepProbes:b.K.probes,sumWitnesses:a.out.reduce((v,x)=>v+x.c,0),maxEndpoints:Math.max(...a.shape.map(x=>x[1]+1))},null,2));
