'use strict';
const fs=require('node:fs'), crypto=require('node:crypto'),assert=require('node:assert/strict');
const [file,mode,loopsArg]=process.argv.slice(2), loops=Number(loopsArg||15);
assert(['base','project','memo'].includes(mode) && Number.isInteger(loops) && loops>0);
const HAVE=[27,64,125,128,243], USE=mode==='base'?HAVE:[125,128,243];
const H=202, M=45n, B=3n, pow=Array.from({length:H+1},(_,i)=>B**BigInt(i));
let t0=performance.now();
const raw=JSON.parse(fs.readFileSync(file,'utf8'));
function pack([co,s]){
 const child=s.map(pack);
 return {c:BigInt(co),child,k:co+'('+child.map(p=>p.k).sort().join(',')+')'};
}
const input=raw.map(r=>({...r,q:BigInt(r.q),nodes:r.nest.map(pack)}));
const setupMs=performance.now()-t0;
const sha=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
function make(){
 const spans=new Map,trees=new Map;
 const work={queries:0,convolutions:0,finitePairOps:0,expandedTrees:0,treeHits:0};
 function exps(m,c,min){
  const k=[m,c,min].join(':'); if(spans.has(k))return spans.get(k);
  const out=Array(m).fill(Infinity);
  for(let j=min;j<=H;j++){const r=Number(c*pow[j]%BigInt(m));if(out[r]>j)out[r]=j;}
  spans.set(k,out);return out;
 }
 function conv(a,b,m){
  work.convolutions++;const x=Array(m).fill(Infinity);
  for(let i=0;i<m;i++)if(Number.isFinite(a[i]))for(let j=0;j<m;j++)if(Number.isFinite(b[j])){
   work.finitePairOps++;let k=i*j%m;x[k]=Math.min(x[k],a[i]+b[j]);
  }return x;
 }
 function tree(t,m){
  let k;if(mode==='memo'){k=m+':'+t.k;if(trees.has(k)){work.treeHits++;return trees.get(k);}}
  work.expandedTrees++;
  let min=0;if(!t.child.length)while(min<=H&&1n+t.c*pow[min]<=M)min++;
  let h=exps(m,t.c,min);
  for(const x of t.child)h=conv(h,tree(x,m),m);
  h=[h.at(-1),...h.slice(0,-1)];
  if(mode==='memo')trees.set(k,h);return h;
 }
 function table(r,m){
  work.queries++;
  let d=Array(m).fill(Infinity);d[1]=0;
  for(const o of r.nodes)d=conv(d,tree(o,m),m);
  return d;
 }
 function run(check=false){
  const positives=[];
  for(const r of input){
   const got=USE.map(m=>table(r,m)[Number(r.q%BigInt(m))]<=r.room);
   assert.deepEqual(got,USE.map(m=>r.x[HAVE.indexOf(m)]));
   assert.equal(got.every(Boolean),r.x.every(Boolean));
   if(got.every(Boolean))positives.push([r.ordinal,r.pid,r.q.toString(),r.spent,r.room]);
  }
  if(check)for(const r of input)for(const [m,M] of [[27,243],[64,128]]){
   const small=table(r,m), large=table(r,M), projected=Array(m).fill(Infinity);
   for(let i=0;i<M;i++)projected[i%m]=Math.min(projected[i%m],large[i]);
   assert.deepEqual(projected,small);
  }
  return sha(positives);
 }
 return {work,run,capacity:()=>[...trees.values()].reduce((s,a)=>s+a.length,0),treeEntries:()=>trees.size};
}
const checked=make().run(true);
let last,cold=[],warm=[];
for(let j=0;j<loops;j++){
 if(global.gc)global.gc();
 t0=performance.now();const s=make();const d=s.run();cold.push(performance.now()-t0);
 assert.equal(d,checked);
 last={...s.work,treeEntries:s.treeEntries(),treeCapacity:s.capacity()};
 t0=performance.now();assert.equal(s.run(),checked);warm.push(performance.now()-t0);
}
const median=x=>x.sort((a,b)=>a-b)[Math.floor(x.length/2)];
console.log(JSON.stringify({mode,node:process.version,arch:process.arch,setupMs,coldMedianMs:median(cold),warmMedianMs:median(warm),peakRssKiB:process.resourceUsage().maxRSS,loops,assignments:input.length,placements:new Set(input.map(r=>r.pid)).size,matchedSha256:sha(raw),survivingAssignments:input.filter(r=>r.x.every(Boolean)).length,survivorSha256:checked,projectionMinimaChecked:2*input.length,work:last}));
