'use strict';
const fs=require('node:fs'), crypto=require('node:crypto'),T=399,K0=141,K1=200;
const mods=[49,64,81,121,125,128,169,243,512,729], hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const A=mods.map(m=>{const raw=fs.readFileSync('m'+m+'.txt');const z=raw.toString().trim().split('\n').map(l=>l.trim().split(' ').map(BigInt));
 if(z.length!==T+1||z.some(r=>r.length!==m))throw Error('table shape '+m);
 for(let i=1;i<=T;i++)for(let j=0;j<m;j++)if(z[i][j]<z[i-1][j]||z[i][j]!==0n&&z[i][j]%BigInt(m)!==BigInt(j))throw Error('invalid row');
 return {m,z,sha:hash(raw)};
});
for(const [m,M] of [[64,128],[81,243],[128,512],[243,729]]){
 const lo=A.find(a=>a.m===m).z,hi=A.find(a=>a.m===M).z;
 for(let t=0;t<=T;t++)for(let r=0;r<m;r++){let v=0n;for(let j=r;j<M;j+=m)if(hi[t][j]>v)v=hi[t][j];if(v!==lo[t][r])throw Error('coarsening mismatch');}
}
const E=[0n,1n];for(let t=2;t<=T;t++){let b=0n;for(let i=1;2*i<=t;i++){const s=E[i]+E[t-i],p=E[i]*E[t-i];if(s>b)b=s;if(p>b)b=p;}E[t]=b;}
const raw=[];for(let k=K0;k<=K1;k++){const n=2n**BigInt(k),b=2*k-1;let cap=0n;for(let i=1;2*i<=b;i++)if(E[i]+E[b-i]>=n&&E[i]>cap)cap=E[i];raw.push([k,n,b,cap]);}
const max=Math.max(...raw.map(x=>Number(x[3])));if(max!==1458)throw Error('bad cap');
const C=[0,1];for(let i=2;i<=max;i++){let c=i;for(let j=1;2*j<=i;j++)c=Math.min(c,C[j]+C[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)c=Math.min(c,C[j]+C[i/j]);C[i]=c;}
const masks=[[],[128,243],[128,243,125,169],[49,121,125,128,169,243],[49,64,81,121],[49,121,125,169,512,729]];
const patterns=new Map;const tests=Object.fromEntries(['legacy','stage','fused'].map(n=>[n,0])); const orders={legacy:[128,243,125,169],stage:[64,81,128,243,125,169],fused:[49,121,128,243,125,169]}; const items=[];for(const [k,n,b,cap] of raw){
 const rem=masks.map(()=>[]);let tested=0;const by=Object.fromEntries(mods.map(m=>[m,0]));
 for(let a=1;a<=Number(cap);a++){
  const x=n-BigInt(a),j=b-C[a];if(j<1||x>E[j])continue;tested++;
  const fail=new Set;
  for(const {m,z} of A)if(x>z[j][Number(x%BigInt(m))]){fail.add(m);by[m]++;}
  const flags=mods.reduce((v,m,i)=>v|(fail.has(m)?1<<i:0),0);patterns.set(flags,(patterns.get(flags)||0)+1);
  for(const [name,os] of Object.entries(orders)){for(const m of os){tests[name]++;if(fail.has(m))break;}}
  for(let i=0;i<masks.length;i++)if(!masks[i].some(m=>fail.has(m)))rem[i].push(a);
 }
 items.push({k,cap:Number(cap),counts:rem.map(r=>r.length),legacy:rem[2],full:rem[3],extra:rem[2].filter(a=>!rem[3].includes(a)),by,cheap:rem[4].length,large:rem[5],largeExtra:rem[3].filter(a=>!rem[5].includes(a))});
}
const permutations=a=>a.length===0?[[]]:a.flatMap((x,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
function costs(order){let checks=0;for(const [key,freq] of patterns)for(const m of order){checks+=freq;if(key>>mods.indexOf(m)&1)break;}return {order,checks};}
const ranking=permutations(orders.legacy).map(costs).sort((a,b)=>a.checks-b.checks);
const report={tests,legacyLookupBest:ranking[0],legacyLookupWorst:ranking.at(-1),max,cases:items.length,hashes:A.map(a=>[a.m,a.sha]),total:masks.map((_,i)=>items.reduce((s,x)=>s+x.counts[i],0)),subset:items.filter(x=>[141,142,160,180,200].includes(x.k)).map(({k,cap,counts,extra,largeExtra})=>({k,cap,counts,extra,largeExtra})),empty:items.filter(x=>!x.full.length).map(x=>x.k),items};
fs.writeFileSync('root-matrix-large.json',JSON.stringify(report));console.log(JSON.stringify({...report,items:undefined}));
