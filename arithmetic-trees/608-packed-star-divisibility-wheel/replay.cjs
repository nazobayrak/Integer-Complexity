'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'), crypto=require('node:crypto');
const {performance}=require('node:perf_hooks');
const [input,mode,loopsArg]=process.argv.slice(2),loops=+(loopsArg||9);
const cfg={direct:[],recurrence:[],phase36:[7,19,37,73],phase144:[7,17,19,37,73],phase180:[7,19,31,37,61,73],jump144:[7,17,19,37,73],bit36:[7,19,37,73],bit144:[7,17,19,37,73]};
assert(Object.hasOwn(cfg,mode));
const sha=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const t0=performance.now(), source=JSON.parse(fs.readFileSync(input,'utf8')), seed=source.exact.scans, b=3n;
const H=Math.max(...seed.map(x=>x.room)),Q=3n**200n-2n**200n;
const P=Array.from({length:H+1},(_,i)=>b**BigInt(i));
assert.equal(source.exact.matched,13);
assert.equal(seed.length,4);
assert(seed.every(s=>BigInt(s.Q)===Q&&(s.j===1||s.j===2)));
assert(1n+P[3]<=45n&&1n+P[4]>45n);
const one=P.map(p=>p+1n);
const scan=seed.map(s=>{
 const rows=[];
 for(let x=4;x<=s.room;x++)for(let y=s.j===1?0:x;y<=(s.j===1?0:s.room-x);y++)rows.push({x,y,c:BigInt(s.a)*one[x]*(s.j===1?1n:one[y]),lim:s.room-x-y});
 assert.equal(rows.reduce((n,r)=>n+1+r.lim,0),s.tested);return {s,rows};
});
const ids=scan.flatMap(({s,rows})=>rows.map(r=>[s.a,s.j,s.room,r.x,r.y,0,r.lim]));
const inputIds=sha(ids);
const structs=(t)=>{
 const [a,j,x,y,u]=t;
 const F=1n+BigInt(a)*one[x]*(j===1?1n:one[y])*P[u];
 return {u,x,y,F:String(F),square:Q%(F*F)===0n};
};
function gcd(a,b){while(b){let r=a%b;a=b;b=r;}return a;}
function wheel(primes){
 const ds=primes.map(p=>{
  assert(p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(k=>p%k!==0));
  assert(b%BigInt(p)!==0n&&Q%BigInt(p)!==0n);
  const A=[1];for(let x=Number(b%BigInt(p));x!==1;x=x*Number(b)%p)A.push(x);
  assert(new Set(A).size===A.length&&A.every((v,i)=>BigInt(v)===b**BigInt(i)%BigInt(p)));
  return {p,A,period:A.length};
 });
 const L=ds.reduce((d,e)=>d*e.period/gcd(d,e.period),1);
 const patterns=new Map;
 const bits=mode.startsWith('bit'), W=Math.ceil(L/32);
 const tables=bits?ds.map(d=>{
  const a=new Uint32Array(d.p*W);
  for(let k=0;k<d.p;k++)for(let u=0;u<L;u++)if((1+k*d.A[u%d.period])%d.p===0)a[k*W+(u>>>5)]|=1<<(u&31);
  return a;
 }):[];
 const kind=new Map(seed.map((s,j)=>[s.a*3+s.j,j]));
 const size=bits?seed.length*L*L:0;
 const seen=new Uint8Array(size),words=new Uint32Array(size*W);
 const lastMask=L%32===0?0xffffffff:2**(L%32)-1;
 let packedCount=0,offsets=0;
 function get(s,x,y){
  if(bits){
   const k=(kind.get(s.a*3+s.j)*L+x%L)*L+y%L,off=k*W;
   if(!seen[k]){
    for(let i=0;i<ds.length;i++){const d=ds[i],c=s.a*(1+d.A[x%d.period])*(s.j===1?1:1+d.A[y%d.period])%d.p;
     for(let w=0;w<W;w++)words[off+w]|=tables[i][c*W+w];
    }
    for(let w=0;w<W;w++)words[off+w]=(~words[off+w])>>>0;
    words[off+W-1]&=lastMask;
    seen[k]=1;packedCount++;
   }
   return off;
  }
  const key=((s.a*3+s.j)*L+x%L)*L+y%L;
  if(patterns.has(key))return patterns.get(key);
  const cs=ds.map(d=>s.a*(1+d.A[x%d.period])*(s.j===1?1:1+d.A[y%d.period])%d.p);
  const v=[];for(let u=0;u<L;u++)if(ds.every((d,i)=>(1+cs[i]*d.A[u%d.period])%d.p!==0))v.push(u);
  offsets+=v.length;patterns.set(key,v);return v;
 }
 return {ds,L,get,bits,W,words,counts:()=>({patterns:bits?packedCount:patterns.size,offsets:bits?null:offsets,packedBytes:seen.byteLength+words.byteLength+tables.reduce((m,a)=>m+a.byteLength,0)})};
}
const baseSetupMs=performance.now()-t0;
function run(hw){
 const outcomes=[];
 let exactChecks=0;const per=[];
 for(const {s,rows} of scan){
  const hit=[];let checked=0;
  for(const r of rows){
   if(!hw){
    let value=r.c;
    for(let u=0;u<=r.lim;u++){checked++;const F=1n+(mode==='recurrence'?value:r.c*P[u]);if(Q%F===0n)hit.push({u,x:r.x,y:r.y,F:String(F),square:Q%(F*F)===0n});if(mode==='recurrence')value*=3n;}
   }else if(hw.bits){
    const off=hw.get(s,r.x,r.y);
    for(let a=0;a<=r.lim;a+=hw.L)for(let side=0;side<hw.W;side++){
     let d=hw.words[off+side];while(d){const u=a+32*side+31-Math.clz32(d&-d);if(u>r.lim)break;d=(d&(d-1))>>>0;
      checked++;const F=1n+r.c*P[u];if(Q%F===0n)hit.push({u,x:r.x,y:r.y,F:String(F),square:Q%(F*F)===0n});
     }
    }
   }else{
    const phases=hw.get(s,r.x,r.y);let last=0,value=r.c;
    for(let a=0;a<=r.lim;a+=hw.L)for(const z of phases){
     const u=a+z;if(u>r.lim)break;
     if(mode==='jump144'){const d=u-last;if(d)value*=P[d];last=u;}
     checked++;const F=1n+(mode==='jump144'?value:r.c*P[u]);if(Q%F===0n)hit.push({u,x:r.x,y:r.y,F:String(F),square:Q%(F*F)===0n});
    }
   }
  }
  assert.deepEqual(hit,s.hits);
  exactChecks+=checked;outcomes.push(hit);per.push({id:[s.a,s.j,s.room],eligible:s.tested,exactChecks:checked,hitCount:hit.length});
 }
 return {outcomeSha256:sha(outcomes),exactChecks,per};
}
function audit(hw){
 if(!hw)return {checked:0,rejected:0,concreteIds:null};
 const hash=crypto.createHash('sha256');let checked=0,rejected=0;
 for(const {s,rows} of scan)for(const r of rows){
  const z=hw.get(s,r.x,r.y);
  const allowed=hw.bits?i=>((hw.words[z+(i>>>5)]>>>(i&31))&1)!==0:i=>z.includes(i);
  const modulusData=hw.ds.map(({p,A,period})=>[p,A,period,Number(r.c%BigInt(p))]);
  for(let u=0;u<=r.lim;u++){
   const rejects=modulusData.some(([p,A,period,K])=>(1+K*A[u%period])%p===0);
   assert.equal(rejects,!allowed(u%hw.L));
   if(rejects)rejected++;
   hash.update([s.a,s.j,s.room,r.x,r.y,u].join(':')+'\n');checked++;
  }
 }
 return {checked,rejected,concreteIds:hash.digest('hex')};
}
function median(a){return a.slice().sort((a,b)=>a-b)[a.length>>>1];}
const cold=[],warm=[],setup=[];
let data,last,metadata;
for(let z=0;z<loops;z++){
 if(global.gc)global.gc();
 let t=performance.now(); const hw=cfg[mode].length?wheel(cfg[mode]):null;setup.push(performance.now()-t);
 t=performance.now();data=run(hw);cold.push(performance.now()-t);
 metadata=hw?.counts()??{patterns:0,offsets:0};
 t=performance.now();assert.deepEqual(run(hw),data);warm.push(performance.now()-t);last=hw;
}
const sample=structs([1,1,7,0,1]);
assert.equal(sample.F,'6565');assert.equal(sample.square,false);
const result={mode,node:process.version,loops,baseSetupMs,wheelSetupMedian:median(setup),coldMedian:median(cold),warmMedian:median(warm),cold,warm,peakRssKiB:process.resourceUsage().maxRSS,period:last?.L??1,primes:cfg[mode],scheduled:metadata,rows:ids.length,eligible:seed.reduce((x,s)=>x+s.tested,0),inputIds,data,audit:audit(last)};
if(last)assert.equal(result.audit.checked-result.audit.rejected,data.exactChecks);
console.log(JSON.stringify(result));
