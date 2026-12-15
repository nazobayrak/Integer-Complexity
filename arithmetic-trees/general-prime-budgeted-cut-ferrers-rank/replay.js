'use strict';
const md=(x,m)=>(x%m+m)%m;
function pow(a,e,p){let z=1;while(e--)z=z*a%p;return z;}
function rank(A,p){
 const a=A.map(x=>x.slice());let r=0;
 for(let j=0;j<a[0].length&&r<a.length;j++){
  let i=r;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
  [a[r],a[i]]=[a[i],a[r]];let z=pow(a[r][j],p-2,p);
  for(let k=r+1;k<a.length;k++)if(a[k][j]){
   let c=a[k][j]*z%p;for(let s=j;s<a[k].length;s++)a[k][s]=md(a[k][s]-c*a[r][s],p);
  }r++;
 }return r;
}
function prefix(A,B,m,t,cap){
 const C=new Map();for(let j=0;j<B.length;j++){
  const [r,w]=B[j],b=C.get(r)??[];b.push([w,j]);C.set(r,b);
 }
 for(const b of C.values())b.sort((a,b)=>a[0]-b[0]);
 const sets=new Map(),W=[];
 for(let i=0;i<A.length;i++){
  const [r,w]=A[i],k=md(t-r,m),b=C.get(k);if(!b)continue;
  let l=0,h=b.length;while(l<h){let s=(l+h)>>1;if(b[s][0]<=cap-w)l=s+1;else h=s;}
  if(!l)continue;
  const seen=sets.get(k)??new Set();
  if(!seen.has(l)){seen.add(l);sets.set(k,seen);W.push([i,b[l-1][1]]);}
 }
 return W;
}
let seed=217653;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>5)%n;};
let fixtures=0,cells=0,cross=0,flds=0,raises=0,lowers=0;
for(let i=0;i<230;i++){
 const m=2+rand(11),t=rand(m);
 const A=Array.from({length:7+rand(31)},()=>[rand(m),1+rand(11)]);
 const B=Array.from({length:7+rand(26)},()=>[rand(m),1+rand(11)]);
 const full=new Set(A.map(([r])=>md(t-r,m)).filter(x=>B.some(([r])=>x===r))).size;
 let old=0;
 for(let cap=0;cap<=24;cap++){
  const M=A.map(([a,w])=>B.map(([b,v])=>Number(md(a+b,m)===t&&w+v<=cap)));
  const W=prefix(A,B,m,t,cap),r=W.length;
  for(const p of [2,3,5,101]){if(rank(M,p)!==r)throw Error('field rank');flds++;}
  for(let j=0;j<W.length;j++)for(let k=j;k<W.length;k++){
   const [a,b]=W[j],[c,d]=W[k];if(!M[a][b]||!M[c][d]||(k!==j&&M[a][d]&&M[c][b]))throw Error('bad diagonal fooling witness');
   cross++;
  }
  if(cap>0&&r<old)lowers++;if(r>full)raises++;old=r;
  cells+=A.length*B.length;fixtures++;
 }
}
const A=Array.from({length:4},(_,i)=>[i%2,2+2*(i>>1)]),B=A;
const example=[4,6,8].map(c=>prefix(A,B,2,0,c).length);
if(example.join(',')!=='2,4,2')throw Error('weighted example');
console.log(JSON.stringify({fixtures,cells,cross,flds,raises,lowers,example}));
