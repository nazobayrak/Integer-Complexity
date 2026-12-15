'use strict';
const min=(...a)=>Math.min(...a);
function vp(x,p){if(!x)return Infinity;let v=0;while(x%p===0n){x/=p;v++;}return v;}
function fold(t,p){
 if(t.i!==undefined)return {c:t.r,m:vp(t.d,p),w:[t.i]};
 const a=fold(t.a,p),b=fold(t.b,p);
 if(t.op==='+')return {c:a.c+b.c,...(a.m<=b.m?{m:a.m,w:a.w}:{m:b.m,w:b.w})};
 const x=a.m+vp(b.c,p),y=b.m+vp(a.c,p),z=a.m+b.m,m=min(x,y,z);
 return {c:a.c*b.c,m,w:x===m?a.w:y===m?b.w:[...a.w,...b.w]};
}
function evalT(t,W){
 if(t.i!==undefined)return t.r+(W.has(t.i)?t.d:0n);
 const a=evalT(t.a,W),b=evalT(t.b,W);
 return t.op==='+'?a+b:a*b;
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function gcdFold(t){
 if(t.i!==undefined)return [t.r,t.d];
 const [a,g]=gcdFold(t.a),[b,h]=gcdFold(t.b);
 return t.op==='+'?[a+b,gcd(g,h)]:[a*b,gcd(gcd(a*h,b*g),g*h)];
}
let seed=17471;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>6)%n;}
function tree(L,i=0){if(L===1)return leaves[i];const s=1+rnd(L-1);return {a:tree(s,i),b:tree(L-s,i+s),op:rnd(2)?'+':'*'};}
let cases=0,corners=0,witnesses=0,parityGain=0;
let leaves;
for(const p of [2n,3n,5n,7n])for(let i=0;i<420;i++){
 const n=2+i%7;
 leaves=Array.from({length:n},(_,i)=>{
  const a=p**BigInt(rnd(5)),strict=rnd(2);
  return strict?{i,r:a*BigInt(1+rnd(15)),d:a*p**BigInt(1+rnd(4))}:{i,r:a,d:a*(p===2n?2n:1n)};
 });
 const t=tree(n),s=fold(t,p),m=vp(s.c,p),z=min(m,s.m);
 const W=new Set(m<=s.m?[]:s.w);
 if(vp(evalT(t,W),p)!==z||vp(evalT(t,new Set(s.w))-s.c,p)!==s.m)throw Error('wrong witness');witnesses+=2;
 let best=Infinity,g=0n;
 for(let mask=0;mask<(1<<n);mask++){
  const Z=new Set(leaves.filter(x=>mask>>x.i&1).map(x=>x.i)),val=evalT(t,Z);
  best=min(best,vp(val,p));g=gcd(g,val);corners++;
 }
 const [c,d]=gcdFold(t);if(best!==z||gcd(c,d)!==g)throw Error('wrong fold');cases++;
 if(p===2n&&z>0&&z>vp(s.c,p)-1)parityGain++;
}
console.log(JSON.stringify({cases,corners,witnesses}));
