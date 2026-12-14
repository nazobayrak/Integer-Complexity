"use strict";
// IC 08A: exact reassociation pruning, differential replay of the pinned checker.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const pinned = 'b66a696b962826900f81d91db83e81e8f7458230a19b22ea5b917e83af7a1da8';
const start = ' D[1][1]=1n;';
const end = ' for(const [n,k] of lower){';
const replacement = ` D[1][1]=1n;
 // usable[i][a]: recorded maximizer is literal or newly additive.
 const usable=Array.from({length:T+1},()=>new Uint8Array(m));
 usable[1][1]=1;
 for(let t=2;t<=T;t++){
   const row=D[t]=D[t-1].slice(), live=usable[t];
   // Every copied maximum is already available at budget t-1.
   let floor=row[0];
   for(const v of row)if(v<floor)floor=v;
   for(let i=1;2*i<=t;i++){
     const j=t-i,A=D[i],B=D[j],u=usable[i];
     // All sums of this split are <= E[i]+E[j].
     const add=E[i]+E[j]>floor;
     for(let a=0;a<m;a++)if(A[a] && (add || u[a])){
       const x=A[a];
       for(let b=0;b<m;b++)if(B[b]){
         const y=B[b],k=a*m+b;
         if(add){
           const s=x+y;
           if(s>row[sums[k]]){row[sums[k]]=s;live[sums[k]]=1;}
         }
         if(u[a]){
           const p=x*y;
           if(p>row[prds[k]]){row[prds[k]]=p;live[prds[k]]=0;}
         }
       }
     }
   }
 }
`;
function run(mode, file){
 const bytes=fs.readFileSync(file);
 assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),pinned,'unexpected source; re-audit before changing the pin');
 let source=bytes.toString('utf8');
 const a=source.indexOf(start), b=source.indexOf(end,a);
 assert(a>=0 && b>a && source.indexOf(start,a+1)<0 && source.indexOf(end,b+1)<0);
 if(mode==='optimized')source=source.slice(0,a)+replacement+source.slice(b);
 source=source.replace(end,' __capture(m,D);\n'+end);
 source=source.replace('\n}\nfor(const {n,t,adds,muls} of obs){','\n __bounds(m,lower);\n}\nfor(const {n,t,adds,muls} of obs){');
 source+='\n__final(lower,obs);\n';
 const out=[], envelopes=[], bounds=[];let final;
 const context={require,console:{log:(...args)=>out.push(args.join(' '))},
   __capture:(m,D)=>envelopes.push([m,D]),
   __bounds:(m,lower)=>bounds.push([m,[...lower]]),
   __final:(lower,obs)=>{final=[[...lower],obs];}};
 const begin=process.hrtime.bigint();
 vm.runInNewContext(source,context,{filename:file});
 const elapsed=Number(process.hrtime.bigint()-begin)/1e6;
 assert.equal(envelopes.length,4);assert.equal(bounds.length,4);assert(final);
 const snapshot=JSON.stringify({out,envelopes,bounds,final},(_,v)=>typeof v==='bigint'?v.toString():v);
 return {elapsed,snapshot,stdout:out,entries:envelopes.reduce((n,[m,D])=>n+m*D.length,0)};
}
const defaultFile=path.resolve(__dirname,'../../dyadic-certificates/IC-141-R13-R12/IC-141-R13-R12-replay.js');
if(process.argv[2]==='--child'){
 const r=run(process.argv[3],process.argv[4]);
 process.stdout.write(JSON.stringify(r));
}else{
 const mode=process.argv[2]||'--compare';
 assert(['--compare','--optimized','--original'].includes(mode));
 const file=path.resolve(process.argv[3]||defaultFile);
 const modes=mode==='--compare'?['original','optimized']:[mode.slice(2)];
 const results=modes.map(m=>{
   const p=spawnSync(process.execPath,[__filename,'--child',m,file],{encoding:'utf8',maxBuffer:32*1024*1024});
   if(p.status!==0)throw Error(p.stderr||String(p.error));
   const r=JSON.parse(p.stdout);
   console.log(`${m}: ${r.elapsed.toFixed(1)} ms; ${r.entries} envelope cells`);
   return r;
 });
 if(results.length===2){
   assert.equal(results[0].snapshot,results[1].snapshot,'envelopes, lower maps, candidate lists, or stdout disagree');
   console.log(`Exact differential match; speedup ${(results[0].elapsed/results[1].elapsed).toFixed(2)}x.`);
 }
 console.log(`Snapshot SHA-256: ${crypto.createHash('sha256').update(results.at(-1).snapshot).digest('hex')}`);
 console.log(results.at(-1).stdout.join('\n'));
}
