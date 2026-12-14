'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const lo=fs.readFileSync('defect228.cjs','utf8'), hi=fs.readFileSync('defect3279.cjs','utf8');
function segment(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i);return s.slice(i,j);}
const pre=lo.slice(0,lo.indexOf('function allSmallControl('));
assert(pre.length>1000);
const theorem=segment(hi,'const ratioCache','const oldMemo')+segment(hi,'const smallPrime','const fact=')+segment(hi,'function exactSmooth','const directMatched').replace('const put=','const keep=').replace('put(coef,','keep(coef,');
const {C,T,pp,quick,inside12,cost12,nofactor228,upper3279,exactSmooth,divs,factor}=Function('require',pre+theorem+';return {C,T,pp,quick,inside12,cost12,nofactor228,upper3279,exactSmooth,divs,factor};')(require);
const hex=s=>crypto.createHash('sha256').update(s).digest('hex'), hash=x=>hex(JSON.stringify(x));
const merge=(...lists)=>{
 const f=new Map;for(const list of lists)for(const [p,e] of list)f.set(p,(f.get(p)||0)+e);return [...f];
};
function trial(n){
 let t=n;const fs=[];
 for(let p=2n;p*p<=t;p=p===2n?3n:p+2n){let e=0;while(t%p===0n){t/=p;e++;}if(e)fs.push([p,e]);}
 if(t>1n)fs.push([t,1]);assert.equal(fs.reduce((x,[p,e])=>x*p**BigInt(e),1n),n);return fs;
}
const primes=new Map, get=(n)=>{if(!primes.has(n))primes.set(n,trial(n));return primes.get(n);};
const S=new Map;
function put(n,f,g,top=Infinity){assert(n>1n&&(n&(n-1n))!==0n&&f.reduce((x,[p,e])=>x*p**BigInt(e),1n)===n);
 if(!S.has(n))S.set(n,{n,f,g:new Set,top});
 const z=S.get(n);z.g.add(g);z.top=Math.min(z.top,top);
}
const seed=[];
for(const j of [8,10,12,14])for(const a of [1,2])for(const d of [1,2,5]){
 const n=BigInt(a)*pp(j)+BigInt(d),f=get(n);
 seed.push({n,f,w:3*j+(a===1?0:2)+d,a,d,j});
}
const tripControl=[];const linearControl=[];
for(let i=0;i<seed.length;i++)for(let j=0;j<=i;j++)for(let k=0;k<=j;k++){
 const parts=[seed[i],seed[j],seed[k]];
 for(const r of [0,2]){
  const n=parts.reduce((s,x)=>s*x.n,pp(r));
  const f=merge(...parts.map(x=>x.f),r?[[3n,r]]:[]);
  const c=parts.reduce((s,x)=>s+x.w,3*r);
  put(n,f,'three-factor',c);
  if(parts.every(x=>x.d===1&&x.a===1))tripControl.push({n,c,r});
 }
}
for(let j=8;j<=40;j++)for(let i=0;i<=8;i++)for(const r of [0,2]){
 const a=2n**BigInt(i),z=a*pp(j)+1n,n=z*pp(r),k=2*i+3*(j+r)+1;
 // For the greatest exponents, known catalogue inclusion suffices, but a complete trial factorization of z is not required or attempted.
 // This optional row is only used as a fully factored benchmark when its single factor is at most 100,000,000.
 if(z>100000000n)continue;
 put(n,merge(get(z),r?[[3n,r]]:[]),'linear',k);linearControl.push({n,k,r,j,i});
}
const mixed=[];
for(let k=2;k<=10;k++)for(let l=2;l<=10;l++)for(const r of [0,2,4]){
 const X=1n+2n*pp(k),Y=1n+4n*pp(l),n=X*Y*pp(r),c=3*(r+k+l)+8;
 put(n,merge(get(X),get(Y),r?[[3n,r]]:[]),'mixed-certified',c);mixed.push({n,c});
}
const corpus=[...S.values()].sort((a,b)=>a.n<b.n?-1:1), tests=[];
const out={trial:0,shiftDiv3:0,stages:Object.fromEntries(['published','2.28','3.279'].map(i=>[i,{covered:0,positive:0,negative:0,exactTargets:0}])),groups:{},marginal:0,extraExact:0,triples:{count:0,exactNaive:0,belowNaive:0,firstBetter:[]},linear:{count:0,exactNaive:0,belowNaive:0}};
const hit=new Map, positives=[[],[],[]], negatives=[[],[],[]],extra=[],domains=[[],[],[]],boundaryDP=[];
for(const z of corpus){
 const n=z.n,lo=nofactor228(n),wide=upper3279(n,exactSmooth(n),divs(z.f)),old=cost12(n);
 const numbers=[old,lo,wide],st=['published','2.28','3.279'], applicable=(k)=>[inside12(n,k),quick(n,k,25,57),quick(n,k,1000,3279)];
 assert(wide<=z.top||!applicable(z.top)[2]); // witness completeness when within the wide window
 let g=0;const cube=n**3n;while(pp(g)<cube)g++;
 const boundaries=numbers.map((v,i)=>Number.isFinite(v)&&applicable(v)[i]);
 if(boundaries[0])assert.equal(old,wide);
 if(boundaries[1])assert.equal(lo,wide);
 for(let i=0;i<3;i++)if(boundaries[i])out.stages[st[i]].exactTargets++;
 if(boundaries[2]&&!boundaries[1])out.extraExact++;
 if(boundaries[2])hit.set(n,wide);
 if(n%3n===0n)out.shiftDiv3++;
 for(const k of [g,g+1,g+2,g+3]){
  const id=String(n)+':'+k, use=applicable(k);
  const decisions=numbers.map((v,i)=>!use[i]?null:v<=k);
  out.trial++;tests.push([String(n),k]);
  for(let i=0;i<3;i++)if(use[i]){
   const t=out.stages[st[i]];t.covered++;domains[i].push(id);
   if(decisions[i]){t.positive++;positives[i].push(id);}else{t.negative++;negatives[i].push(id);}
  }
  if(use[1])assert.equal(decisions[1],decisions[2]);if(use[0])assert.equal(decisions[0],decisions[1]);
  if(!use[1]&&decisions[2]===false){out.marginal++;extra.push(id);}
  for(const label of z.g){const g=out.groups[label]??={trials:0,oldNeg:0,newNeg:0,marginal:0};g.trials++;g.oldNeg+=+(decisions[1]===false);g.newNeg+=+(decisions[2]===false);g.marginal+=+(!use[1]&&decisions[2]===false);}
 }
}
for(const z of tripControl){
 const v=hit.get(z.n);assert(v<=z.c);out.triples.count++;if(v===z.c)out.triples.exactNaive++;else{out.triples.belowNaive++;if(out.triples.firstBetter.length<10)out.triples.firstBetter.push([String(z.n),z.c,v,z.r]);}
}
for(const z of linearControl){const v=hit.get(z.n);if(v===undefined)continue;
 assert(v<=z.k);out.linear.count++;if(v===z.k)out.linear.exactNaive++;else out.linear.belowNaive++;
}
for(const z of mixed)assert.equal(hit.get(z.n),z.c);
out.mixedCertificateControls=mixed.length;
for(let n=T+1;n<C.length;n++){
 const x=BigInt(n),k=C[n];if(!quick(x,k,1000,3279))continue;
 assert.equal(upper3279(x,exactSmooth(x),divs(trial(x))),k);boundaryDP.push([n,k]);
}
console.log(JSON.stringify({targets:corpus.length,seed:seed.length,completeFactoredBases:primes.size,hashes:{tests:hash(tests),positive:positives.map(hash),negative:negatives.map(hash),covered:domains.map(hash),marginal:hash(extra),dp:hash(boundaryDP)},boundaryDP:boundaryDP.length,first:extra.slice(0,8),...out},null,2));
