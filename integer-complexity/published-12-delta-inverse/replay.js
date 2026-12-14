'use strict';
const assert=require('node:assert/strict'),hash=x=>require('node:crypto').createHash('sha256').update(x.join('\n')).digest('hex');
const powers=Array.from({length:10000},(_,i)=>3n**BigInt(i)),two=2n**36n;
const E=[0n,1n];for(let k=2;k<=210;k++)E[k]=k%3===0?powers[k/3]:k%3===1?4n*powers[(k-4)/3]:2n*powers[(k-2)/3];
const bands=[[1,11,0],[5,6,5],[7,5,6],[19,3,9],[13,2,8],[55,2,12],[37,1,11],[25,0,10],[17,0,9],[73,0,13]];
const rays=new Map();for(const [c,A,z] of bands)for(let a=0;a<=A;a++){const x=BigInt(c*2**a),k=z+2*a;rays.set(x,Math.min(rays.get(x)??Infinity,k));}
function split3(x){let j=0;while(x%3n===0n){x/=3n;j++;}return [x,j];}
function cost(n){
 if(n===1n)return 1;
 const [x,j]=split3(n);
 let c=(rays.get(x)??Infinity)+3*j;
 for(let a=0;a<=2;a++)for(let b=0;a+b<=2;b++){
  const twoA=2n**BigInt(a),twoB=2n**BigInt(b);
  if(x%twoA)continue;
  const y=x/twoA-1n;
  if(y<1n||y%twoB)continue;
  const [q,l]=split3(y/twoB);
  if(q===1n&&(l>0||b>0))c=Math.min(c,2*(a+b)+3*(l+j)+1);
 }
 return c;
}
function t12(n3,k){return k>=24?two*powers[k-24]<n3:two<n3*powers[24-k];}
function t26(n75,k){return 25*k>=26?powers[25*k-26]<n75:1n<n75*powers[26-25*k];}
const C=[0,1];for(let i=2;i<=3000;i++){
 let c=i;for(let a=1;a<=i/2;a++)c=Math.min(c,C[a]+C[i-a]);
 for(let a=2;a*a<=i;a++)if(i%a===0)c=Math.min(c,C[a]+C[i/a]);
 C.push(c);
}
let nDP=0,nYes=0;
for(let n=1;n<=3000;n++){
 const x=BigInt(n),k=cost(x);
 const inside=t12(x**3n,C[n]);nDP++;
 if(inside){assert.equal(k,C[n]);nYes++;}
 else assert(!(Number.isFinite(k)&&t12(x**3n,k)));
}
const S=new Set;
for(let j=6;j<=60;j++)for(let w=1;w<=12;w++)for(let d=1;d<=25;d++)if(d%3){
 for(const r of [0,1,3])S.add(((BigInt(w)*powers[j]+BigInt(d))*powers[r]).toString());
}
let nTrial=0,nIn=0,positive=0;const old=[],next=[];
for(const id of S){
 const n=BigInt(id),g=E.findIndex(v=>v>=n),c=cost(n),n3=n**3n,n75=n3**25n;assert(g>0);
 for(let b=g;b<=g+2;b++){
  nTrial++;if(t12(n3,b)){nIn++;if(c>b)next.push(id+':'+b);else positive++;}
  if(t26(n75,b)&&c>b){assert(t12(n3,b));old.push(id+':'+b);}
 }
}
const prev=new Set(old);const marginal=next.filter(id=>!prev.has(id));
console.log(JSON.stringify({nDP,nYes,targets:S.size,nTrial,nIn,positive,old:old.length,next:next.length,marginal:marginal.length,oldHash:hash(old),nextHash:hash(next),marginalHash:hash(marginal),first:marginal.slice(0,5)},null,2));
