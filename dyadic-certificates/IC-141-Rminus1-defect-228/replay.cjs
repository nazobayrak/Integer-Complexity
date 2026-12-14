'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),hash=x=>require('node:crypto').createHash('sha256').update(JSON.stringify(x)).digest('hex');
const B=260,N=5530938789318110898198342825557629341760n,T=8192,C=new Int16Array(10001);
for(let n=1;n<C.length;n++){let c=n;for(let a=1;a*2<=n;a++)c=Math.min(c,C[a]+C[n-a]);for(let a=2;a*a<=n;a++)if(n%a===0)c=Math.min(c,C[a]+C[n/a]);C[n]=c;}
const p3=Array.from({length:3010},(_,i)=>3n**BigInt(i)),two=2n**36n;
const pp=n=>p3[n]??3n**BigInt(n);
function less(x,k,den,num){const y=x**BigInt(3*den),e=den*k-num;return e>=0?pp(e)<y:1n<y*pp(-e);}
function inside12(n,k){const e=k-24;return e>=0?two*pp(e)<n**3n:two<n**3n*pp(-e);}
assert(5n**30n>2n**30n*pp(19));
assert(8193n**30n<8189n**30n*3n); // 2 - 3 log_3(8193/8189) > 1.9
assert(8193n**3000n<8192n**3000n*3n); // 1 - 3 log_3(8193/8192) > .999
assert(730n**3000n<729n**3000n*pp(99)); // 1 - 3 log_3(730/729) > .901

assert(two<pp(23));
assert(2n**36000n<pp(22719)); // 1.281 < 12 delta(2)
assert(5n**75n>2n**75n*pp(57)); // 3 log_3(5/2) > 2.28
assert(8193n**75n<8189n**75n*pp(18)); // 3 - 3 log_3(8193/8189) > 2.28
const bands=[[1,11,0],[5,6,5],[7,5,6],[19,3,9],[13,2,8],[55,2,12],[37,1,11],[25,0,10],[17,0,9],[73,0,13]];
const rays=new Map();
const put=(map,n,k)=>map.set(n,Math.min(map.get(n)??Infinity,k));
for(const [c,A,z] of bands)for(let a=0;a<=A;a++)put(rays,BigInt(c*2**a),z+2*a);
function split3(x){let e=0;while(x%3n===0n){x/=3n;e++;}return [x,e];}
function cost12(n){
 if(n===1n)return 1;
 const [x,j]=split3(n);
 let c=(rays.get(x)??Infinity)+3*j;
 for(let a=0;a<=2;a++)for(let b=0;a+b<=2;b++){
  const A=2n**BigInt(a),D=2n**BigInt(b);if(x%A)continue;const r=x/A-1n;
  if(r<1n||r%D)continue;
  const [z,l]=split3(r/D);
  if(z===1n&&(b||l))c=Math.min(c,2*(a+b)+3*(l+j)+1);
 }
 return c;
}
const outer0=new Map(rays);
for(let a=0;a<=2;a++)for(let b=0;a+b<=2;b++)for(let j=0;j<6;j++)
 if(b||j)put(outer0,2n**BigInt(a)*(1n+2n**BigInt(b)*pp(j)),2*(a+b)+3*j+1);
