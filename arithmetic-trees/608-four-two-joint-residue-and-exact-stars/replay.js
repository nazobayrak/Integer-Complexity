'use strict';
const assert=(z,m)=>{if(!z)throw Error(m);};
const N=45,ph=(p,e)=>BigInt(p)**BigInt(e),C=[0,1];
for(let i=2;i<=N;i++){let c=i;for(let j=1;2*j<=i;j++)c=Math.min(c,C[j]+C[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)c=Math.min(c,C[j]+C[i/j]);C[i]=c;}
assert(C[2]===2&&C[5]===5&&C[6]===5&&C[7]===6&&C[4]===4,'small atom cost');
const pow3=Array.from({length:1000},(_,j)=>3n**BigInt(j));
function digit(x){let s=0;while(x){s+=Number(x%3n);x/=3n;}return s;}
const n=pow3[200]-ph(2,200),B=608,N3=n**3n,s=digit(n);
const types=Array.from({length:44},(_,i)=>i+2).filter(n=>n!==3&&!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(a=>n%a===0&&C[a]+C[n/a]===C[n]));
assert(types.every(n=>!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(x=>n%x===0)),'prime atom domain');
assert(ph(3,4799)<(ph(3,16)-ph(2,16))**300n,'trial defect <7.01 using monotone relative size');
assert(ph(46,15)<ph(45,15)*9n,'unit charge >0.6 at cutoff 45');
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
    for(let a=0;a<=14;a++){const ua=p*V**BigInt(3*a),du=U**BigInt(3*a);if(!ok(c+a,ua,du))break;
    for(let h=0;h<=14-a;h++){if(!ok(c+a,ua*V**BigInt(3*h),du*W**BigInt(3*h)))break;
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
const results=[45].map(census);



const part=(a,m=a)=>a?Array.from({length:Math.min(a,m)},(_,i)=>i+1).flatMap(e=>part(a-e,e).map(r=>[e,...r])):[[]];
const val=(x,p)=>{let c=0;while(x%p===0n){c++;x/=p;}return c;};
const rr=new Map,hh=new Map,bb=new Map;
const sg=h=>(h[0]%2)*2+h.reduce((a,b)=>a+b,0)%2;
function pareto(hs){
 const U=[...new Map(hs.map(h=>[h.join(','),h])).values()].sort((a,b)=>b.reduce((x,y)=>x+y)-a.reduce((x,y)=>x+y));
 const out=[];for(const h of U)if(!out.some(k=>sg(k)===sg(h)&&k.every((v,i)=>v>=h[i])))out.push(h);
 return out;
}
const shift=(a,j,k)=>Array.from({length:k+1},(_,i)=>a[i-j]||0);
const add=(a,b,u)=>Array.from({length:u+1},(_,j)=>(a[j]||0)+(b[j]||0));
function mul(a,b,k){const c=Array(k+1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)if(i+j<=k)c[i+j]+=a[i]*b[j];return c;}
function H(e,u){const k=e+':'+u;if(hh.has(k))return hh.get(k);let out=[];
 if(!e)out=[shift([1],u,u)];else for(let a=0;a<=u;a++){
  for(const q of R(e,a,false))out.push(shift(q,u-a,u));
  for(let i=1;i<e;i++)for(const q of R(i,a,false))for(const r of H(e-i,u-a))out.push(mul(q,r,u));
 }
 const h=pareto(out);hh.set(k,h);return h;
}
function R(e,u){const k=[e,u].join(':');if(rr.has(k))return rr.get(k);const out=[];
 for(let i=0;i<e;i++)for(let j=0;j<=u;j++)for(const a of H(i,j))for(const b of H(e-1-i,u-j))out.push(add(a,b,u));
 const h=pareto(out);rr.set(k,h);return h;
}
function Bk(parts,u,parity){
 const key=parts.join(',')+'@'+u+'@'+parity;if(bb.has(key))return bb.get(key);
 const e=parts[0],r=[];
 if(!e){if(u===0)r.push([1]);}
 else for(let j=0;j<=u;j++)for(const h of R(e,j))if(!parity||(parity===1?h[0]%2:h.reduce((a,b)=>a+b,0)%2))for(const t of Bk(parts.slice(1),u-j,parity))r.push(mul(h,t,u));
 const p=pareto(r);bb.set(key,p);return p;
}
function weight(row,j){
 const c=row.v.slice(),u=c[j];let csv=[];c[j]=0;
 for(let k=0;k<=u;k++){
 let w=0; const rec=(i,p)=>{if(i===c.length){w=Math.max(w,digit(p));return;}
  for(let r=0;r<=c[i];r++)rec(i+1,p*ph(types[i],r));};
 rec(0,ph(types[j],k));csv.push(w);
 }return csv;
}
function checkH(row,j,parts,enhanced){const u=row.v[j],p=BigInt(types[j]),V=val(n,p),w=weight(row,j);
 let best=0;
 for(const l of parts)for(let i=0;i<=Math.min(u,V);i++)for(const h of Bk(l,u-i,enhanced?(j===0?1:row.v[0]===0?2:0):0)){
  let v=0;for(let j=0;j<h.length;j++)v+=h[j]*w[i+j];
  best=Math.max(best,v);
 }
 return best;
}

const OO=new Map;
function brute(e,u){
 const k=e+':'+u;if(OO.has(k))return OO.get(k);
 const out=new Map, ins=h=>out.set(h.join(','),h);
 if(e===0)ins(shift([1],u,u));
 if(e)for(let i=0;i<e;i++)for(let j=0;j<=u;j++)for(const a of brute(i,j))for(const b of brute(e-i-1,u-j))ins(add(a,b,u));
 for(let i=0;i<=e;i++)for(let j=0;j<=u;j++){
  if(i+j===0||i+j===e+u)continue;
  for(const a of brute(i,j))for(const b of brute(e-i,u-j))ins(mul(a,b,u));
 }
 const o=[...out.values()];OO.set(k,o);return o;
}
let oracleH=0,oracleR=0,oracleRaw=0;
const norm=Q=>Q.map(x=>x.join(',')).sort().join(';');
for(let e=0;e<=5;e++)for(let u=0;u<=3;u++){
 const o=brute(e,u);oracleRaw+=o.length;assert(norm(pareto(o))===norm(H(e,u)),'H enumeration mismatch');
 oracleH++;
 if(e){
  const r=[];for(let i=0;i<e;i++)for(let j=0;j<=u;j++)for(const a of brute(i,j))for(const b of brute(e-i-1,u-j))r.push(add(a,b,u));
  assert(norm(pareto(r))===norm(R(e,u)),'R enumeration mismatch');oracleR++;
 }
}

const fresh=results[0];
let examined=0,eliminated=0,nonunit=0,baseElim=0,cov8=0;const filters=[], survivors=[];
for(const row of fresh.out){
 const A=row.a+row.h;
 if(A>8){survivors.push(row);continue;}
 const parts=part(A).filter(l=>l.filter(x=>x===1).length<=row.v[0]&&row.f*l.reduce((v,e)=>v*(2**(e-1)+1),1)>=s);
 const J=row.v.flatMap((u,j)=>u>=1&&u<=5?[j]:[]);
 if(!J.length){survivors.push(row);continue;}
 examined++;if(A===8)cov8++;let min=Infinity,minB=Infinity,atom=0;
 for(const j of J){const o=checkH(row,j,parts,false),z=checkH(row,j,parts,true); if(z>o)throw Error('parity refinement');minB=Math.min(minB,o);if(z<min){min=z;atom=types[j];}}
 if(minB<s)baseElim++;
 if(min<s){eliminated++;if(row.h)nonunit++; filters.push({row,min,minB,atom});}
 else survivors.push(row);
}
const summary={oracleH,oracleR,oracleRaw,targetDigits:s,checked:fresh.constTuples,raw:fresh.raw,parity:fresh.parity,examined,eliminated,baseElim,cov8,nonunit,after:survivors.length,state:[rr.size,hh.size,bb.size]};

function forests(A,m=A){if(!A)return [[]];return Array.from({length:Math.min(A,m)},(_,i)=>i+1).flatMap(e=>forests(A-e,e).map(r=>[e,...r]));}
const trees=new Map;
function shapes(e){
 if(trees.has(e))return trees.get(e);
 const out=[];
 for(const Q of forests(e-1)){
  function walk(i,off,child,masks){
   if(i===Q.length){out.push({masks:[0,...masks.map(x=>1|x)],child});return;}
   for(const q of shapes(Q[i]))walk(i+1,off+Q[i],[...child,{at:off,A:Q[i],node:q}],q.masks.flatMap(j=>masks.map(z=>z|(j<<off))));
  }walk(0,1,[],[0]);
 }
 trees.set(e,out);return out;
}
const cot=new Map;
function singletonDiv(Q,c) {
 const key=Q+':'+c;if(cot.has(key))return cot.get(key);
 const b=[];for(let j=0;3*j<=B;j++){const x=1n+c*pow3[j];if(x>45n&&Q%x===0n)b.push(x);}
 cot.set(key,b);return b;
}
function fair(row){
 const A=row.a,odd=[];for(let i=1;i<row.v.length;i++)for(let j=0;j<row.v[i];j++)odd.push(BigInt(types[i]));
 let shapesCt=0,allocation=0,dig=0,rootDigit=0,valuation=0,joint=0;
 const examples=[];
 for(const P of forests(A)){
  if(P.some(x=>x===1)||P.reduce((p,x)=>p*(1+2**(x-1)),row.f)<s)continue;
  function build(i,off,masks,baseBlocks){
   if(i<P.length){for(const t of shapes(P[i]))if(t.masks.length%2===1)build(i+1,off+P[i],t.masks.flatMap(x=>masks.map(y=>y|(x<<off))),[...baseBlocks,t]);return;}
   shapesCt++;
   const slots=[];function set(j,L,E){
    if(j<odd.length){
     for(let k=(j&&odd[j]===odd[j-1]?slots.at(-1):0);k<=A;k++){
      const ex=k===A?E*odd[j]:E;if(n%ex)continue;
      slots.push(k);set(j+1,k===A?L:L*odd[j],ex);slots.pop();
     }return;
    }
    allocation++;
    const coeff=m=>odd.reduce((x,p,j)=>slots[j]!==A&&(m>>slots[j]&1)?x*p:x,1n);
    if(masks.reduce((z,m)=>z+digit(E*coeff(m)),0)<s)return;
    dig++;
    if(P.length!==1){rootDigit++;valuation++;joint++;return;}
    const Q=n/E-1n;
    if(digit(Q)>masks.filter(m=>m&1).reduce((z,m)=>z+digit(coeff(m)),0))return;
    rootDigit++;
    const singles=baseBlocks[0].child.filter(t=>t.A===1);
    if(Q%(2n**BigInt(singles.length))!==0n)return;
    valuation++;
    const choices=singles.map(t=>singletonDiv(Q,coeff(1<<t.at))).sort((a,b)=>a.length-b.length);
    function match(j,q){if(j===choices.length)return true;
     return choices[j].some(f=>q%f===0n&&match(j+1,q/f));}
    if(!match(0,Q))return;
    joint++;if(examples.length<3)examples.push({E:String(E),masks,child:baseBlocks[0].child,slots:slots.slice()});
   }set(0,1n,1n);
  }build(0,0,[0],[]);
 }
 return {row,shapesCt,allocation,dig,rootDigit,valuation,joint,examples};
}
const sub=survivors.filter(r=>r.v[0]===0);
assert(sub.every(r=>!r.h&&r.a<=7),'all-odd scope changed');
const checked=sub.map(fair);


const moduli=[27,64,125,128,243], jointMod=[864,3456];
const spans=new Map();
function exps(m,c,min){
 const key=[m,c,min].join(':');
 if(spans.has(key))return spans.get(key);
 const out=Array(m).fill(Infinity);
 for(let j=min;j<=202;j++){const r=Number(c*pow3[j]%BigInt(m));if(out[r]>j)out[r]=j;}
 spans.set(key,out);return out;
}
const finite=new WeakMap();
function support(a){if(!finite.has(a)){const s=[];for(let i=0;i<a.length;i++)if(Number.isFinite(a[i]))s.push(i);finite.set(a,s);}return finite.get(a);}
function convolve(a,b,m){
 const x=Array(m).fill(Infinity),ys=support(b);
 for(const i of support(a))for(const j of ys){let k=i*j%m,v=a[i]+b[j];if(v<x[k])x[k]=v;}
 return x;
}
const memoJoint=new Map();
function keyJoint(t,off,co){return String(co(1<<off))+'('+t.child.map(x=>keyJoint(x.node,off+x.at,co)).sort().join(',')+')';}
function readTree(t,off,m,co){
 const key=m+':'+keyJoint(t,off,co);if(memoJoint.has(key))return memoJoint.get(key);
 const c=co(1<<off);
 let min=0;if(!t.child.length)while(1n+c*pow3[min]<=45n)min++;
 let h=exps(m,c,min);
 for(const x of t.child)h=convolve(h,readTree(x.node,off+x.at,m,co),m);
 const r=[...h.slice(-1),...h.slice(0,-1)];memoJoint.set(key,r);return r;
}
function testProduct(nest,Q,co,room,m){
 if(!nest.length)return Q%BigInt(m)===1n&&room>=0;
 let d=readTree(nest[0].t,nest[0].off,m,co);
 for(const o of nest.slice(1))d=convolve(d,readTree(o.t,o.off,m,co),m);
 return d[Number(Q%BigInt(m))]<=room;
}

function censusStar(row){
 const A=row.a,u=row.v[0],odd=[];for(let j=1;j<row.v.length;j++)for(let k=0;k<row.v[j];k++)odd.push(BigInt(types[j]));
 const pDigit=new Map;
 const d=(c)=>{if(!pDigit.has(c))pDigit.set(c,digit(c));return pDigit.get(c);};
 const counts={shapes:0,placed:0,digit:0,topJoint:0,childDigit:0,val:0,childJoint:0,modPass:moduli.map(x=>0),modUnion:0,jointPrefix:0,jointCRT:0,assignIndependent:0,assignPrefix:0,assignJoint:0};
 const tests=[],modSurvivors=[],jointSurvivors=[];
 for(const P of forests(A)){
  if(P.filter(x=>x===1).length>u||row.f*P.reduce((c,e)=>c*(1+2**(e-1)),1)<s)continue;
  function forest(parts,off,items,ms) {
   if(parts.length){
    for(const t of shapes(parts[0]))forest(parts.slice(1),off+parts[0],[...items,{A:parts[0],off,t}],t.masks.flatMap(x=>ms.map(y=>y|(x<<off))));
    return;
   }
   if(row.f*ms.length<s)return;
   counts.shapes++;
   const tw=[],pos=[];
   function choose2(j,left,word){
    if(j<A){for(let e=0;e<=left;e++){tw.push(e);choose2(j+1,left-e,word|(e?1<<j:0));tw.pop();}return;}
    if(left||items.some(t=>t.t.masks.filter(m=>!((m<<t.off)&word)).length%2===0))return;
    const p2=Array.from({length:1<<A},(_,m)=>{let z=0;for(let j=0;j<A;j++)if(m>>j&1)z+=tw[j];return 2n**BigInt(z);});
    function placeOdd(i,E) {
     if(i<odd.length){
      for(let z=(i&&odd[i]===odd[i-1]?pos.at(-1):0);z<=A;z++){
       const e=z===A?E*odd[i]:E;if(n%e)continue;
       pos.push(z);placeOdd(i+1,e);pos.pop();
      }return;
     }
     counts.placed++;
     const co=m=>odd.reduce((p,x,j)=>pos[j]!==A&&(m>>pos[j]&1)?p*x:p,p2[m]);
     if(ms.reduce((t,m)=>t+d(E*co(m)),0)<s)return;
     counts.digit++;
     let compulsory=[],nest=[];
     for(const o of items){if(o.A===1)compulsory.push(singletonDiv(n,co(1<<o.off)).map(f=>({f,j:pow3.indexOf((f-1n)/co(1<<o.off))})));else nest.push(o);}
     if(compulsory.some(x=>x.length===0))return;
     let a=false,b=false,c=false,e=false,reason=null;const pass=moduli.map(x=>false);let all=false,passed864=false,passed3456=false,why=null,whyFinal=null;
     function check(Q,spent){const room=Math.floor((B-row.a-row.v.reduce((s,v,j)=>s+v*C[types[j]],0))/3)-spent;const x=moduli.map(m=>testProduct(nest,Q,co,room,m));for(let i=0;i<x.length;i++)pass[i]||=x[i];if(x.every(Boolean)){all=true;counts.assignIndependent++;why={Q:String(Q),spent,room};if(testProduct(nest,Q,co,room,864)){passed864=true;counts.assignPrefix++;if(testProduct(nest,Q,co,room,3456)){passed3456=true;counts.assignJoint++;whyFinal=why;}}}}
     compulsory.sort((x,y)=>x.length-y.length);
     function parent(j,Q,spent){
      if(j<compulsory.length){for(const {f,j:w} of compulsory[j]){assert(w>=0,'missing exponent');if(Q%f===0n)parent(j+1,Q/f,spent+w);}return;}
      a=true;
      if(nest.length!==1){if(!nest.length&&Q!==1n)return;const prod=nest.reduce((r,o)=>o.t.masks.flatMap(m=>r.map(h=>h|(m<<o.off))),[0]);if(d(Q)>prod.reduce((a,m)=>a+d(co(m)),0))return;b=c=e=true;reason='multiple nested factors not separated';check(Q,spent);return;}
      const o=nest[0];if(Q<2n)return;
      const terms=o.t.masks.filter(m=>m&1).map(m=>m<<o.off);
      const V=Q-1n;if(d(V)>terms.reduce((z,m)=>z+d(co(m)),0))return;
      b=true;
      const S=o.t.child.filter(v=>v.A===1),tEven=tw.slice(o.off+1,o.off+o.A).reduce((a,b)=>a+b,0);
      let q=V,k=0;while(!(q%2n)){k++;q/=2n;}
      if(k<tw[o.off]+Math.max(0,S.length-tEven))return;
      c=true;
      const f=S.map(x=>singletonDiv(V,co(1<<(o.off+x.at)))).sort((a,b)=>a.length-b.length);
      function fit(i,W){if(i===f.length)return true;return f[i].some(m=>W%m===0n&&fit(i+1,W/m));}
      if(V%p2[1<<o.off]!==0n||!fit(0,V/p2[1<<o.off]))return;
      e=true;reason='survives relaxed child tests';check(Q,spent);
     }
     parent(0,n/E,0);
     if(a)counts.topJoint++;if(b)counts.childDigit++;if(c)counts.val++;if(e){counts.childJoint++;for(let i=0;i<pass.length;i++)counts.modPass[i]+=+pass[i];counts.modUnion+=+all;if(all)modSurvivors.push({P:P.slice(),tw:tw.slice(),pos:pos.slice(),E:String(E),blocks:items,why});if(passed864)counts.jointPrefix++;if(passed3456){counts.jointCRT++;jointSurvivors.push({P:P.slice(),tw:tw.slice(),pos:pos.slice(),E:String(E),blocks:items,why:whyFinal});}if(tests.length<2)tests.push({P:P.slice(),tw:tw.slice(),pos:pos.slice(),E:String(E),reason});}
    }placeOdd(0,1n);
   }choose2(0,u,0);
  }forest(P,0,[],[0]);
 }
 return {row,counts,tests,modSurvivors,jointSurvivors};
}
const chosen=survivors.filter(row=>row.v[0]===4&&row.a<=8&&row.h===0&&row.v.slice(1).reduce((a,b)=>a+b,0)<=3).map(row=>({row}));

let controls=0;
function bruteTree(t,off,co,B){
 const c=co(1<<off), ans=[];
 function go(i,sp,pr){
  if(i<t.child.length){const q=t.child[i];for(const [value,w] of bruteTree(q.node,off+q.at,co,B-sp))go(i+1,sp+w,pr*value);return;}
  for(let j=0;j<=B-sp;j++){const value=1n+c*pow3[j]*pr;if(t.child.length||value>45n)ans.push([value,sp+j]);}
 }go(0,0,1n);return ans;
}
for(let e=1;e<=4;e++)for(const t of shapes(e))for(const vec of [[1n,1n,1n,1n],[2n,47n,3n,13n]])for(const m of [...moduli,...jointMod]){
 const co=(slot)=>vec[Math.log2(slot)],cap=8;
 const brute=Array(m).fill(Infinity);
 for(const [value,w] of bruteTree(t,0,co,cap)){
  const r=Number(value%BigInt(m));brute[r]=Math.min(brute[r],w);
 }
 const d=readTree(t,0,m,co).map(w=>w<=cap?w:Infinity);
 assert(d.every((w,r)=>w===brute[r]),'residue cost oracle');
 controls++;
}

const prior3=survivors.filter(row=>row.v[0]===3&&row.a<=8&&row.h===0&&row.v.slice(1).reduce((a,b)=>a+b,0)<=3).map(censusStar);
assert(prior3.length===8&&prior3.reduce((s,x)=>s+x.counts.placed,0)===54019&&prior3.reduce((s,x)=>s+x.counts.childJoint,0)===85&&prior3.reduce((s,x)=>s+x.counts.modUnion,0)===5,'original residues regression');
const runs=chosen.map(x=>censusStar(x.row));assert(runs.length===15,'four-two slice');
const totals=Object.fromEntries(Object.keys(runs[0].counts).filter(x=>x!=='modPass').map(k=>[k,runs.reduce((s,x)=>s+x.counts[k],0)]));


const qC=164n, tiny=[2n,4n];
assert(tiny.some(x=>x%32n===qC%32n)&&tiny.some(x=>x%27n===qC%27n)&&!tiny.some(x=>x%864n===qC%864n),'strict CRT counterexample without cutoff');
const memoExact=new Map;
function scanStar(Q,a,j,room){
 const k=[Q,a,j,room].join(':');if(memoExact.has(k))return memoExact.get(k);
 assert(1n+pow3[3]<=45n&&1n+pow3[4]>45n,'singleton cutoff');
 let tested=0;const hits=[];
 for(let x=4;x<=room;x++)for(let y=j===1?0:x;y<=(j===1?0:room-x);y++)for(let u=0;u+x+y<=room;u++){
  const F=1n+BigInt(a)*pow3[u]*(1n+pow3[x])*(j===1?1n:1n+pow3[y]);tested++;
  if(Q%F===0n)hits.push({u,x,y,F:String(F),square:Q%(F*F)===0n});
 }
 const answer={Q:String(Q),a,j,room,tested,hits};memoExact.set(k,answer);return answer;
}
const exactRows=[];
for(const run of runs)for(const place of run.jointSurvivors){
 const {P,tw,pos,E,blocks,why}=place;
 assert(E==='1'&&pos.length===0&&why.Q===String(n)&&why.room===197&&why.spent===0,'changed residual');
 assert(run.counts.assignJoint===run.counts.jointCRT,'multiple assignments need full rescan');
 const star=b=>b.t.child.every(x=>x.A===1)&&b.t.child.length===b.A-1;
 assert(blocks.every(star));
 const pick=b=>{assert(b.t.child.every(x=>tw[b.off+x.at]===0),'leaf coefficient changed');
  return scanStar(n,2**tw[b.off],b.A-1,why.room);};
 let reason;
 if(P.join()==='4,2,2'){
  const F=pick(blocks[1]),G=pick(blocks[2]);assert(F===G);
  assert(F.hits.length===1&&F.hits[0].F==='6565'&&!F.hits[0].square,'new common divisor');
  reason='only factor 6565, but square does not divide N';
 }else{
  assert(P.join()==='5,3'||P.join()==='6,2','unexpected placement family');
  const F=pick(blocks[1]);assert(F.hits.length===0,'new exact factor must be used for cofactor recovery');
  reason='no exact smaller star factor';
 }
 exactRows.push({row:run.row,place,reason});
}
assert(exactRows.length===13,'incomplete exact coverage');
console.log(JSON.stringify({covered:runs.length,totals,postCofactorLabels:runs.filter(x=>x.counts.childJoint).length,independentLabels:runs.filter(x=>x.counts.modUnion).length,prefixLabels:runs.filter(x=>x.counts.jointPrefix).length,jointLabels:runs.filter(x=>x.counts.jointCRT).length,controls,moduli,jointMod,treeMemo:memoJoint.size,runs,exact:{matched:exactRows.length,surviving:0,survivingLabels:0,scans:[...memoExact.values()],rows:exactRows}}));
