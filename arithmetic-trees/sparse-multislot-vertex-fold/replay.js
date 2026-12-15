// Run with node replay.js. All gains evaluated exactly with BigInt.
const checked = (function replay() {
const gcd=(x,y)=>{while(y){[x,y]=[y,x%y];}return x;};
const max=(a,b)=>a>b?a:b;
const L=i=>({i}), C=c=>({c:BigInt(c)}), A=(l,r)=>({o:'+',l,r}), P=(l,r)=>({o:'*',l,r});
let counts={cases:0,checkedAllocations:0,vertices:0,densePositions:0,smallEntries:0,collisions:0,peakRoot:0};
function evalAt(t,e){if(t.i!==undefined)return 3n**BigInt(e[t.i]);if(t.c!==undefined)return t.c;const a=evalAt(t.l,e),b=evalAt(t.r,e);return t.o==='+'?a+b:a*b;}
function fold(t,e,enabled,q){
 counts.densePositions+=e.length;
 if(t.c!==undefined)return {v:t.c,s:1n,m:new Map()};
 if(t.i!==undefined){const v=3n**BigInt(e[t.i]);return {v,s:1n,m:new Map(enabled[t.i]&&q>1n?[[t.i,[v*(q-1n),1n]]]:[])};}
 let a=fold(t.l,e,enabled,q),b=fold(t.r,e,enabled,q);if(a.m.size<b.m.size)[a,b]=[b,a];
 const mult=t.o==='*', scale=mult?a.s*b.v:a.s;
 for(const [i,[n,d]] of b.m){
  counts.smallEntries++;
  const db=b.s*n/d;
  const old=a.m.get(i);
  if(old&&a.s*old[0]%old[1])throw Error('nonintegral gain');
  if(b.s*n%d)throw Error('nonintegral gain');
  const da=old?a.s*old[0]/old[1]:0n;if(old)counts.collisions++;
  const dd=mult?(da*b.v+db*a.v+da*db):da+db;
  const g=gcd(dd,scale);a.m.set(i,[dd/g,scale/g]);
 }
 return {v:mult?a.v*b.v:a.v+b.v,s:scale,m:a.m};
}
let seed=229;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>7)%n;};
function tree(size,k){if(size===1)return rnd(5)?L(rnd(k)):C(1+rnd(8));let x=1+rnd(size-1);return (rnd(2)?P:A)(tree(x,k),tree(size-x,k));}
for(let trial=0;trial<360;trial++){
 const k=2+rnd(11),e=Array.from({length:k},()=>rnd(6)),enabled=e.map(()=>rnd(4)>0),p=1+rnd(3),T=rnd(5);
 const t=trial<12?A(P(A(L(0),L(1)),A(L(0),L(1))),P(L(0),L(1))):tree(4+rnd(48),k);
 const q=3n**BigInt(p*T), f=fold(t,e,enabled,q);
 if(f.v!==evalAt(t,e))throw Error('baseline');
 let b=f.v;
 for(let i=0;i<k;i++){
   const w=e.slice();if(enabled[i])w[i]+=p*T;
   const dd=evalAt(t,w)-f.v, pair=f.m.get(i);
   if(pair&&f.s*pair[0]%pair[1])throw Error('nonintegral root gain');
   if(dd!==(pair?f.s*pair[0]/pair[1]:0n))throw Error('vertex '+trial+' '+i);
   b=max(b,f.v+dd);counts.vertices++;
 }
 let a=0n;
 if(trial<72){function dfs(i,spare,w){if(i===k){a=max(a,evalAt(t,w));counts.checkedAllocations++;return;}
 for(let t=0;t<=(enabled[i]?spare:0);t++)dfs(i+1,spare-t,[...w,e[i]+p*t]);}
 dfs(0,T,[]);if(a!==b)throw Error('simplex '+trial);}
 counts.peakRoot=Math.max(counts.peakRoot,f.m.size);counts.cases++;
}
return counts;
})();
if(JSON.stringify(checked)!==JSON.stringify({"cases":360,"checkedAllocations":5653,"vertices":2611,"densePositions":136921,"smallEntries":5990,"collisions":3303,"peakRoot":11}))throw Error('audit count mismatch');
console.log(JSON.stringify(checked));
