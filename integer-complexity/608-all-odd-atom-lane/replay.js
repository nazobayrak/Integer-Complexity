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
   for(const q of shapes(Q[i]))walk(i+1,off+Q[i],[...child,{at:off,A:Q[i]}],q.masks.flatMap(j=>masks.map(z=>z|(j<<off))));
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
console.log(JSON.stringify({initial:survivors.length,covered:sub.length,cleared:checked.filter(r=>!r.joint).length,checked}));
