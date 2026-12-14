'use strict';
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

const n=pow3[200]-ph(2,200),B=607,N3=n**3n,s=digit(n);
const types=Array.from({length:44},(_,i)=>i+2).filter(n=>n!==3&&!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(a=>n%a===0&&C[a]+C[n/a]===C[n]));
assert(types.every(n=>!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(x=>n%x===0)),'prime atom domain');
assert(ph(3,4799)<(ph(3,16)-ph(2,16))**300n,'trial defect <7.01 using monotone relative size');
assert(ph(17,15)<ph(16,15)*9n,'unit charge >0.6 at cutoff 16');
const memo=new Map();
function summax(v){
 const trim=v.slice();while(trim.at(-1)===0)trim.pop();const key=trim.join(',');if(memo.has(key))return memo.get(key);
 let m=digit(v.reduce((x,a,i)=>x*ph(types[i],a),1n));
 for(let j=0;j<v.length;j++)if(v[j]){const t=v.slice();t[j]--;m=Math.max(m,summax(t));}
 memo.set(key,m);return m;
}
const cntMemo=new Map;
function oddTerms(A,u){
 if(A===0)return 1;const key=A+':'+u;if(cntMemo.has(key))return cntMemo.get(key);
 let z=0;for(let e=1;e<=A;e++)if(e!==1||u)z=Math.max(z,(2**(e-1)+1)*oddTerms(A-e,u-(e===1?1:0)));cntMemo.set(key,z);return z;
}
function census(M){
 const T=types.filter(x=>x<=M),U=BigInt(M),V=U+1n,W=2n*(U-1n);
 let constTuples=0,raw=0,parity=0;const out=[];
 const ok=(c,p,q=1n)=>c<=B?pow3[B-c]*p>=N3*q:p>=N3*q*pow3[c-B];
 function go(i,v,c,p){
  if(i===T.length){
    for(let a=0;a<=12;a++){const ua=p*V**BigInt(3*a),du=U**BigInt(3*a);if(!ok(c+a,ua,du))break;
    for(let h=0;h<=12-a;h++){if(!ok(c+a,ua*V**BigInt(3*h),du*W**BigInt(3*h)))break;
     constTuples++;
     const f=summax(v);
     if(f*2**(a+h)<s)continue;
     raw++;
     if(f*oddTerms(a+h,v[0])<s)continue;
     parity++;out.push({v,a,h,f,t:oddTerms(a+h,v[0])});
    }}
    return;
  }
  for(let a=0;c+a*C[T[i]]<=B;a++){
   const c1=c+a*C[T[i]],p1=p*ph(T[i],3*a);if(!ok(c1,p1))break;go(i+1,[...v,a],c1,p1);
  }
 }
 go(0,[],0,1n);
 return {M,T,constTuples,raw,parity,out};
}
const results=[16,20,24,28,32,36,40,45].map(census);


