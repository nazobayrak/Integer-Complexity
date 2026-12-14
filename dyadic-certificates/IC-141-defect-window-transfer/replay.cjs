'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const exact=(file)=>JSON.parse(fs.readFileSync(file,'utf8'),(k,v,c)=>typeof v==='number'&&!Number.isSafeInteger(v)?BigInt(c.source):v);
const lo=fs.readFileSync('defect228.cjs','utf8'),hi=fs.readFileSync('defect3279.cjs','utf8');
function segment(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i);return s.slice(i,j);}
const low=lo.slice(0,lo.indexOf('function allSmallControl('));
const core=segment(hi,'const ratioCache','const oldMemo')+segment(hi,'const smallPrime','const fact=')+segment(hi,'function exactSmooth','const directMatched').replace('const put=','const keep=').replace('put(coef,','keep(coef,');
const {quick,factor,divs,exactSmooth,nofactor228,upper3279,cost12,inside12}=Function('require',low+core+';return {quick,factor,divs,exactSmooth,nofactor228,upper3279,cost12,inside12};')(require);
const R=5530938789318110898198342825557629341761n,R2=R-2n, Y=R2/1733n;
const old=exact('r-products.json'),newer=exact('rminus2-products.json');
assert(BigInt(newer.n)===Y&&newer.b===236);
const RF=[47n,139n,178481n,2796203n,168749965921n,10052678938039n];
const F=[3n,7n,197n,1733n,4664509977443441n,165389807681234219n]; // fully prime-certified by the pinned exact replays
assert.equal(RF.reduce((x,y)=>x*y,1n),R);assert.equal(F.reduce((x,y)=>x*y,1n),R2);
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const scopes=[['R',R,261,old.final[String(R)].P,RF,31],['R-2',R2,259,newer.parentFinal.P,F,26],['Y',Y,236,newer.final.P,F.filter(x=>x!==1733n),2]];
const all=[];
for(const [label,n,B,rows,primes,roots] of scopes){
 assert.equal(rows.length,roots);
 const cache=new Map(),out=[],rej=[],ids=[],removed=[];
 function query(z,k,v){
  if(![inside12(z,k),quick(z,k,25,57),quick(z,k,1000,3279)][v])return [false,false];
  if(!cache.has(z))cache.set(z,[]);
  const a=cache.get(z);
  if(a[v]===undefined)a[v]=v===0?cost12(z):v===1?nofactor228(z):upper3279(z,exactSmooth(z),divs(factor(z,primes)));
  return [true,a[v]>k];
 }
 const counts=[0,1,2].map(()=>({left:0,right:0,overlap:0,inWindow:0,excluded:0}));
 for(const [raw,capB,capA] of rows){
  const a=BigInt(raw);assert(a>1n&&a*a<=n&&n%a===0n);
  const b=n/a, rr=[];
  for(let k=B-capB;k<=capA;k++){
   assert(k>0&&B-k>0);const id=[String(a),k];
   ids.push(id);
   const res=counts.map((v,i)=>{const [u,l]=query(a,k,i),[x,r]=query(b,B-k,i);
    if(u||x)v.inWindow++;if(l)v.left++;if(r)v.right++;if(l&&r)v.overlap++;if(l||r)v.excluded++;
    return l||r;
   });
   if(res[0])assert(res[1]);if(res[1])assert(res[2]);if(!res[2])rr.push(k);else rej.push([id,res]);
  }
  if(!rr.length)removed.push(String(a));else{assert.equal(rr.length,rr.at(-1)-rr[0]+1);out.push([String(a),rr[0],rr.at(-1)]);}
 }
 all.push({label,target:String(n),B,before:{roots,allocations:ids.length,hash:hash(ids)},after:{roots:out.length,allocations:ids.length-rej.length,rows:out},counts,removed,rejected:rej});
}
console.log(JSON.stringify({all},null,2));
