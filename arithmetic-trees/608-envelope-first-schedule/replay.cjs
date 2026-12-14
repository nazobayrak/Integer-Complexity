'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const raw=fs.readFileSync('source.js','utf8'),sha=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
if(process.argv[2]==='capture'){
 let rows=[],res;const hook='const g=Q<=exactEnvelope(nest,co,room);';
 assert.equal(raw.split(hook).length,2);
 const code=raw.replace(hook,'capture([row,P,tw,pos,String(E),items],nest,Q,spent,room,co);'+hook);
 function cap(id,nest,q,spent,room,co){
  const C={};function rec(t,off){C[1<<off]=String(co(1<<off));for(const v of t.child)rec(v.node,off+v.at);}
  for(const n of nest)rec(n.t,n.off);
  rows.push({id:JSON.stringify([id,String(q),spent,room]),nest:JSON.parse(JSON.stringify(nest)),q:String(q),room,C});
 }
 Function('capture','console',code)(cap,{log:x=>res=JSON.parse(x)});
 assert.equal(res.covered,30);assert.equal(res.totals.growUnique,1138);assert.equal(res.totals.modUnion,64);
 assert.equal(rows.length,1138);assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 console.log(JSON.stringify(rows));process.exit();
}
const start=performance.now(),src=JSON.parse(fs.readFileSync('obligations.json','utf8'));
const a=raw.indexOf('const moduli='),b=raw.indexOf('function censusStar(');
assert(a>=0&&b>a);
const factory=Function('assert','const pow3=Array.from({length:1000},(_,i)=>3n**BigInt(i));'+raw.slice(a,b)+';return {moduli,testProduct,exactEnvelope,size:()=>memoJoint.size}');
function expand(r){const d=new Map(Object.entries(r.C).map(([k,v])=>[+k,BigInt(v)]));return {...r,q:BigInt(r.q),co:k=>{assert(d.has(k));return d.get(k);}};}
const base=src.map(expand),env=factory(assert);
const control=Array.from({length:24},(_,j)=>{
 const r=base[Math.floor((j+.5)*base.length/24)],q=env.exactEnvelope(r.nest,r.co,r.room);
 assert(q>0n&&r.nest.length);return {...r,id:'control:'+r.id,q};
});
const all=[...base,...control], setup=performance.now()-start;
const input=sha(all.map(r=>[r.id,String(r.q)]));
function run(order){
 const t=performance.now(),e=factory(assert),yes=[];let modulus=0,envelopes=0,residueHits=0;
 function grow(r){envelopes++;return r.q<=e.exactEnvelope(r.nest,r.co,r.room);}
 function mod(r,m){modulus++;return e.testProduct(r.nest,r.q,r.co,r.room,m);}
 for(const r of all){
  if(order==='early'&&!grow(r))continue;
  let ok=true;for(const m of e.moduli)if(!mod(r,m)){ok=false;break;}
  if(!ok)continue;residueHits++;
  if(order==='late'&&!grow(r))continue;
  if(!mod(r,864)||!mod(r,3456))continue;
  yes.push(r.id);
 }
 assert.deepEqual(yes,control.map(r=>r.id));
 return {ms:performance.now()-t,modulus,envelopes,residueHits,cache:e.size(),hash:sha(yes)};
}
const names=['early','late'],runs={early:[],late:[]};
for(let i=0;i<17;i++)for(const k of i%2?names.slice().reverse():names){if(global.gc)global.gc();runs[k].push(run(k));}
const stats={};for(const k of names){const r=runs[k],ms=r.map(z=>z.ms).sort((a,b)=>a-b);stats[k]={...r[0],ms:ms[ms.length>>>1],raw:r.map(x=>x.ms)};}
console.log(JSON.stringify({input,count:base.length,controls:control.length,setup,rssKiB:process.resourceUsage().maxRSS,node:process.version,stats}));
