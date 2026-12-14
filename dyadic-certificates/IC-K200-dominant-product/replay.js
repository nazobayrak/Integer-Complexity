'use strict';
const fs=require('fs'),assert=require('assert/strict'),crypto=require('crypto'),T=399;
const mods=[27,81,128,243,512],hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const tables=(m,B)=>{const f=fs.readFileSync('p'+m+'.txt');const L=f.toString().trim().split('\n').map(l=>l.trim().split(/\s+/).map(BigInt));assert.equal(L.length,2*(B+1));assert(L.every(r=>r.length===m));return [L.slice(0,B+1),L.slice(B+1),hash(f)];};
if(process.argv.includes('--small')){
 const B=19,m=27,[Q,P]=tables(m,B),S=[new Set(),new Set([1n])],V=[new Set(),new Set()];
 for(let t=2;t<=B;t++){const z=new Set(S[t-1]),p=new Set(V[t-1]);for(let j=1;2*j<=t;j++)for(const x of S[j])for(const y of S[t-j]){z.add(x+y);z.add(x*y);if(x>=2n&&y>=2n)p.add(x*y);}S.push(z);V.push(p);}
 const max=s=>{const out=Array(m).fill(0n);for(const n of s){const r=Number(n%BigInt(m));if(n>out[r])out[r]=n;}return out;};
 for(let t=0;t<=B;t++){assert.deepEqual(Q[t],max(S[t]));assert.deepEqual(P[t],max(V[t]));}
 console.log(JSON.stringify({B,m,integerValues:S[B].size,productValues:V[B].size}));process.exit();
}
const fineBytes=fs.readFileSync('root-matrix-large.json'),rankBytes=fs.readFileSync('rank-two-results.json');
assert.equal(hash(fineBytes),'2643cbab1db10380355471c959dbb19c5e854a31d5512d9644eaea4b51986b32');
assert.equal(hash(rankBytes),'46a41a323a3739dc427c22cc702baf6b7af7cb5aeeeae7533ba7ed3f88a43ab8');
const addedBefore=new Map(JSON.parse(rankBytes).rows.map(([k,_,cuts])=>[k,new Set(cuts.map(([a])=>a))]));
const QP=mods.map(m=>tables(m,T));
for(let j=0;j<mods.length;j++){const [Q,P]=QP[j],m=mods[j];for(let t=0;t<=T;t++)for(let r=0;r<m;r++){assert(P[t][r]<=Q[t][r]);assert(t===0||P[t-1][r]<=P[t][r]);assert(P[t][r]===0n||P[t][r]>=4n&&P[t][r]%BigInt(m)===BigInt(r));}}
const C=[0,1];for(let i=2;i<=1458;i++){let c=i;for(let a=1;2*a<=i;a++)c=Math.min(c,C[a]+C[i-a]);for(let a=2;a*a<=i;a++)if(i%a===0)c=Math.min(c,C[a]+C[i/a]);C[i]=c;}
const E=[0n,1n];for(let b=2;b<=T;b++){let z=0n;for(let i=1;2*i<=b;i++){let a=E[i]+E[b-i],p=E[i]*E[b-i];if(a>z)z=a;if(p>z)z=p;}E[b]=z;}
const thresholds=[1,2,3,4,5,6,7,8,9,10];let sum=[0,0,0],counts=mods.map(()=>[0,0]),items=[],defectTotals=thresholds.map(()=>0);
for(const {k,cap,large} of JSON.parse(fineBytes).items){
 const n=2n**BigInt(k), B=2*k-1;let g=0n;for(let i=1;2*i<=B;i++)if(E[i]+E[B-i]>=n&&E[i]>g)g=E[i];
 assert(g===BigInt(cap)&&3n*g<n);
 const add=addedBefore.get(k)??new Set, init=large.filter(a=>!add.has(a)), all=[],old=[],defects=thresholds.map(()=>0);
 for(const a of init){const x=n-BigInt(a),t=B-C[a];const ordinary=[],prod=[];for(let i=0;i<thresholds.length;i++)if(3n**BigInt(t-thresholds[i])<x**3n){defects[i]++;defectTotals[i]++;}
  for(let j=0;j<mods.length;j++){
   const r=Number(x%BigInt(mods[j])),[Q,P]=QP[j];
   if(x>Q[t][r]){ordinary.push(mods[j]);counts[j][0]++;}
   if(x>P[t][r]){prod.push(mods[j]);counts[j][1]++;}
  }
  if(ordinary.length)old.push([a,t,ordinary]);if(prod.length)all.push([a,t,prod]);
 }
 sum[0]+=init.length;sum[1]+=init.length-old.length;sum[2]+=init.length-all.length;
 items.push({k,cap,initial:init.length,defects,ordinary:old,product:all});
}
console.log(JSON.stringify({sum,counts,thresholds,defectTotals,hashes:mods.map((m,j)=>[m,QP[j][2]]),items}));
