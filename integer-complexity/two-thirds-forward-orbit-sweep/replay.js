// node replay.js; exact comparisons with the independent root-split shell generator.
const got=(function verify(){
const B=232,P=[1n],E=[0n,1n];for(let i=1;i<=B;i++)P.push(3n*P.at(-1));for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const gt=(n,b)=>3n*n>2n*E[b], X=[new Set(),new Set([1n])],F=[new Set(),new Set([1n])],A=[];
const pc=b=>b%3===0?[8n*P[(b-6)/3],E[b]]:b%3===1?[10n*P[(b-7)/3],32n*P[(b-10)/3],E[b]]:[15n*P[(b-8)/3],16n*P[(b-8)/3],E[b]];
for(let b=2;b<=B;b++){
 const Z=new Set(),U=new Set();A[b]=[];
 for(let i=1;i<=b-i;i++){
  if(b<=18)for(const x of F[i])for(const y of F[b-i]){U.add(x+y);U.add(x*y);}
  if(b<=8)continue;
  if(gt(E[i]+E[b-i],b)){if(i!==1)throw Error('addition cap');for(const x of (b===9?[...F[8]]:pc(b-1)))if(gt(x+1n,b)){Z.add(x+1n);A[b].push(x+1n);}}
  for(const a of X[i])for(const c of X[b-i])if(gt(a*c,b))Z.add(a*c);
 }
 if(b<=18){F[b]=U;const vals=[...U].filter(n=>gt(n,b));if(b<=8)for(const x of vals)Z.add(x);if(vals.length!==Z.size||vals.some(x=>!Z.has(x)))throw Error('full '+b);}
 X[b]=Z;
}
const T=[];for(let b=1;b<=8;b++)for(const x of X[b])if(x**3n!==P[b]){if(x**3n*1000000n>P[b]*912673n)throw Error('small ratio');T.push([b,x]);}
const profiles=new Map(),seen=new Set();
function gen(lo,b,n){const k=b+':'+n,sk=lo+':'+k;if(seen.has(sk))return;seen.add(sk);profiles.set(k,[b,n]);for(let j=lo;j<T.length;j++){const [d,c]=T[j],x=n*c;if(b+d<=B&&125n*x**3n>27n*P[b+d])gen(j,b+d,x);}}gen(0,0,1n);

const modes=[[8n,7],[1n,1],[10n,8],[32n,11],[4n,5],[15n,9],[16n,9],[2n,3]];
for(let b=10;b<=B;b++){
 const vals=new Set();for(const [c,h] of modes)if(b>=h&&(b-h)%3===0){
   const j=(b-h)/3,x=c*P[j]+1n;if(gt(x,b))vals.add(x);
 }if(A[b].some(x=>!vals.has(x))||vals.size!==new Set(A[b]).size)throw Error('atom '+b);
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
const atlas=new Map(),cache=new Map();let ms=0;const data={cacheHits:0,cacheMisses:0,cacheOrbitScans:0,cachedPairs:0,directUpdates:0,oldResidueSlots:0,profiles:profiles.size,budgets:0,matchedResidues:0,congruenceQueries:0,finiteAtoms:A[9].length,orbitKinds:0,interiorPhaseChecks:0},M=[8,9,25,27,35,64,81,125,225];
function orbit(m){if(atlas.has(m))return atlas.get(m);const seen=new Map();let r=1%m,j=0;while(!seen.has(r)){seen.set(r,j++);r=3*r%m;}let pre=seen.get(r),ret={seen,pre,p:j-pre};atlas.set(m,ret);return ret;}
for(const b of [18,19,20,30,31,32,47,48,49,78,79,80,111,112,113,149,150,151,199,200,201,230,231,232]){
 data.budgets++;
 for(const m of M){
  const mm=BigInt(m),r=x=>Number(x%mm),base=Array(m).fill(0n),got=Array(m).fill(0n);
  for(const x of X[b])if(x>base[r(x)])base[r(x)]=x;
  const put=(n,t=r(n))=>{if(gt(n,b)&&n>got[t])got[t]=n;};
  const tick=Date.now();for(const [d,u] of profiles.values()){
   if(d>b)continue;
   if((b-d)%3===0)put(u*P[(b-d)/3]);
   if(125n*u**3n<=64n*P[d])continue;
   if(b-d>=9&&(b-d-9)%3===0)for(const x of A[9])put(u*x*P[(b-d-9)/3]);
   for(const [c,h] of modes){
    if(b-d<h||(b-d-h)%3)continue;
    const total=(b-d-h)/3, minJ=Math.max(0,Math.ceil((10-h)/3)), delta=9n*c-2n*E[h+3];
    const maxJ=delta>=0n?total:Math.min(total,1);
    let top=maxJ;while(top>=minJ&&delta*P[top]+9n<=0n)top--;
    if(top<minJ)continue;
    const lo=total-top,hi=total-minJ,lead=u*c*P[total],a=r(u),g=gcd(a,m),red=m/g,o=orbit(red);
    data.oldResidueSlots+=m;
    const key=red+':'+lo+':'+hi;
    let useful=cache.get(key);
    if(useful===undefined){
     useful=[];data.cacheMisses++;
     for(const [a,f] of o.seen){data.cacheOrbitScans++;
      if(f>hi)continue;const e=f<o.pre?f:f+o.p*Math.floor((hi-f)/o.p);
      if(e>=lo)useful.push([a,e]);
     }
     cache.set(key,useful);data.cachedPairs+=useful.length;
    }else data.cacheHits++;
    const baseResidue=r(lead);
    for(const [a,e] of useful){
     const t=(baseResidue+cmodSafe(a))%m;data.directUpdates++;put(lead+u*P[e],t);
    }
    function cmodSafe(x){return r(u)*x;}

   }
  }
  ms+=Date.now()-tick;for(let t=0;t<m;t++){data.matchedResidues++;if(got[t]!==base[t])throw Error('max '+[b,m,t,got[t],base[t]]);}
 }
}
data.isolatedIntervals=0;
for(const m of [1,8,9,27,35,81,225])for(let l=0;l<=12;l++)for(let h=l;h<=l+12;h++){
 const o=orbit(m);for(let t=0;t<m;t++){
  const f=o.seen.get(t), e=f===undefined||f>h?-1:f<o.pre?f:f+o.p*Math.floor((h-f)/o.p);
  let y=-1;for(let j=l;j<=h;j++)if(P[j]%BigInt(m)===BigInt(t))y=j;
  if((e>=l?e:-1)!==y)throw Error('window');data.isolatedIntervals++;
 }}
data.orbitKinds=atlas.size;return {data,ms};
})();
if(JSON.stringify(got.data)!=="{\"cacheHits\":8637,\"cacheMisses\":903,\"cacheOrbitScans\":13532,\"cachedPairs\":8147,\"directUpdates\":87506,\"oldResidueSlots\":634940,\"profiles\":368,\"budgets\":24,\"matchedResidues\":14376,\"congruenceQueries\":0,\"finiteAtoms\":1,\"orbitKinds\":20,\"interiorPhaseChecks\":0,\"isolatedIntervals\":65234}")throw Error('counter mismatch');
console.log(JSON.stringify(got.data));console.error(JSON.stringify({updateLoopMs:got.ms}));