const singCache=new Map;
function singleton(q,mode){
 const key=q+':'+mode;if(singCache.has(key))return singCache.get(key).length!==0;const hits=[];
 for(let i=0;3*i<=B;i++){
 const f=mode?pow3[i]+q:1n+q*pow3[i];
 if(f>45n&&n%f===0n&&(!mode||i>=1))hits.push(f);
 }
 singCache.set(key,hits);return hits.length!==0;
}
const vp=(x,p)=>{let c=0;while(!(x%p)){c++;x/=p;}return c;};
function parts(A,max=A){if(!A)return [[]];return Array.from({length:Math.min(A,max)},(_,i)=>i+1).flatMap(e=>parts(A-e,e).map(r=>[e,...r]));}
const P=new Map([[1,[[0,1]]]]);
function patterns(e){
 if(P.has(e))return P.get(e);
 const O=new Map();
 for(const partition of parts(e-1)){
  function rec(i,off,masks){
   if(i===partition.length){const a=[0,...masks.map(x=>x|1)].sort((x,y)=>x-y);O.set(a.join(','),a);return;}
   for(const p of patterns(partition[i]))rec(i+1,off+partition[i],p.flatMap(x=>masks.map(y=>y|(x<<off))));
  }
  rec(0,1,[0]);
 }
 const o=[...O.values()];P.set(e,o);return o;
}
function cover(row,T){
 const {v,a,h,f}=row,A=a+h;
 const odd=[];for(let i=1;i<v.length;i++)for(let j=0;j<v[i];j++)odd.push(BigInt(T[i]));
 if(A>8||odd.length>2||v[0]>34)throw Error('unexpected bounds');
 const u=v[0],vals=Array.from({length:u+1},(_,a)=>Array.from({length:1<<odd.length},(_,mask)=>digit(odd.reduce((p,x,k)=>mask>>k&1?p*x:p,ph(2,a)))));
 let allocations=0,largest=0,shapes=0,excludedShapes=0,divisorPruned=0,jointPruned=0,rootPruned=0,jointAbove=[];
 for(const partition of parts(A)){
  const c=partition.reduce((p,e)=>p*(2**(e-1)+1),1);
  const single=partition.filter(x=>x===1).length;
  if(c*f<s||single>u){excludedShapes++;continue;}
  // A nonunit addition can be represented by an oriented unit histogram only at a singleton odd block with no odd atoms.
  if(h>0&&(!partition.every(e=>e===1)||odd.length||h!==1))throw Error('unsupported nonunit row');
  const floor=[];
  for(const e of partition)for(let k=0;k<e;k++)floor.push(e===1?1:0);
  function choose(j,off,local,all){
   if(j<partition.length){
    for(const p of patterns(partition[j])){
     const P=p.map(x=>x<<off);
     choose(j+1,off+partition[j],[...local,P],P.flatMap(x=>all.map(y=>x|y)));
    }
    return;
   }
   shapes++;
   const count=Array(A).fill(0);
   const slots=Array(odd.length).fill(0);
   function two(i,left){
    if(i===A){
     if(left!==0)return;
     let bmask=0;for(let j=0;j<A;j++)if(count[j])bmask|=1<<j;
     if(local.some(p=>p.filter(x=>!(x&bmask)).length%2!==1))return;
     const scaled=all.map(term=>{let q=0;for(let j=0;j<A;j++)if(term>>j&1)q+=count[j];return q;});
     oddAlloc(0,scaled);
     return;
    }
    for(let c=floor[i];c<=left;c++){count[i]=c;two(i+1,left-c);}
   }
   function oddAlloc(j,p){
    if(j===odd.length){
     for(let j=0;j<odd.length;j++)if(slots[j]===A&&odd.filter((x,k)=>x===odd[j]&&slots[k]===A).length>vp(n,odd[j]))return;
     let missed=0; for(let idx=0,off=0;idx<partition.length;off+=partition[idx++]){ if(partition[idx]!==1)continue;const coeff=odd.reduce((z,p,j)=>slots[j]===off?z*p:z,ph(2,count[off]));if(!singleton(coeff,0)){if(!h||!singleton(coeff,1)||++missed>h){divisorPruned++;return;}} }
     allocations++;let v=0;for(let i=0;i<all.length;i++){let mask=0;for(let j=0;j<odd.length;j++)if(slots[j]===A||(all[i]>>slots[j]&1))mask|=1<<j;v+=vals[p[i]][mask];}
     if(v>=s){if(partition.length===1&&h===0){let ext=1n,fac=ph(2,count[0]);for(let i=0;i<odd.length;i++){if(slots[i]===A)ext*=odd[i];else if(slots[i]===0)fac*=odd[i];}if(n%ext!==0n||(n/ext-1n)%fac!==0n){rootPruned++;return;}}if(!joint(count,slots,partition,local,h)){jointPruned++;return;} if(jointAbove.length<5)jointAbove.push([partition,count.slice(),slots.slice()]);}largest=Math.max(largest,v);return;
    }
    for(let i=0;i<=A;i++){slots[j]=i;oddAlloc(j+1,p);}
   }
   two(0,u);
  }
  choose(0,0,[],[0]);
 }

 function joint(count,slots,partition,local,h){
  const cand=[];let bits=[0],ext=1n;
  for(let j=0;j<odd.length;j++)if(slots[j]===A)ext*=odd[j];
  if(n%ext)return false;
  for(let j=0,off=0;j<partition.length;off+=partition[j++]){
   if(partition[j]===1){
    const u=odd.reduce((z,p,i)=>slots[i]===off?z*p:z,ph(2,count[off]));
    const unit=(singleton(u,0),singCache.get(u+':0'));
    const nu=h?(singleton(u,1),singCache.get(u+':1')):[];
    cand.push(unit.map(p=>[p,0]).concat(nu.map(p=>[p,1])));
   }else bits=local[j].flatMap(x=>bits.map(y=>x|y));
  }
  let allowed=0;for(const m of bits){let c=1n;for(let i=0;i<A;i++)if(m>>i&1)c*=ph(2,count[i]);for(let i=0;i<odd.length;i++)if(slots[i]!==A&&(m>>slots[i]&1))c*=odd[i];allowed+=digit(c);}
  cand.sort((a,b)=>a.length-b.length);
  const walk=(j,v,used)=>{if(j===cand.length)return bits.length===1?v===1n:digit(v)<=allowed;
    for(const [f,k] of cand[j])if(used+k<=h&&v%f===0n&&walk(j+1,v/f,used+k))return true;return false;};
  return walk(0,n/ext,0);
 }

 return {...row,allocations,largest,shapes,excludedShapes,divisorPruned,jointPruned,rootPruned,jointAbove};
}
const base=results.at(-1),replayed=base.out.map(r=>cover(r,base.T));
console.log(JSON.stringify({targetDigits:s,census:results.map(({out,...a})=>a),replayed,survivors:replayed.filter(x=>x.largest>=s)}));
