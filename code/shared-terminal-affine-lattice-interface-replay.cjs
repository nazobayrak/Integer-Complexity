'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),sum=a=>a.reduce((s,x)=>s+x,0n),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
function egcd(a,b){if(!b)return[abs(a),a>=0n?1n:-1n,0n];let[g,x,y]=egcd(b,a%b);return[g,y,x-(a/b)*y];}
function bezout(d){let g=0n,c=[];for(let v of d){let[h,a,b]=egcd(g,v);c=c.map(x=>x*a);c.push(b);g=h;}assert(g===1n&&dot(c,d)===1n,'primitive Bezout');return c;}
function latticeSegment(a,b,q){assert(q>0n&&a.length===b.length,'segment');let v=b.map((x,i)=>x-a[i]),g=v.reduce(gcd,0n);if(!g){if(a.some(x=>x%q))return null;return{base:a.map(x=>x/q),d:a.map(()=>0n),lo:0n,hi:0n,c:a.map(()=>0n)};}
 let d=v.map(x=>x/g),c=bezout(d),alpha=dot(c,a),beta=dot(c,b),base=a.map((x,i)=>x-alpha*d[i]);if(base.some(x=>x%q))return null;base=base.map(x=>x/q);let lo=ceil(alpha,q),hi=floor(beta,q);if(lo>hi)return null;assert(dot(c,base)===0n,'lattice origin');return{base,d,c,lo,hi};}
const at=(R,z)=>R.base.map((x,i)=>x+z*R.d[i]);
function opt(R,F){let l=R.lo,r=R.hi,calls=0,M=new Map;let f=z=>{let k=String(z);if(!M.has(k)){M.set(k,F(at(R,z)));calls++;}return M.get(k);};while(l<r){let m=floor(l+r,2n);if(f(m+1n)>=f(m))r=m;else l=m+1n;}return{z:l,cost:f(l),calls};}
function on(a,b,q,x){let v=b.map((y,i)=>y-a[i]),w=x.map((y,i)=>q*y-a[i]),j=v.findIndex(Boolean);if(j<0)return w.every(y=>!y);if(w.some((y,i)=>y*v[j]!==v[i]*w[j]))return false;return v[j]>0n?w[j]>=0n&&w[j]<=v[j]:w[j]<=0n&&w[j]>=v[j];}
function brute(a,b,q){let out=[],x=[];function rec(i){if(i===a.length){if(on(a,b,q,x))out.push(x.slice());return;}let l=a[i]<b[i]?a[i]:b[i],r=a[i]>b[i]?a[i]:b[i];for(let y=ceil(l,q);y<=floor(r,q);y++){x.push(y);rec(i+1);x.pop();}}rec(0);return out.map(v=>v.join(',')).sort();}
let seed=932027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,nonempty=0,points=0,priceChecks=0,huge=0,hugeCalls=0,cycles=0,cycleCounts=0;
for(let z=0;z<2400;z++){let B=2+rand(4),q=BigInt(1+rand(5)),a=Array.from({length:B},()=>BigInt(rand(15)-7)),b=Array.from({length:B},()=>BigInt(rand(15)-7));if(z%3===0){let d=Array.from({length:B},()=>BigInt(rand(5)-2)),x=Array.from({length:B},()=>BigInt(rand(5)-2)),l=BigInt(rand(7)-3),r=l+BigInt(rand(8));a=x.map((v,i)=>q*v+l*d[i]);b=x.map((v,i)=>q*v+r*d[i]);}
 let S=latticeSegment(a,b,q),D=brute(a,b,q),E=[];if(S){nonempty++;let target=Array.from({length:B},()=>BigInt(rand(7)-3)),F=x=>sum(x.map((v,i)=>abs(v-target[i])*BigInt(i+1)));let best=null;for(let t=S.lo;t<=S.hi;t++){let x=at(S,t),v=F(x);E.push(x.join(','));if(best===null||v<best)best=v;}let O=opt(S,F);assert(O.cost===best,'convex lattice line optimum');priceChecks++;}
 assert(E.sort().join('|')===D.join('|'),'exact interval lattice census');points+=D.length;fixtures++;}
for(let z=0;z<120;z++){let H=10n**BigInt(20+rand(60))+3n,d=[1n,BigInt(2+rand(12)),BigInt(rand(7)-3)],base=[H,3n*H,2n*H],a=base.map((x,i)=>2n*x-d[i]),b=base.map((x,i)=>2n*x+(2n*H+1n)*d[i]),R=latticeSegment(a,b,2n),center=base.map((x,i)=>x+H/3n*d[i]),F=x=>sum(x.map((v,i)=>abs(v-center[i]))),O=opt(R,F);assert(O.cost===0n&&at(R,O.z).every((v,i)=>v===center[i]),'huge line optimum');huge++;hugeCalls+=O.calls;}
// The rank-one cycle family: red edge shared-only; blue edge local-only.
// Each vertex requires H terminal selections; selected counts around the
// cycle force every red edge to have the same integer count.
for(let n=2;n<=8;n++)for(let H=1;H<=6;H++){let a=Array(n).fill(0n),b=Array(n).fill(BigInt(H)),R=latticeSegment(a,b,1n),S=new Set;for(let z=R.lo;z<=R.hi;z++)S.add(Number(sum(at(R,z))));let D=new Set;function rec(i,k){if(i===n){if(k.every((v,j)=>v+(H-k[(j+n-1)%n])===H))D.add(k.reduce((s,x)=>s+x,0));return;}for(let x=0;x<=H;x++)rec(i+1,[...k,x]);} // small independent controls, avoid exponential for long cycles
 if(n<=5&&H<=4)rec(0,[]);else for(let x=0;x<=H;x++)D.add(n*x);
 assert([...S].join(',')===[...D].sort((a,b)=>a-b).join(','),'cycle shared total progression');for(let t=0;t<=n*H;t++){assert(S.has(t)===(t%n===0),'projection holes');cycleCounts++;}cycles++;}
let out={fixtures,nonempty,points,priceChecks,huge,hugeCalls,cycles,cycleCounts};if(typeof module!=='undefined'){module.exports={latticeSegment,opt,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
