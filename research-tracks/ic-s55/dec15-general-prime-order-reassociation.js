'use strict';
// General weighted arithmetic trees: mixed reassociation and prime-power separation.
// Replay: node dec15-general-prime-order-reassociation.js
// Cost model: sum declared leaf weights + alpha per addition + mu per multiplication.
// Let s=a+b=1+p^t*q, d=p^r*u, c+d=p^(r+t+1)*m,
// with p prime, r,t>=1, p not dividing q,u,m and positive leaves.
// B=s(c+d), U=sc+d=B-(s-1)d.
// Thus v_p(B)=r+t+1, v_p(U)=r+t.
// Inorder internal residue signatures modulo p are both (1,0,0).
// Root values agree modulo p^(r+t), differ modulo p^(r+t+1).
// No multiplicative order assumption is needed: this is cancellation, not periodicity.
const assert=(v,msg)=>{if(!v)throw Error(msg)};
const leaf=(id,value,weight)=>({id,value,weight});
const op=(kind,left,right)=>({kind,left,right});
const evaluate=(T,alpha,mu)=>{
 if(!T.kind)return {value:T.value,cost:T.weight,depth:0,leaves:[T.id],ops:[],internal:[]};
 const l=evaluate(T.left,alpha,mu),r=evaluate(T.right,alpha,mu);
 const value=T.kind==='+'?l.value+r.value:l.value*r.value;
 return {value,cost:l.cost+r.cost+(T.kind==='+'?alpha:mu),depth:1+Math.max(l.depth,r.depth),leaves:[...l.leaves,...r.leaves],ops:[...l.ops,T.kind,...r.ops],internal:[...l.internal,value,...r.internal]};
};
const v=(x,p)=>{assert(x>0n,'positive');let j=0;while(x%p===0n){x/=p;j++;}return j;};
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
let cases=0;
function test(p,r,t,q,u,m,alpha,mu,weights){
 const s=1n+p**BigInt(t)*q,d=p**BigInt(r)*u,c=p**BigInt(r+t+1)*m-d;
 assert(c>0n&&q%p!==0n&&u%p!==0n&&m%p!==0n,'hypotheses');
 const a=2n,b=s-a;assert(b>0n,'positive leaf');
 const A=leaf('a',a,weights[0]),B=leaf('b',b,weights[1]),C=leaf('c',c,weights[2]),D=leaf('d',d,weights[3]);
 const X=evaluate(op('*',op('+',A,B),op('+',C,D)),alpha,mu);
 const Y=evaluate(op('+',op('*',op('+',A,B),C),D),alpha,mu);
 assert(same(X.leaves,Y.leaves)&&same(X.ops,Y.ops)&&X.cost===Y.cost&&X.depth===2&&Y.depth===3,'shape/cost match');
 assert(same(X.internal.map(x=>x%p),Y.internal.map(x=>x%p)),'first-order signature');
 const h=p**BigInt(r+t);
 assert(X.value%h===0n&&Y.value%h===0n&&X.value%(h*p)!==Y.value%(h*p),'level separation');
 assert(v(X.value,p)===r+t+1&&v(Y.value,p)===r+t,'valuation');
 assert((X.value-Y.value)===(s-1n)*d,'mixed difference');
 assert((Y.value/h)%p===(p-(q*u)%p)%p,'normalized digit');
 cases++;return {leaves:[a,b,c,d],X,Y,valuation:[v(X.value,p),v(Y.value,p)]};
}
const example=test(5n,1,1,1n,1n,1n,3n,7n,[2n,5n,11n,13n]);
// The displayed example d=5,c=120; arbitrary declared charges yield 44.
for(const p of [2n,3n,5n,7n,11n,13n])for(let r=1;r<=3;r++)for(let t=1;t<=3;t++)
 for(const q of [1n,p+1n])for(const u of [1n,p+1n])for(const m of [1n,p+1n])
  test(p,r,t,q,u,m,2n,9n,[0n,4n,17n,1n]);
console.log(JSON.stringify({cases,example},(_,x)=>typeof x==='bigint'?x.toString():x,2));
