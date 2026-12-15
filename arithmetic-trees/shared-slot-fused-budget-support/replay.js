'use strict';
function prep(row,m,b){
 const {tree,low,room,Q}=row, powers=[1n], bp=BigInt(b), M=BigInt(m);
 for(let e=1;e<=room;e++) powers.push(powers[e-1]*bp);
 const cells=low.map(l=>{
  const seen=new Map(), a=[];let r=Number(powers[l]%M);
  while(!seen.has(r)){seen.set(r,a.length);a.push({e:l+a.length,r});r=r*b%m;}
  const k=seen.get(r),p=a.length-k;
  a.forEach((v,i)=>v.p=i>=k?p:0);
  return a.filter(v=>v.e<=room);
 });
 let count=new Array(low.length).fill(0);
 function bin(t){
  if(typeof t==='number'){if(!Number.isInteger(t)||t<0||t>=low.length)throw Error('bad slot');count[t]++;return t;}
  if(typeof t==='string')return BigInt(t);
  const [op,...v]=t;if(!['*','+'].includes(op)||v.length<2)throw Error('bad tree');
  return v.map(bin).reduce((a,b)=>[op,a,b]);
 }
 const T=bin(tree);
 if(count.some(n=>n!==1))throw Error('requires independent read-once slots');
 return {T,powers,cells,Q:BigInt(Q),room,r:Number(BigInt(Q)%M),m,M,low};
}
function val(t,x,m){
 if(typeof t==='number')return x[t];
 if(typeof t==='bigint')return m===undefined?t:Number(t%BigInt(m));
 const a=val(t[1],x,m),b=val(t[2],x,m),v=t[0]==='+'?a+b:a*b;
 return m===undefined?v:v%m;
}
function exact(c,allowBoost=true,allowedCosts=null,pushdown=false,track0=false){
 let best=null; const feasible=new Set(), feasible0=new Set(); let pairs=0, ops=0, rootEntries=0, peak=0, live=0;
 function join(t,top){
  const A=new Map(),B=new Map();
  const put=(map,k,v)=>{const prev=map.get(k);if(prev===undefined||v>prev)map.set(k,v)};
  if(typeof t==='number'){
   for(const {e,r,p} of c.cells[t]){
    put(A,e*c.m+r,c.powers[e]);
    if(p&&allowBoost)for(let h=e+p;h<=c.room;h+=p)put(B,h*c.m+r,c.powers[h]);
   }
  } else if(typeof t==='bigint') put(A,Number(t%c.M),t);
  else {
   const [op,l,r]=t;
   const [a,b]=join(l,false),[d,f]=join(r,false);
   function combine(x,y,z){
    for(const [i,u] of x){
     const q=Math.floor(i/c.m), ri=i%c.m;
     for(const [j,v] of y){
      pairs++;
      const sp=q+Math.floor(j/c.m);if(sp>c.room)continue;
      const rj=j%c.m, r=(op==='+'?ri+rj:ri*rj)%c.m;
      if(top&&(r!==c.r||(pushdown&&allowedCosts&&!allowedCosts.has(sp))))continue;
      ops++;
      put(z,sp*c.m+r,op==='+'?u+v:u*v);
     }
    }
   }
   combine(a,d,A);combine(a,f,B);combine(b,d,B);
   peak=Math.max(peak,live+A.size+B.size);
   live-=a.size+b.size+d.size+f.size;
  }
  live+=A.size+B.size;peak=Math.max(peak,live);
  return [A,B];
 }
 const maps=join(c.T,true);
 for(const [flag,mp] of maps.entries())for(const [key,v] of mp)if(key%c.m===c.r){
  rootEntries++; const cost=Math.floor(key/c.m); feasible.add(cost); if(track0&&flag===0)feasible0.add(cost); if(allowedCosts&&!allowedCosts.has(cost))continue; if(best===null||v>best)best=v;
 }
 return {best,pairs,ops,rootEntries,peak,feasible,feasible0};
}