const outer=[[1n,0],...[...outer0].filter(([n,k])=>n>1n&&less(n,k,1000,901))];
for(const [w,k] of outer)if(w>1n){assert.equal(k,cost12(w));assert(k===C[Number(w)]);}
function upper19(n,small){
 let best=small(n);
 for(const [w,k] of outer){
  if(n%w)continue;
  const q=n/w;
  if(q<=BigInt(T))continue;
  const y=q-1n,v=cost12(y);
  if(Number.isFinite(v)&&less(y,v,1000,901))best=Math.min(best,k+v+1);
 }
 return best;
}
function upper228(n,small,divisors){
 if(n<=BigInt(T))return small(n);
 let best=small(n);
 const W=([w,c])=>w===1n?c:Number.isFinite(c)&&less(w,c,1000,1281)?c:Infinity;
 for(const w of divisors){
  if(n%w)continue;
  const q=n/w;
  if(q<=BigInt(T))continue;
  const k=W([w,w===1n?0:cost12(w)]);
  if(!Number.isFinite(k))continue;
  best=Math.min(best,k+W([q,cost12(q)])); // both low-defect factors
  for(const a of [1n,2n]){
   const y=q-a,v=W([y,cost12(y)]);
   best=Math.min(best,k+Number(a)+v);
  }
 }
 return best;
}
function allSmallControl(n){
 if(n<=T)return C[n];
 let c=Infinity;
 for(let a=2;a*a<=n;a++)if(n%a===0){
  const d=n/a;
  if(d<=T)c=Math.min(c,C[a]+C[d]);
  else c=Math.min(c,C[a]+allSmallControl(d));
 }
 return c;
}
let controls=0,cross=0,outsideNarrowDifferentCost=0,control228=0,cross228=0;
for(let n=2;n<C.length;n++)if(n%3){
 const x=BigInt(n), k=C[n], a=cost12(x),v=upper19(x,z=>allSmallControl(Number(z)));
 assert(v>=k);if(inside12(x,k))assert.equal(a,k);
 if(less(x,k,10,19)){assert.equal(v,k);controls++;if(n>T)cross++;}
 if(less(x,k,25,57)){
  let d=[1n];for(let j=2;j*j<=n;j++)if(n%j===0){d.push(BigInt(j));if(j*j!==n)d.push(BigInt(n/j));}
  assert.equal(upper228(x,z=>allSmallControl(Number(z)),d),k);control228++;if(n>T)cross228++;
 }
 if(n>T&&v<Infinity)outsideNarrowDifferentCost+=+(v!==k);
}
const seed=JSON.parse(fs.readFileSync('frontier.json','utf8')), base=JSON.parse(fs.readFileSync('survivors.json','utf8')),matrix=JSON.parse(fs.readFileSync('matrix.json','utf8'));
assert.notEqual(N%3n,0n); // checked from the exact factor census
assert.equal(base.length,14335);
assert.equal(hash(base),matrix.results.at(-1).sha256);
const pairs=new Map(seed.map(r=>[r.id,[BigInt(r.a),BigInt(r.b)]]));
const nums=[...new Set([1n,N,...[...pairs.values()].flat()])].sort((a,b)=>a<b?-1:a>b?1:0);
assert.equal(nums.length,28672);
const smallDivs=nums.filter(x=>x>1n&&x<=BigInt(T));
const memo=new Map([[1n,0]]);
for(const n of nums.slice(1)){
 let v=Infinity;
 if(n<=BigInt(T))v=C[Number(n)];
 else for(const a of smallDivs)if(n%a===0n){assert(memo.has(n/a));v=Math.min(v,C[Number(a)]+memo.get(n/a));}
 memo.set(n,v);
}
const known=new Map(nums.slice(1).map(n=>[n,{n,n3:n**3n,n30:n**30n,v12:cost12(n),v19:upper19(n,x=>memo.get(x))}]));
const tit=(z,k)=>k>=24?two*pp(k-24)<z.n3:two<z.n3*pp(24-k);
const extended=(z,k)=>10*k>=19?pp(10*k-19)<z.n30:1n<z.n30*pp(19-10*k);
const wide=new Map;
const in228=(z,k)=>less(z.n,k,25,57);
const can228=(z,k)=>{if(!wide.has(z.n))wide.set(z.n,upper228(z.n,x=>memo.get(x),nums));return wide.get(z.n)<=k;};
const before=base.reduce((s,[_,l,h])=>s+h-l+1,0);
const reject12=[],reject19=[],marginal=[],removed=[],reject228=[],marginal228=[],removed228=[];
const after12=[],after19=[],after228=[]; let applicable228=0,left228=0,right228=0,both228=0;const witnesses228=[];
let applicable12=0,applicable19=0,overlap=0,left12=0,right12=0,left19=0,right19=0,controlsBoth=0;
for(const [id,lo,hi] of base){
 const [a,b]=pairs.get(id).map(n=>known.get(n)),u=[],v=[],w=[];
 for(let t=lo;t<=hi;t++){
  const r=B-t,A=tit(a,t),D=tit(b,r),X=extended(a,t),Y=extended(b,r);
  if(A||D)applicable12++;if(X||Y)applicable19++;
  if(A)assert(X);if(D)assert(Y);
  const a12=A&&a.v12>t,b12=D&&b.v12>r,a19=X&&a.v19>t,b19=Y&&b.v19>r;
  const l=a12||b12,h=a19||b19;
  if(l)assert(h);
  if(a19&&b19)controlsBoth++;
  left12+=+a12;right12+=+b12;left19+=+a19;right19+=+b19;
  const k=id+':'+t;
  if(l)reject12.push(k);else u.push(t);
  if(h)reject19.push(k);else v.push(t);
  if(h&&!l)marginal.push(k);
  if(h&&l)overlap++;
  const J=in228(a,t),K=in228(b,r);if(J||K)applicable228++;
  const a2=J&&!can228(a,t),b2=K&&!can228(b,r),h2=a2||b2;
  left228+=+a2; right228+=+b2; both228+=+(a2&&b2);
  if(h2&&witnesses228.length<12)witnesses228.push([k,...(a2?[[String(a.n),t,wide.get(a.n)]]:[]),...(b2?[[String(b.n),r,wide.get(b.n)]]:[])]);
  if(h)assert(h2);
  if(h2)reject228.push(k);else w.push(t);
  if(h2&&!h)marginal228.push(k);
 }
 if(u.length){assert(u.length===u.at(-1)-u[0]+1);after12.push([id,u[0],u.at(-1)]);}
 if(v.length){assert(v.length===v.at(-1)-v[0]+1);after19.push([id,v[0],v.at(-1)]);}
 else removed.push(id);
 if(w.length){assert(w.length===w.at(-1)-w[0]+1);after228.push([id,w[0],w.at(-1)]);}
 else removed228.push(id);
}
const summarize=(rows)=>({roots:rows.length,allocations:rows.reduce((s,[_,l,h])=>s+h-l+1,0),hash:hash(rows),edge:rows.filter(x=>x[0]==='2'||x[0]==='4')});
console.log(JSON.stringify({source:matrix.results.at(-1).sha256,controls,cross,outsideNarrowDifferentCost,control228,cross228,outer:outer.filter(([x])=>x%3n!==0n).map(([x,k])=>[String(x),k]),smallDivisors:smallDivs.length,before,applicable12,applicable19,rej12:reject12.length,rej19:reject19.length,marginal:marginal.length,overlap,left12,right12,left19,right19,both19:controlsBoth,after12:summarize(after12),after19:summarize(after19),removed,wide:{applicable228,uniqueTargets:wide.size,left228,right228,both228,witnesses228,rejected:reject228.length,marginal:marginal228.length,removed228,after:summarize(after228),rejectHash:hash(reject228),marginalHash:hash(marginal228),first:marginal228.slice(0,20)},ids:{rejected12:hash(reject12),rejected19:hash(reject19),marginal:hash(marginal),first:marginal.slice(0,12)}},null,2));
