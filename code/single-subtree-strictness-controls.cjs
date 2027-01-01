'use strict';
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{let g=gcd(a,b);return[a/g,b/g]},mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),eq=(a,b)=>a[0]*b[1]===b[0]*a[1],less=(a,b)=>a[0]*b[1]<b[0]*a[1],one=[1n,1n],assert=(c,m)=>{if(!c)throw Error(m)};
let seed=3418,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
function product(A,B){let H=new Map;for(let [x,a] of A)for(let [y,b] of B){let k=x|y,c=mul(a,b);H.set(k,H.has(k)?add(H.get(k),c):c)}return H}
let stats={forests:0,omissions:0,capped:0,strictOmissions:0,unitCriterion:0,collectedCapped:0,firstRawStrict:0,earlierCancel:0,wholeUnitTies:0,primeDigitChecks:0};
for(let rep=0;rep<3000;rep++){
 let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),ch=p.map((_,i)=>p.map((v,j)=>v===i?j:-1).filter(j=>j>=0)),pos=ch.map(c=>!c.length||rnd(3)>0),ids=pos.map((x,i)=>x?i:-1).filter(i=>i>=0),r=ids.length;
 let b=p.map(()=>rep%2===0?Q(1n,3n**BigInt(rnd(3))):Q(BigInt(1+rnd(4)),BigInt(1+rnd(7))));
 let sk=ids.map(i=>{let j=p[i];while(j>=0&&!pos[j])j=p[j];return ids.indexOf(j)});
 function tree(i){let H=new Map([[0,one]]);for(let j of ch[i])H=product(H,tree(j));if(pos[i])H=new Map([...H].map(([k,c])=>[k|1<<ids.indexOf(i),c]));H.set(0,H.has(0)?add(H.get(0),b[i]):b[i]);return H}
 let H=new Map([[0,one]]);for(let i=0;i<n;i++)if(p[i]<0)H=product(H,tree(i));
 let top=(1<<r)-1,cap=[...H.values()].every(c=>!less(one,c)),weights=ids.map(()=>1+rnd(10)),len=m=>weights.reduce((s,w,i)=>s+((m>>i&1)?w:0),0);
 let T=sk.map((_,i)=>sk.reduce((m,_,j)=>{let k=j;while(k>=0&&k!==i)k=sk[k];return m|(k===i?1<<j:0)},0)),d=T.map(U=>H.get(top^U));
 stats.forests++;if(cap)stats.capped++;
 let collected=new Map,first=Infinity,rawAt=new Map;
 for(let [I,c] of H){let U=top^I,l=len(U);collected.set(l,collected.has(l)?add(collected.get(l),c):c);if(!rawAt.has(l))rawAt.set(l,[]);rawAt.get(l).push([U,c]);if(less(c,one))first=Math.min(first,l);if(!U)continue;
  let B=sk.map((v,i)=>i).filter(i=>(U>>i&1)&&(sk[i]<0||!(U>>sk[i]&1))),prod=B.reduce((a,i)=>mul(a,d[i]),one);assert(!less(c,prod),'subtree supermultiplicative');stats.omissions++;
  if(cap&&less(c,one)){assert(B.some(i=>less(d[i],one)),'strict subtree');stats.strictOmissions++;}
 }
 if(cap){assert(d.every(x=>eq(x,one))===[...H.values()].every(x=>eq(x,one)),'unit criterion');stats.unitCriterion++}
 if(cap&&first<Infinity){assert(rawAt.get(first).filter(([U,c])=>less(c,one)).every(([U,c])=>T.includes(U)),'first raw singleton subtree');stats.firstRawStrict++}
 if([...collected.values()].every(c=>!less(one,c))){stats.collectedCapped++;let frac=Math.min(...[...collected].filter(([l,c])=>less(c,one)).map(([l])=>l),Infinity);
  if(first<frac){let terms=rawAt.get(first);assert(terms.length>=2&&terms.every(([U,c])=>T.includes(U)&&less(c,one)),'earliest cancellation');assert(terms.some(([U],i)=>terms.some(([V],j)=>i!==j&&!(U&V))),'incomparable tie');stats.earlierCancel++;if(frac===Infinity)stats.wholeUnitTies++;
   if(rep%2===0){let dep=c=>{let x=c[1],j=0;while(x%3n===0n){x/=3n;j++}assert(x===1n,'prime grid');return j},D=Math.max(...terms.map(([U,c])=>dep(c))),dig=terms.reduce((s,[U,c])=>dep(c)===D?s+c[0]%3n:s,0n);assert(dig%3n===0n,'max-depth digit cancellation');stats.primeDigitChecks++;}
  }
 }
}
// Two explicit cancellation controls: whole-unit p=2 forest after zero integration;
// p=3 triple antichain first collected fraction only at deficit2.
let explicit=0;
for(let p of [2n,3n]){let r=Number(p),top=(1<<r)-1,H=new Map;for(let I=0;I<=top;I++){let bits=0;for(let j=0;j<r;j++)if(!(I>>j&1))bits++;let c=Q(1n,p**BigInt(bits));if(p===2n&&I===0)c=one;H.set(I,c)}let sum=Q(0n);for(let i=0;i<r;i++)sum=add(sum,H.get(top^(1<<i)));assert(eq(sum,one),'explicit earliest cancellation');explicit++;}
stats.explicitPrimeExamples=explicit;
if(typeof module!=='undefined')console.log(JSON.stringify(stats));
