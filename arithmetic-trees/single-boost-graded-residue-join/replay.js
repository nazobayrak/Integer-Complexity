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
function exact(c){
 let best=null, pairs=0, ops=0, rootEntries=0, peak=0, live=0;
 function join(t,top){
  const A=new Map(),B=new Map();
  const put=(map,k,v)=>{const prev=map.get(k);if(prev===undefined||v>prev)map.set(k,v)};
  if(typeof t==='number'){
   for(const {e,r,p} of c.cells[t]){
    put(A,e*c.m+r,c.powers[e]);
    if(p)for(let h=e+p;h<=c.room;h+=p)put(B,h*c.m+r,c.powers[h]);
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
      if(top&&r!==c.r)continue;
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
 for(const mp of maps)for(const [key,v] of mp)if(key%c.m===c.r){
  rootEntries++; if(best===null||v>best)best=v;
 }
 return {best,pairs,ops,rootEntries,peak};
}
function raw(c){
 let best=null,tuples=0,matching=0,foldOps=0;
 const rs=[], es=[], ps=[], X=[], D=[];
 function fold(t){
  if(typeof t==='number')return [X[t],D[t]];
  if(typeof t==='bigint')return [t,0n];
  const [a,b]=fold(t[1]),[d,f]=fold(t[2]);
  if(t[0]==='+'){foldOps++;return [a+d,b>f?b:f];}
  foldOps+=3; const l=b*d,r=a*f;return [a*d,l>r?l:r];
 }
 function go(i,sp){
  if(i<c.low.length){
   for(const {e,p,r} of c.cells[i]){
    if(sp+e>c.room)break;
    rs[i]=r;es[i]=e;ps[i]=p;go(i+1,sp+e);
   }return;
  }
  tuples++;
  if(val(c.T,rs,c.m)!==c.r)return;
  matching++;
  for(let j=0;j<c.low.length;j++){
   const e=es[j],p=ps[j],h=p?e+Math.floor((c.room-sp)/p)*p:e;
   X[j]=c.powers[e];D[j]=c.powers[h]-X[j];
  }
  const [x,d]=fold(c.T),v=x+d;foldOps++;
  if(best===null||v>best)best=v;
 }
 go(0,0);
 return {best,tuples,matching,foldOps};
}
function brute(c){
 let best=null;const a=[];
 function f(i,left){
  if(i===c.low.length){const n=val(c.T,a);if(n%c.M===BigInt(c.r)&&(best===null||n>best))best=n;return;}
  for(let j=c.low[i];j<=left;j++){a[i]=c.powers[j];f(i+1,left-j);}
 } f(0,c.room);return best;
}
function bench(rows,timing=false,clock=Date.now){
 const out=[], perf=[];let controls=0;
 for(const [i,row] of rows.entries()){
  for(const m of [18,32,40]){
   const t0=clock(), c=prep(row,m,3),t1=clock();
   let a,b,ta,tb;
   if((i+m)%2===0){const x=clock();a=raw(c);const y=clock();b=exact(c);ta=y-x;tb=clock()-y;}
   else{const x=clock();b=exact(c);const y=clock();a=raw(c);tb=y-x;ta=clock()-y;}
   if(a.best!==b.best)throw Error(row.id+': matched maximum mismatch');
   out.push({id:row.id,m,...a,...b,best:b.best?.toString()??null,excluded:b.best===null||b.best<c.Q});
   perf.push({id:row.id,m,setupMs:t1-t0,enumerateMs:ta,joinMs:tb});
  }
 }
 for(const base of [2,3])for(const m of [4,8,9,12,13,18,25])for(let k=0;k<7;k++){
  const row={tree:k%2?['+',['*',0,1],['+','4',2]]:['*',['+','1',0],['+',1,2]],low:[k%2,0,k%3],room:k+3,Q:'0'};
  for(let r=0;r<m;r++){
   row.Q=String(r);const c=prep(row,m,base),ans=brute(c);
   if(ans!==exact(c).best||ans!==raw(c).best)throw Error('oracle');
   controls++;
  }
 }
 let repeatedRejected=false;
 try{prep({tree:['+',0,0],low:[0],room:3,Q:'1'},8,3);}catch(e){repeatedRejected=e.message.includes('read-once');}
 if(!repeatedRejected)throw Error('shared slot not rejected');
 return timing?perf:{controls,repeatedRejected,out};
}

const rows=require('./rows.json');
console.log(JSON.stringify(bench(rows,process.argv.includes('--timing')),null,2));
