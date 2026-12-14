'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),{performance}=require('node:perf_hooks');
const source=fs.readFileSync(process.argv[2],'utf8'),cut=source.indexOf('function allSmallControl(');
assert(cut>0);
const prefix=source.slice(0,cut).replace('function less(x,k,den,num){', 'const thresholds=new Map;function exact1281(x,k){if(k<2)return true;if(!thresholds.has(k)){const p=pp(1000*k-1281);let lo=1n,hi=1n<<BigInt(Math.ceil(p.toString(2).length/3000));while(lo+1n<hi){const m=(lo+hi)/2n;if(m**3000n>p)hi=m;else lo=m;}thresholds.set(k,hi);}return x>=thresholds.get(k);}function less(x,k,den,num){if(den===1000&&num===1281)return exact1281(x,k);');
const {T,C,pp,less,inside12,cost12,upper228,rays,split3}=Function('require',prefix+';return {T,C,pp,less,inside12,cost12,upper228,rays,split3};')(require);
for(let k=2;k<=130;k++){
 const p=pp(1000*k-1281),h=1n<<BigInt(Math.ceil(p.toString(2).length/3000));
 let a=1n,b=h;while(a+1n<b){const m=(a+b)/2n;if(less(m,k,1000,1281))b=m;else a=m;}
 assert(a**3000n<=p&&b**3000n>p);
}
const start=performance.now(),sha=a=>crypto.createHash('sha256').update(JSON.stringify(a)).digest('hex');
const prs=[];
for(let n=2;n<=T;n++)if(prs.every(p=>p*p>n||n%p))prs.push(n);
const ps=prs.map(BigInt),P=ps.reduce((x,p)=>x*p,1n);
function gcd(x,y){while(y){const r=x%y;x=y;y=r;}return x;}
function merge(A,B){const f=new Map(A);for(const [p,k] of B)f.set(p,(f.get(p)||0)+k);return f;}
function factor0(n){
 let z=n;const f=new Map;
 for(let p=2n;p*p<=z;p=p===2n?3n:p+2n){
  let k=0;while(z%p===0n){z/=p;k++;}
  if(k)f.set(p,k);
 }
 if(z>1n)f.set(z,1);
 assert.equal([...f].reduce((q,[p,k])=>q*p**BigInt(k),1n),n);return f;
}
function divs(f){
 let R=[1n];
 for(const [p,k] of f)R=R.flatMap(x=>Array.from({length:k+1},(_,j)=>x*p**BigInt(j)));
 return R.sort((a,b)=>a<b?-1:a>b?1:0);
}
function dfsSmall(n,f){
 if(n<=BigInt(T))return C[Number(n)];
 if([...f].some(([p])=>p>BigInt(T)))return Infinity;
 const ds=divs(f), small=ds.filter(x=>x>1n&&x<=BigInt(T)), d=new Map([[1n,0]]);
 for(const q of ds.slice(1)){
  if(q<=BigInt(T)){d.set(q,C[Number(q)]);continue;}
  let c=Infinity;
  for(const a of small)if(q%a===0n)c=Math.min(c,C[Number(a)]+d.get(q/a));
  d.set(q,c);
 }
 return d.get(n);
}
function smooth(n,work){
 if(n<=BigInt(T))return C[Number(n)];
 for(let r=n;r>1n;){
  work.gcd++;
  const g=gcd(r,P);
  if(g===1n)return Infinity;
  r/=g;
 }
 let z=n;const f=new Map;
 for(const p of ps){
  if(z===1n)break;
  work.smallPrime++;let k=0;
  while(z%p===0n){z/=p;k++;}
  if(k)f.set(p,k);
 }
 assert.equal(z,1n);
 return dfsSmall(n,f);
}
const corpus=new Map, bases=new Map, from=n=>{if(!bases.has(n))bases.set(n,factor0(n));return bases.get(n);};
function add(n,f){
 if(!corpus.has(n)){assert.equal([...f].reduce((q,[p,e])=>q*p**BigInt(e),1n),n);corpus.set(n,f);}
}
function mk(x,y=1n,t=0){
 const n=x*y*pp(t);add(n,merge(merge(from(x),from(y)),t?[[3n,t]]:[]));
}
const core=[];
for(let j=8;j<=17;j++)for(const a of [1n,2n,4n])for(const d of [1n,2n,5n,7n]){
 const x=a*pp(j)+d;
 for(const t of [0,2])for(const y of [1n,2n,5n,7n,11n,13n])mk(x,y,t);
 if(d===1n||d===2n)core.push(x);
}
for(let j=0;j<core.length;j++)for(let i=0;i<=j;i++)for(const r of [0,2])mk(core[i],core[j],r);
for(let j=0;j<core.length-2;j++){const x=core[j],y=core[j+1],z=core[j+2];add(x*y*z,merge(merge(from(x),from(y)),from(z)));}
const ns=[...corpus.keys()].sort((a,b)=>a<b?-1:1);
const src=ns.map(n=>{const f=corpus.get(n),ds=divs(f);const [free,v3]=split3(n);let g=1;while(pp(g)<n**3n)g++;return {n,f,ds,free,v3,ts:[g,g+1,g+2]};});
const cap=src.reduce((a,z)=>z.free>a?z.free:a,1n);
const coeff=new Map();
function addCoeff(z,k){if(z<=cap&&less(z,k,1000,1281))coeff.set(z,Math.min(coeff.get(z)??Infinity,k));}
for(const [z,k] of rays)addCoeff(z,k);
for(let a=0;a<=2;a++)for(let b=0;a+b<=2;b++)for(let l=1;;l++){
 const z=2n**BigInt(a)*(1n+2n**BigInt(b)*pp(l));if(z>cap)break;
 addCoeff(z,2*(a+b)+3*l+1);
}
const coeffList=[...coeff].sort((a,b)=>a[0]<b[0]?-1:1);
const setupMs=performance.now()-start;
function recognized(x){return Number.isFinite(x[1])&&less(x[0],x[1],1000,1281)?x[1]:Infinity;}
function inverse(n,free,v3,work){
 let best=smooth(n,work);
 if(n<=BigInt(T))return best;
 for(const [z,k] of coeffList){
  if(z>free)break;
  work.ternaryFree++;
  if(free%z)continue;
  for(let j=0;j<=v3;j++){
   const w=z*pp(j),q=n/w;
   if(q<=BigInt(T))break;
   const h=k+3*j;work.groups++;
   best=Math.min(best,h+recognized([q,cost12(q)]));
   for(const a of [1n,2n])best=Math.min(best,h+Number(a)+recognized([q-a,cost12(q-a)]));
  }
 }
 return best;
}
const candidates=src.filter(z=>z.ts.some(t=>less(z.n,t,25,57)));
const reference=z=>upper228(z.n,n=>dfsSmall(n,z.f),z.ds);
function run(kind){
 const work={gcd:0,smallPrime:0,ternaryFree:0,groups:0,refDivisorOptions:0};
 const t=performance.now(),r=candidates.map(z=>{
  if(kind==='ref'){work.refDivisorOptions+=z.n>BigInt(T)?z.ds.length:0;return reference(z);}
  return inverse(z.n,z.free,z.v3,work);
 });
 return {r,ms:performance.now()-t,work};
}
const first=run('ref'), second=run('inverted');
assert.deepEqual(first.r,second.r);
const timing={ref:[],inverted:[]};
for(let j=0;j<9;j++)for(const k of j%2?['inverted','ref']:['ref','inverted']){
 const z=run(k);assert.deepEqual(first.r,z.r);timing[k].push(z.ms);
}
const restricted=new Map(candidates.map((z,i)=>[z.n,first.r[i]]));
let original=0,wider=0,positive12=0,positive228=0,checkedLowDP=0,checkedHighDP=0,threeTargets=0;
const reject12=[],reject228=[],insideIDs=[],plus=[],exactIDs=[];
for(const z of src){
 if(z.v3)threeTargets++;
 const q=cost12(z.n),v=restricted.get(z.n);
 for(const t of z.ts){
  const id=String(z.n)+':'+t;
  if(inside12(z.n,t)){original++;if(q>t)reject12.push(id);else positive12++;assert(less(z.n,t,25,57));}
  if(less(z.n,t,25,57)){
   assert(restricted.has(z.n));wider++;insideIDs.push(id);
   if(v>t)reject228.push(id);else {positive228++;exactIDs.push(id);}
  }
 }
}
const rset=new Set(reject228);
assert(reject12.every(id=>rset.has(id)));
const oset=new Set(reject12);for(const id of reject228)if(!oset.has(id))plus.push(id);
for(let n=2;n<C.length;n++){
 const q=BigInt(n),k=C[n];
 if(less(q,k,25,57)){
  const [free,v3]=split3(q);
  const v=inverse(q,free,v3,{gcd:0,smallPrime:0,ternaryFree:0,groups:0});
  assert.equal(k,v);
  checkedLowDP++;checkedHighDP+=+(n>T);
 }
}
const twoLarge=new Set;
for(const x of core.filter(x=>x>BigInt(T)))for(const y of core.filter(x=>x>BigInt(T))){
 const n=x*y,k=cost12(x)+cost12(y);if(Number.isFinite(k)&&less(n,k,25,57)){assert(restricted.get(n)<=k);twoLarge.add(n);}
}
const median=x=>x.slice().sort((a,b)=>a-b)[x.length>>>1];
console.log(JSON.stringify({node:process.version,sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),targetCount:src.length,threeTargets,trials:src.length*3,candidateTargets:candidates.length,coefficientCount:coeffList.length,original,wider,positive12,positive228,rejected12:reject12.length,rejected228:reject228.length,marginal:plus.length,checkedLowDP,checkedHighDP,twoLargeControls:twoLarge.size,hashes:{input:sha(src.map(q=>[String(q.n),q.ts])),inside:sha(insideIDs),reject12:sha(reject12),reject228:sha(reject228),marginal:sha(plus),accepted:sha(exactIDs),restrictedCosts:sha(first.r)},first:plus.slice(0,8),workReference:first.work,workInverted:second.work,timing:{setupMs,refMedian:median(timing.ref),invertedMedian:median(timing.inverted),runs:timing,rssKiB:process.resourceUsage().maxRSS}},null,2));
