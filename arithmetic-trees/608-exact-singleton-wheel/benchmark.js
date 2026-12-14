'use strict';
// Benchmark a proof-preserving singleton candidate generator. See README.
const fs=require('node:fs'), crypto=require('node:crypto'), assert=require('node:assert/strict');
const vm=require('node:vm'), path=require('node:path');
const src=process.argv[2]||path.join(__dirname,'../608-mixed-parity-cofactor/replay.js');
const mode=process.argv[3]||'base', initial=fs.readFileSync(src,'utf8');
assert(['base','cap','wheel'].includes(mode));
assert.equal(crypto.createHash('sha256').update(initial).digest('hex'), '37752f5ff7744b45a2c31285c045b9837976288eafc5bd4b7c5c86620758ea59');
const setupStart=performance.now();
const start=initial.indexOf('const cot=new Map;'), end=initial.indexOf('function fair(row)');
assert(start>0&&end>start);
const ncode=
  'const cot=new Map; function singletonDiv(Q,c){return optimize(Q,c,cot,pow3,B);}\n';
const emit='console.log(JSON.stringify({censusBefore:survivors.length-10,covered:runs.length,cleared:runs.filter(x=>!x.counts.childJoint).length,runs}));';
assert(initial.endsWith(emit+'\n'));
const source=initial.slice(0,start)+ncode+initial.slice(end,-emit.length-1)+'finish(cot,{censusBefore:survivors.length-10,covered:runs.length,cleared:runs.filter(x=>!x.counts.childJoint).length,runs});';
const script=new vm.Script(source);
const setup=performance.now()-setupStart;
const primes=[5,7,11,13,17,19,23,31], bp=primes.map(BigInt);
const flags=new Map, Qmask=new Map;
let misses=0, hits=0, div=0, cuts=0, cap=0, parity=0, inner=0;
function optimize(Q,c,cot,pow3,B){
 const key=Q+':'+c;
 if(cot.has(key)){hits++;return cot.get(key);}
 misses++;
 const b=[], t=performance.now();
 if(mode!=='base'&&(Q&c&1n)){parity++;cot.set(key,b);inner+=performance.now()-t;return b;}
 let absent=0, mark;
 if(mode==='wheel'){
  if(!Qmask.has(Q)){
   let m=0;
   for(let i=0;i<bp.length;i++)if(Q%bp[i]!==0n)m|=1<<i;
   Qmask.set(Q,m);
  }
  absent=Qmask.get(Q);
  if(!flags.has(c)){
   const masks=new Uint8Array(1+Math.floor(B/3));
   for(let i=0;i<primes.length;i++){
    const p=primes[i];let u=Number(c%bp[i]);
    for(let j=0;j<masks.length;j++){
     if(u===p-1)masks[j]|=1<<i;
     u=u*3%p;
    }
   }
   flags.set(c,masks);
  }
  mark=flags.get(c);
 }
 for(let j=0;3*j<=B;j++){
  const x=1n+c*pow3[j];
  if(mode!=='base'&&x>Q){cap++;break;}
  if(x<=45n)continue;
  if(mode==='wheel'&&(absent&mark[j])){cuts++;continue;}
  div++; if(Q%x===0n)b.push(x);
 }
 cot.set(key,b);inner+=performance.now()-t;return b;
}
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const t0=performance.now();
script.runInContext(vm.createContext({optimize,finish(cot,data){
 const elapsed=performance.now()-t0;
 const candidates=[...cot].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>k+'='+v.join(',')).join('\n');
 process.stdout.write(JSON.stringify({mode,setup,elapsed,inner,peakRSSKiB:process.resourceUsage().maxRSS,hits,misses,div,cuts,cap,parity,flagEntries:flags.size,candidateSha:sha(candidates),outputSha:sha(JSON.stringify(data)),covered:data.covered,cleared:data.cleared,placements:data.runs.reduce((s,v)=>s+v.counts.placed,0)})+'\n');
}}));
