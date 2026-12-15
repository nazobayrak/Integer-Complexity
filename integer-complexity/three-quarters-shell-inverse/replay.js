// node replay.js; deterministic counters on stdout, local diagnostics on stderr.
const out=(function go(real){
const begun=Date.now();
const E=b=>b===1?1n:b%3===0?3n**BigInt(b/3):b%3===1?4n*3n**BigInt((b-4)/3):2n*3n**BigInt((b-2)/3);
const H=[new Set(),new Set([1n])],F=[new Set(),new Set([1n])];
for(let b=2;b<=8;b++){
 const z=new Set(),w=new Set(),add=(x)=>{if(4n*x>3n*E(b))z.add(x)};
 for(let i=1;i<=b-i;i++){
  if(b<=8)for(const a of F[i])for(const c of F[b-i]){w.add(a+c);w.add(a*c);}
  else {
   if(4n*(E(i)+E(b-i))>3n*E(b)){if(i!==1)throw Error('unexpected additive');add(E(b-1)+1n);}
   for(const a of H[i])for(const c of H[b-i])add(a*c);
  }
 }
 if(b<=8)for(const v of w)add(v);
 H.push(z);F.push(w);
}
function v3(x){let r=0;while(x%3n===0n){x/=3n;r++;}return [x.toString(),r];}
const types=[];
for(let b=1;b<=8;b++)for(const n of H[b])if(n**3n!==3n**BigInt(b)){
 if(100n**3n*n**3n>97n**3n*3n**BigInt(b))throw Error('small ratio');
 types.push([b,n]);
}
const prefixes=[];
function gen(lo,b,n){prefixes.push([b,n]);for(let i=lo;i<types.length;i++){let [d,z]=types[i],t=n*z,f=b+d;if(27n*t**3n>8n*3n**BigInt(f))gen(i,f,t);}}
gen(0,0,1n);

const pw=[1n];for(let i=1;i<=240;i++)pw.push(3n*pw.at(-1));
const mp=new Map(pw.map((v,j)=>[v,j]));
const strip=n=>{let v=0;while(n%3n===0n){n/=3n;v++;}return [n,v];};
const ix=new Map();
for(const [b,n] of prefixes){const [c,v]=strip(n), a=ix.get(c)??[];a.push([v,b-3*v]);ix.set(c,a);}
for(const [c,a] of ix){a.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let low=Infinity;ix.set(c,a.filter(x=>{if(x[1]>=low)return false;low=x[1];return true;}));}
const setup=Date.now()-begun;
const data={prefixes:prefixes.length,cores:ix.size,states:[...ix.values()].reduce((a,v)=>a+v.length,0),cases:0,realCases:0,realAbove:0,realRejected:0,checks:0,positive:0,generated:0,probes:0,peakCachedMembers:0};const times={setup,generation:0,queries:0};
function inverse(n,b){const [u,v]=strip(n);for(const [a,S] of ix){
 data.probes++;if(u%a)continue;
 const x=u/a;const j=x===1n?0:mp.get(x-1n);if(x!==1n&&!(j>=3))continue;
 const cost=j===0?0:3*j+1;
 if(S.some(([v0,w])=>v0<=v&&3*v+w+cost<=b))return true;
 }return false;}
const cache=new Map();
function explicit(b){
 if(cache.has(b))return cache.get(b);
 const z=new Set(),T=3n*E(b);
 function put(c,n){if(c>b||(b-c)%3)return;data.generated++;const x=n*pw[(b-c)/3];if(4n*x>T)z.add(x);}
 for(const [c,n] of prefixes){put(c,n);for(let j=3;c+3*j+1<=b;j++)put(c+3*j+1,n*(pw[j]+1n));}
 cache.set(b,z);data.peakCachedMembers+=z.size;return z;
}
function test(n,b,real=false){
 data.cases++;if(real)data.realCases++;
 if(4n*n<=3n*E(b)||n>E(b))return;
 data.checks++;if(real)data.realAbove++;
 let s=Date.now();const baseline=explicit(b).has(n);times.generation+=Date.now()-s;
 s=Date.now();const got=inverse(n,b);times.queries+=Date.now()-s;
 if(baseline!==got)throw Error('wrong membership '+n+' '+b);
 if(got)data.positive++;else if(real)data.realRejected++;
}
const [N,B,ids]=real;
const mods=[8,27,32]; const D=mods.map(m=>{const g=[Array(m).fill(0n),Array(m).fill(0n)];g[1][1]=1n;
 for(let b=2;b<B;b++){const row=g[b-1].slice();for(let i=1;i<=b-i;i++){const a=g[i],c=g[b-i];
  for(let u=0;u<m;u++)if(a[u])for(let v=0;v<m;v++)if(c[v]){
   let h=(u+v)%m,x=a[u]+c[v];if(x>row[h])row[h]=x;
   h=u*v%m;x=a[u]*c[v];if(x>row[h])row[h]=x;
  }}g[b]=row;
 }return g;});
data.matchedAllocationModPass=0;data.matchedAllocationExtra=0;
function modPass(n,b){return mods.every((m,i)=>D[i][b][Number(n%BigInt(m))]>=n);}
function shellReject(n,b){return 4n*n>3n*E(b)&&n<=E(b)&&!explicit(b).has(n);}
for(const i of ids){const d=BigInt(i),q=BigInt(N)/d;if(BigInt(N)%d)throw Error('bad factor');
 for(let c=1;c<B;c++){const e=B-c;if(c<9||e<9||d>E(c)||q>E(e))continue;test(d,c,true);test(q,e,true);if(modPass(d,c)&&modPass(q,e)){data.matchedAllocationModPass++;if(shellReject(d,c)||shellReject(q,e))data.matchedAllocationExtra++;}}
}
for(let b=12;b<=240;b+=9){const n=E(b),m=b/3;for(const x of [n,n-1n,3n*n/4n+1n,7n*n/8n+1n])test(x,b);
 for(const x of [n+pw[Math.floor(m/2)],n+pw[Math.floor(m/2)]+1n])test(x,b+1);
}
return {data,times};
})(["1063846660765168474360135184758151440",232,[2,4,5,8,10,13,16,20,26,40,52,80,104,208]]);
if(JSON.stringify(out.data)!=="{\"prefixes\":1860,\"cores\":20,\"states\":20,\"cases\":266,\"realCases\":110,\"realAbove\":16,\"realRejected\":16,\"checks\":172,\"positive\":52,\"generated\":1308296,\"probes\":2468,\"peakCachedMembers\":1414,\"matchedAllocationModPass\":29,\"matchedAllocationExtra\":0}")throw Error('different deterministic counts');
console.log(JSON.stringify(out.data));console.error(JSON.stringify(out.times));