function sharedMax(row,m,r,prune,reuse=false, clock=Date.now){
 const {tree,low,room,base}=row,B=BigInt(base),M=BigInt(m), L=low.slice(1).reduce((a,b)=>a+b,0);
 const phases=[], seen=new Map(); let y=B**BigInt(low[0])%M;
 while(!seen.has(y)){seen.set(y,phases.length);phases.push(low[0]+phases.length);y=y*B%M;}
 const cycle=seen.get(y), p=phases.length-cycle;
 function fix(t,s){if(typeof t==='number')return t===0?s:t-1;
  return typeof t==='string'?t:[t[0],...t.slice(1).map(v=>fix(v,s))];}
 function comp(e,limit=room-e){const stamp=clock();const c=prep({Q:r,tree:fix(tree,String(B**BigInt(e))),low:low.slice(1),room:limit},m,base);setupMs+=clock()-stamp;return c;}
 let best=null, fullSlices=0, supportSlices=0, pairVisits=0, ops=0, peak=0, setupMs=0;
 function update(z,onlySupport=false){pairVisits+=z.pairs;ops+=z.ops;peak=Math.max(peak,z.peak);if(!onlySupport&&z.best!==null&&(best===null||z.best>best))best=z.best;}
 for(const [i,a] of phases.entries()){
  if(a+L>room)break;
  const baseline=comp(a), initial=exact(baseline,true,null,false,reuse);update(initial);fullSlices++;
  if(i<cycle||a+p+L>room)continue;
  if(!prune){for(let e=a+p;e+L<=room;e+=p){update(exact(comp(e),false));fullSlices++;}continue;}
  if(initial.best===null)continue;
  const support=reuse?initial.feasible0:exact(baseline,false);
  if(!reuse){update(support,true);supportSlices++;}
  const buckets=new Map();
  for(const cost of (reuse?support:support.feasible)){
   const e=a+p*Math.floor((room-a-cost)/p);
   if(e===a)continue;
   if(!buckets.has(e))buckets.set(e,new Set());
   buckets.get(e).add(cost);
  }
  for(const [e,costs] of buckets){
    const c=reuse?comp(e,Math.max(...costs)):comp(e);
    update(exact(c,false,costs,reuse));
    fullSlices++;
  }
 }
 return {best,fullSlices,supportSlices,pairVisits,ops,peak,setupMs};
}
function bruteShared(row,m){
 const B=BigInt(row.base),M=BigInt(m),values=Array.from({length:row.room+1},(_,i)=>B**BigInt(i)), a=[], out=new Map();
 function v(t){if(typeof t==='number')return values[a[t]];if(typeof t==='string')return BigInt(t);
  return t.slice(1).map(v).reduce((x,y)=>t[0]==='+'?x+y:x*y);}
 function go(i,left){
  if(i===row.low.length){const z=v(row.tree),r=Number(z%M);if(!out.has(r)||z>out.get(r))out.set(r,z);return;}
  for(let e=row.low[i];e<=left;e++){a[i]=e;go(i+1,left-e);}
 }go(0,row.room);return out;
}
const T=[
 ['*',['+',0,1],['+',0,2]], ['+',['+',0,1],['+',0,2]],
 ['+',['*',0,1],['*',0,2]], ['*',['+',['*',0,0],1],['+',0,2]],
 ['*',['+','3',['*',0,1,2]],['+',['*',0,3,4],['*','2',0,5]]],
];
function check(){
 let small=0, hits=0, larger=[];
 for(const base of [2,3])for(const tree of T.slice(0,4))for(const low of [[0,0,0],[1,2,0],[2,0,1]])for(const room of [3,5,8])for(const m of [9,12,18,27]){
  const row={tree,low,base,room};
  const o=bruteShared(row,m);
  for(let r=0;r<m;r++){
   const a=sharedMax(row,m,r,true),b=sharedMax(row,m,r,true,true), oracle=o.get(r)??null;
   if(a.best!==oracle||b.best!==oracle)throw Error('exact mismatch '+JSON.stringify({row,m,r}));
   small++;hits+=(oracle!==null);
  }
 }
 for(const m of [18,32,40]){
  const row={tree:T[4],low:[0,2,2,2,2,2],base:3,room:28};
  const truth=bruteShared(row,m), universe=Array.from({length:m},(_,r)=>r);
  for(const r of [...universe.filter(r=>truth.has(r)).slice(0,3),...universe.filter(r=>!truth.has(r)).slice(0,3)]){
  const a=sharedMax(row,m,r,true),b=sharedMax(row,m,r,true,true);
  const oracle=truth.get(r)??null;
  if(a.best!==oracle||b.best!==oracle)throw Error('larger mismatch');
  larger.push({m,r,best:oracle?.toString()??null,rawSlices:a.fullSlices,cappedSlices:b.fullSlices,supportSlices:b.supportSlices,basePairs:a.pairVisits,fusedPairs:b.pairVisits,baseOps:a.ops,fusedOps:b.ops,basePeak:a.peak,fusedPeak:b.peak});
 }
 }
 return {small,hits,larger};
}


function perf(){
 const row={tree:T[4],low:[0,2,2,2,2,2],base:3,room:28};
 const qs=[];
 for(const m of [18,32,40]){
  const truth=bruteShared(row,m), u=Array.from({length:m},(_,r)=>r);
  for(const r of [...u.filter(r=>truth.has(r)).slice(0,3),...u.filter(r=>!truth.has(r)).slice(0,3)])qs.push([m,r]);
 }
 const runs=[];
 function sweep(use,it){
  let setup=0,clock=Date.now;const t0=clock();
  for(let k=0;k<it;k++)for(const [m,r] of qs)setup+=sharedMax(row,m,r,true,use,clock).setupMs;
  return {elapsedMs:clock()-t0,setupMs:setup};
 }
 sweep(false,4);sweep(true,4);
 for(let i=0;i<7;i++){const a=sweep(i%2===0,5),b=sweep(i%2!==0,5);runs.push(i%2===0?{baseline:b,reuse:a}:{baseline:a,reuse:b});}
 return runs;
}

console.log(JSON.stringify(process.argv.includes('--timing')?perf():check(),null,2));
