// S60 general positive arithmetic trees: weighted prime profiles.
// Run: node general-prime-profile-shape-moves-dec15.js
// No literal-one model: a leaf is an arbitrary positive integer with a declared weight.
// The two binary operators have fixed separate nonnegative costs.
// Earliest means minimum cumulative subtree cost, NOT wall-clock evaluation order.
// Full profile means multiset of (subtree weight, all prime valuations).
// By unique factorization this is equivalent to the multiset of (weight,value).
// Root profile and earliest threshold profile are tracked separately.
//
// A context-preserving sufficient condition for replacing a subtree:
// equal root value, equal root weight, and equal local full profile.
// Proof: all outside descendants are unchanged; all ancestor values and weights
// agree by induction up the path to the root. The inside multiset is identical.
// Thus every prime and prime-power earliest threshold is also preserved.
// Swapping children at a + or * node satisfies these conditions, for fixed
// operator costs and weights that travel with the leaves.
// Pure associativity preserves root value/weight, but changes one internal
// node pair. For ((A op B) op C) -> (A op (B op C)), full profile equality
// holds iff (w(A)+w(B)+c_op, A op B) equals
// (w(B)+w(C)+c_op, B op C). This follows by cancelling all common nodes
// from the two multisets, even if their labels coincide with either pair.
// For positive integer + or *, equality of intermediate values is equivalent
// to val(A)=val(C); equality of weights is equivalent to w(A)=w(C).
// Hence association is full-profile preserving iff these two equalities hold.
// This exact criterion is for the multiset profile, not for the weaker
// earliest-threshold profile (which can hide dominated intermediate nodes).
// For mixed rotations, equal operator counts alone do not preserve root value.
// No claim about redistribution of costs or shared circuits.
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const c={'+':1,'*':2};
const L=(v,w)=>({v:BigInt(v),w});
const O=(op,l,r)=>({op,l,r});
function evaluate(t){
 if(!t.op)return {v:t.v,w:t.w,nodes:[[t.w,t.v]],counts:[0,0],leaves:[[t.v,t.w]]};
 const a=evaluate(t.l),b=evaluate(t.r),v=t.op==='+'?a.v+b.v:a.v*b.v,w=a.w+b.w+c[t.op];
 return {v,w,nodes:[...a.nodes,...b.nodes,[w,v]],counts:[a.counts[0]+b.counts[0]+(t.op==='+'),a.counts[1]+b.counts[1]+(t.op==='*')],leaves:[...a.leaves,...b.leaves]};
}
const enc=x=>JSON.stringify(x,(_,v)=>typeof v==='bigint'?v.toString():v);
const profile=t=>evaluate(t).nodes.map(enc).sort().join(';');
function earliest(t,p,k){let q=p**BigInt(k),xs=evaluate(t).nodes.filter(([w,v])=>v%q===0n).map(([w])=>w);return xs.length?Math.min(...xs):null;}
const a=L(3,2),b=L(5,3),d=L(7,4);
const t=O('*',O('+',a,b),d),u=O('*',a,O('+',b,d));
assert(enc(evaluate(t).leaves)===enc(evaluate(u).leaves),'leaf order');assert(enc(evaluate(t).counts)===enc(evaluate(u).counts),'counts');
assert(evaluate(t).w===12&&evaluate(u).w===12,'cost');
assert(earliest(t,2n,3)===6&&earliest(u,2n,3)===null,'mixed shape');
const x=L(2,2),y=L(6,3),z=L(5,4),v=O('*',O('*',x,y),z),w=O('*',x,O('*',y,z));
assert(evaluate(v).v===60n&&evaluate(w).v===60n,'equal roots');assert(earliest(v,2n,2)===7&&earliest(w,2n,2)===13,'association timing');
let assoc=0,comm=0,context=0;
for(const op of ['+','*'])for(let i=1;i<=5;i++)for(let j=1;j<=5;j++)for(let k=1;k<=5;k++)for(let I=0;I<=2;I++)for(let K=0;K<=2;K++){
 const a=L(i,I),b=L(j,1),d=L(k,K),s=O(op,O(op,a,b),d),t=O(op,a,O(op,b,d));
 assert(evaluate(s).v===evaluate(t).v&&evaluate(s).w===evaluate(t).w,'root assoc');
 assert((profile(s)===profile(t))===(i===k&&I===K),'iff assoc');assoc++;
 const flip=O(op,d,O(op,a,b));assert(profile(s)===profile(flip),'commute');comm++;
 if(i===k&&I===K){const wrap=z=>O('+',L(11,7),O('*',z,L(13,2)));assert(profile(wrap(s))===profile(wrap(t)),'context');context++;}
}
console.log(enc({operatorCosts:c,mixed:[t,u].map(q=>({evaluation:evaluate(q),earliest2:[1,2,3].map(k=>earliest(q,2n,k))})),association:[v,w].map(q=>({evaluation:evaluate(q),earliest2:[1,2].map(k=>earliest(q,2n,k))})),controls:{assoc,comm,context}}));
