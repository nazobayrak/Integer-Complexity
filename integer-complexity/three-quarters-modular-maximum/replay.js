// node replay.js. Deterministic coverage on stdout, timing diagnostic on stderr.
const r=(function go(){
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

const pw=[1n];for(let i=1;i<=640;i++)pw.push(3n*pw.at(-1));
const mp=new Map(pw.map((v,j)=>[v,j]));
const strip=n=>{let v=0;while(n%3n===0n){n/=3n;v++;}return [n,v];};
const ix=new Map();
for(const [b,n] of prefixes){const [c,v]=strip(n), a=ix.get(c)??[];a.push([v,b-3*v]);ix.set(c,a);}
for(const [c,a] of ix){a.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let low=Infinity;ix.set(c,a.filter(x=>{if(x[1]>=low)return false;low=x[1];return true;}));}

let rawTime=0,compTime=0; const data={realRejectedModuli:[],queries:0,budgets:0,moduli:0,residues:0,naiveCandidates:0,compactPrefixes:0,preperiodOrbits:0,realShellChecks:0,realShellRejects:0,peakOrbitOrbitEntries:0,peakShellMembers:0};
const mods=[8,9,25,27,35,64,81,125,225];
const gcd=(a,b)=>b?gcd(b,a%b):a;
function orbit(m){
  if(m===1)return {p:1,t:0,ix:new Map([[0,0]])};
  let ix=new Map(),i=0,x=1;
  while(!ix.has(x)){ix.set(x,i++);x=x*3%m;}
  let t=ix.get(x);
  return {p:i-t,t,ix};
}
const atlas=new Map();
for(const m of mods)for(let v=1;v<=m;v++)if(m%v===0&&!atlas.has(v)){const o=orbit(v);atlas.set(v,o);if(o.t)data.preperiodOrbits++;data.peakOrbitOrbitEntries=Math.max(data.peakOrbitOrbitEntries,o.ix.size);}
const canon=[...ix].flatMap(([c,S])=>S.map(([v,cv])=>[cv+3*v,c*pw[v]]));data.compactPrefixes=canon.length;
const budgets=[45,46,47,78,79,80,111,112,113,150,151,152,201,202,203,230,231,232,398,399,400,599,600,601,608];
for(const b of budgets){
 let start=Date.now();const shell=new Set(),cut=3n*E(b);
 function add(d,z){if(d>b||(b-d)%3)return;data.naiveCandidates++;const n=z*pw[(b-d)/3];if(4n*n>cut)shell.add(n);}
 for(const [d,c] of prefixes){add(d,c);for(let j=3;d+3*j+1<=b;j++)add(d+3*j+1,c*(pw[j]+1n));}
 rawTime+=Date.now()-start;data.budgets++;data.peakShellMembers=Math.max(data.peakShellMembers,shell.size);
 for(const m of mods){
  const mm=BigInt(m),r=x=>Number(x%mm),base=Array(m).fill(0n), result=Array(m).fill(0n);data.moduli++;
  for(const n of shell){const z=r(n);if(n>base[z])base[z]=n;}
  function push(t,v){if(4n*v>cut&&v>result[t])result[t]=v;}
  const cs=Date.now();for(const [d,c] of canon){
   if(d>b)continue;
   if((b-d)%3===0){const n=c*pw[(b-d)/3];push(r(n),n);}
   if(b-d<10||(b-d-1)%3)continue;
   const K=(b-d-1)/3,U=K-3,lead=c*pw[K],cmod=r(c),g=gcd(cmod,m), reduced=m/g,o=atlas.get(reduced);
   // c/g is invertible modulo reduced; reduced=1 uses the all-phase branch.
   let inv=0;for(let j=0;j<reduced;j++)if((cmod/g*j)%reduced===1%reduced){inv=j;break;}
   for(let t=0;t<m;t++){
    data.queries++;const rem=(t-r(lead)+m)%m;if(rem%g)continue;
    const a=(rem/g*inv)%reduced,first=o.ix.get(a);
    if(first===undefined||first>U)continue;
    const e=first<o.t?first:first+o.p*Math.floor((U-first)/o.p);
    push(t,lead+c*pw[e]);
   }
  }
  compTime+=Date.now()-cs;for(let t=0;t<m;t++){data.residues++;if(base[t]!==result[t])throw Error([b,m,t,base[t],result[t]].join(':'));}
  if(b>=599){let N=pw[200]-2n**200n;if(N<=E(b)&&4n*N>cut){data.realShellChecks++;if(N>result[r(N)]){data.realShellRejects++;data.realRejectedModuli.push(m);}}}
 }
}
return {data,rawTime,compTime};
})();
if(JSON.stringify(r.data)!=="{\"realRejectedModuli\":[9,25,27,35,81,125,225],\"queries\":99434,\"budgets\":25,\"moduli\":225,\"residues\":14975,\"naiveCandidates\":1039526,\"compactPrefixes\":20,\"preperiodOrbits\":8,\"realShellChecks\":9,\"realShellRejects\":7,\"peakOrbitOrbitEntries\":100,\"peakShellMembers\":202}")throw Error('coverage mismatch');
console.log(JSON.stringify(r.data));console.error(JSON.stringify({raw:r.rawTime,compressed:r.compTime}));
