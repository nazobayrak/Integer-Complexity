"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function orbit(b,m){let seen=new Map(),r=1%m,a=[];while(!seen.has(r)){seen.set(r,a.length);a.push(r);r=r*b%m}return {a,t:seen.get(r),p:a.length-seen.get(r)}}
function res(o,e){return o.a[e<o.a.length?e:o.t+(e-o.t)%o.p]}
function phases(o,c,m){return o.a.flatMap((r,j)=>(r+c)%m===0?[{j,p:j<o.t?0:o.p}]:[])}
function intersect(x,y){if(!x.p)return !y.p?(x.j===y.j?x:null):x.j>=y.j&&(x.j-y.j)%y.p===0?x:null;if(!y.p)return intersect(y,x);if((x.j-y.j)%gcd(x.p,y.p))return null;let j=x.j;while(j<y.j||(j-y.j)%y.p)j+=x.p;return {j,p:lcm(x.p,y.p)}}
function cost(e,i){return i===0?2*e+7:i===1?3*e+11:(e%5)*3+Math.floor(e/5)}
function min(es,i){return es.length?Math.min(...es.map(e=>cost(e,i))):Infinity}
let stats={cases:0,assignments:0,emptyJoint:0,strict:0,weightedChecks:0};
for(const b of [2,3,5])for(const p of [3,5,7,11])for(const q of [3,5,7,11])if(p<q)for(const h of [1,2])for(const k of [1,2])for(let c=1;c<=4;c++)for(let d=1;d<=4;d++){
let m=p**h,n=q**k,o=orbit(b,m),v=orbit(b,n),B=120,E=Array.from({length:B+1},(_,i)=>i),A=E.filter(e=>(res(o,e)+c)%m===0),D=E.filter(e=>(res(v,e)+d)%n===0),J=A.filter(e=>D.includes(e)),C=new Set();
for(const x of phases(o,c,m))for(const y of phases(v,d,n)){let z=intersect(x,y);if(z)for(let e=z.j;e<=B;e+=z.p||B+1)C.add(e)}
if(J.join()!==[...C].sort((a,b)=>a-b).join())throw Error('CRT');
let independent=A.length&&D.length?min(A,0)+min(D,1):Infinity,sync=J.length?Math.min(...J.map(e=>cost(e,0)+cost(e,1))):Infinity;
if(sync<independent)throw Error('cost');if(independent<Infinity&&sync===Infinity)stats.emptyJoint++;if(sync>independent&&sync<Infinity)stats.strict++;
for(let i=0;i<3;i++)if(min(J,i)!==min([...C],i))throw Error('weight');else stats.weightedChecks++;
stats.cases++;stats.assignments+=E.length;
}
console.log(JSON.stringify(stats));