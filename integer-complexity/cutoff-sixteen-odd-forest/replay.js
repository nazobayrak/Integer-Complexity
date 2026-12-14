'use strict';
const useSym=!process.argv.includes('--ordered'), timingStart=process.hrtime.bigint();
const assert=(z,m)=>{if(!z)throw Error(m);};
const N=3500,ph=(p,e)=>BigInt(p)**BigInt(e),C=[0,1];
for(let i=2;i<=N;i++){let c=i;for(let j=1;2*j<=i;j++)c=Math.min(c,C[j]+C[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)c=Math.min(c,C[j]+C[i/j]);C[i]=c;}
assert(C[2]===2&&C[5]===5&&C[6]===5&&C[7]===6&&C[4]===4,'small atom cost');
const pow3=Array.from({length:12500},(_,j)=>3n**BigInt(j));
const pow8=Array.from({length:50},(_,i)=>8n**BigInt(3*i));
const pow7=Array.from({length:50},(_,i)=>7n**BigInt(3*i));
const pow5=Array.from({length:50},(_,i)=>5n**BigInt(3*i));
const pow4=Array.from({length:50},(_,i)=>4n**BigInt(3*i));
function digit(x){let s=0;while(x){s+=Number(x%3n);x/=3n;}return s;}
function affordable(n3,b,c,w,v=1n){
 return b>=c ? pow3[b-c]*w>=n3*v : w>=n3*v*pow3[c-b];
}
const M=new Map;
function monom(u,v,w){
 const k=[u,v,w].join('/');if(M.has(k))return M.get(k);
 let m=digit(ph(2,u)*ph(5,v)*ph(7,w));
 if(u)m=Math.max(m,monom(u-1,v,w));if(v)m=Math.max(m,monom(u,v-1,w));if(w)m=Math.max(m,monom(u,v,w-1));M.set(k,m);return m;
}
function needed(s,m){let a=0;while(m<s){a++;m*=2;}return a;}
function check(n3,s,b,mode){
 let count=0;
 for(let u=0;u*2<=b;u++){
 const p8=8n**BigInt(u);if(!affordable(n3,b,2*u,p8))break;
 if(mode<2){const a=needed(s,mode===0?1+2*u:monom(u,0,0));count++;if(a<=b-1&&affordable(n3,b,2*u+a,p8*pow5[a],pow4[a]))return [true,count];continue;}
 for(let v=0;2*u+5*v<=b;v++){
 const p85=p8*125n**BigInt(v), c=2*u+5*v;if(!affordable(n3,b,c,p85))break;
 for(let w=0;c+6*w<=b;w++){
 const p857=p85*343n**BigInt(w), d=c+6*w;if(!affordable(n3,b,d,p857))break;
 const a=needed(s,monom(u,v,w));count++;
 if(a<=b-1&&affordable(n3,b,d+a,p857*pow8[a],pow7[a]))return [true,count];
 }
 }
 }
 return [false,count];
}

const n=pow3[200]-ph(2,200),b=606, N3=n**3n, d0=digit(n);
assert(ph(10,15)<ph(9,16),'unit add cutoff charge >0.6');assert((ph(3,16)-ph(2,16))**300n>ph(3,4799),'trial defect less than 6.01');
const W=[2,5,7,11,13],cost=[2,5,6,8,8];
const costs16=[0,1,2,3,4,5,5,6,6,6,7,8,7,8,8,8,8];
assert(costs16.every((c,n)=>C[n]===c),'exact small atom costs');
const memo=new Map;
function dsmax(t){const k=t.join(',');if(memo.has(k))return memo.get(k);let z=digit(t.reduce((p,x,i)=>p*ph(W[i],x),1n));for(let i=0;i<t.length;i++)if(t[i]){const v=t.slice();v[i]--;z=Math.max(z,dsmax(v));}memo.set(k,z);return z;}
function census(M){
 const P=W.filter(x=>x<=M), R=[];
 const Q=BigInt(M+1),U=BigInt(M), num2=BigInt(2*(M-1)),den2=Q;
 const base3=[1n];for(let i=1;i<=640;i++)base3.push(base3.at(-1)*3n);
 const ok=(c,x,y)=>c<=b?base3[b-c]*x>=N3*y:x>=N3*y*base3[c-b];
 let all=0,top=0;
 function rec(j,t,c,p){
  if(j===P.length){
   for(let a=0;a<=11;a++){if(!ok(c+a,p*Q**BigInt(3*a),U**BigInt(3*a)))break;
    for(let h=0;h+a<=11;h++){if(!ok(c+a,p*Q**BigInt(3*a)*den2**BigInt(3*h),U**BigInt(3*a)*num2**BigInt(3*h)))break;
     all++;let k=dsmax(t)*2**(a+h);top=Math.max(top,k);if(k>=d0)R.push([t,a,h,dsmax(t)]);
    }}
   return;
  }
  for(let i=0;c+i*cost[j]<=b;i++){const np=p*ph(P[j],3*i),nc=c+i*cost[j];if(!ok(nc,np,1n))break;const v=t.slice();v[j]=i;rec(j+1,v,nc,np);}
 }
 rec(0,[0,0,0,0,0],0,1n);return {M,all,top,rows:R};
}
const out=[9,10,12,16].map(census), timingSetup=process.hrtime.bigint();

const vp=(n,p)=>{let c=0;while(n%p===0n){n/=p;c++;}return c;};
const field=[2n,5n,7n,11n,13n].map(p=>vp(n,p));
const capShape=(e)=>2**(e-1)+1;
function parts(A,m=A){
 if(A===0)return [[]];return Array.from({length:Math.min(A,m)},(_,i)=>i+1).flatMap(a=>parts(A-a,a).map(t=>[a,...t]));
}
const patterns={
 1:[ [0,1] ],
 2:[ [0,1,3] ],
 3:[ [0,1,3,7], [0,1,3,5,7] ],
};
const stats=[];
function shapeOptions(e,f,uMax,extraAllowed){
 const key=e+':'+f+':'+uMax+':'+extraAllowed;if(cache.has(key))return cache.get(key);
 const options=new Map;
 for(const pat of patterns[e]){
  const u=Array(e).fill(0);
  function emit(){
   const us=pat.map(mask=>u.reduce((z,v,i)=>z+(mask>>i&1?v:0),0));
   if(us.filter(i=>i===0).length%2!==1)return;
   const nr=u.reduce((z,j)=>z+j,0);
   for(let s=-1;s<(extraAllowed?e:0);s++){
    const y=s<0?0:1;
    const hist=us.map((w,j)=>[w,s>=0&&(pat[j]>>s&1)?1:0]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    const z=nr+';'+y+';'+hist.map(v=>v.join(',')).join('|');
    if(!options.has(z))options.set(z,{nr,y,hist,e,key:z});
   }
  }
  function digits(i,rem){
   if(i===e){emit();return;}
   for(let j=0;j<=rem;j++){u[i]=j;digits(i+1,rem-j);}
  }
  digits(0,uMax);
 }
 const o=[...options.values()].sort((a,b)=>a.key.localeCompare(b.key));cache.set(key,o);return o;
}
const cache=new Map;
function cover(t,a,h,m){
 if(h!==0||t.slice(1).reduce((x,y)=>x+y,0)>1)throw Error('unproved coverage shape');
 const u=t[0],fq=t.findIndex((c,i)=>i>0&&c>0),p=fq===-1?1n:BigInt(W[fq]),b=fq===-1?0:1,extMax=fq<0?0:Math.min(1,field[fq]), n3=n**3n;
 const ds=Array.from({length:u+1},(_,i)=>[digit(ph(2,i)),digit(ph(2,i)*p)]);
 let best=0,count=0,shapeIDs=0,pruned=0,maxFixed=[];
 for(const sizes of parts(a)){
  if(sizes.reduce((j,e)=>j*capShape(e),1)*m<d0){pruned++;continue;}
  if(sizes.some(e=>!patterns[e]))throw Error('unhandled shape '+sizes);
  const opt=sizes.map(e=>shapeOptions(e,fq,u,b)), B=[];
  let local=0,cases=0;
  function rec(i,R,F,lim){
   if(i===sizes.length){
    if(R!==0||F>extMax)return;
    cases++;count++;let s=0;
    function terms(j,pow,wp){
     if(j===B.length){s+=ds[pow][wp];return;}
     for(const [a,b] of B[j].hist)terms(j+1,pow+a,wp+b);
    }
    terms(0,0,F);if(s>local)local=s;if(s>best)best=s;return;
   }
   for(let j=lim;j<opt[i].length;j++){const z=opt[i][j];if(z.nr>R||z.y>F)continue;
    B[i]=z;rec(i+1,R-z.nr,F-z.y,useSym&&sizes[i]===sizes[i+1]?j:0);}
  }
  rec(0,u,b,0);shapeIDs++;maxFixed.push([sizes,cases,local]);
 }
 return {t,a,h,m,best,count,shapeIDs,pruned,maxFixed};
}
const expanded=out.at(-1).rows.map(r=>cover(...r));
const summary={censuses:out.map(({M,all,top,rows})=>({M,all,top,survive:rows.length})),field,expanded,unresolved:expanded.filter(x=>x.best>=d0)};
const matched={...summary,expanded:expanded.map(({count,maxFixed,...item})=>({...item,maxFixed:maxFixed.map(([parts,_,m])=>[parts,m])})),unresolved:summary.unresolved.map(z=>z.t)};
console.log(JSON.stringify(matched));
console.error(JSON.stringify({useSym,matchedObligations:expanded.length,allocationCount:expanded.reduce((k,v)=>k+v.count,0),setupMs:Number(timingSetup-timingStart)/1e6,replayMs:Number(process.hrtime.bigint()-timingSetup)/1e6,rssKiB:process.resourceUsage().maxRSS}));