// node replay.js; stdout contains exact matched allocation IDs
const replay=function replay(rec){
const [ns,B,{P}]=rec,N=BigInt(ns),E=[0n,1n],hi=[new Set()],ex=[new Set(),new Set([1n])];let pairOps=0;
for(let b=2;b<=B;b++){
 let e=0n;for(let i=1;i<b;i++){for(const q of [E[i]+E[b-i],E[i]*E[b-i]])if(q>e)e=q;}E.push(e);
 if(b<=8){let s=new Set();for(let i=1;i<b;i++)for(const u of ex[i])for(const v of ex[b-i]){s.add(u+v);s.add(u*v);}ex[b]=s;}
}
for(let b=1;b<=B;b++){let s=new Set();if(b<=8){for(const v of ex[b])if(5n*v>4n*E[b])s.add(v);}
 else for(let i=1;i<=b-i;i++){if(5n*(E[i]+E[b-i])>4n*E[b])throw Error('additive root threshold '+b);for(const u of hi[i])for(const v of hi[b-i]){pairOps++;if(5n*u*v>4n*E[b])s.add(u*v);}}hi[b]=s;}
for(let b=12;b<=B;b++){if(E[b]!==3n*E[b-3]||hi[b].size!==hi[b-3].size||[...hi[b-3]].some(v=>!hi[b].has(3n*v)))throw Error('periodicity '+b);}
function pass(n,b){if(b<=8)return ex.slice(1,b+1).some(s=>s.has(n));if(5n*n<=4n*E[b])return true;return hi[b].has(n);}
const mods=[8,27,32];
const maxres=mods.map(m=>{const g=[[],Array(m).fill(0n)];g[1][1]=1n;
  for(let b=2;b<=B;b++){const row=g[b-1].slice();
   for(let i=1;i<=b-i;i++){const l=g[i],r=g[b-i];
   for(let u=0;u<m;u++)if(l[u])for(let v=0;v<m;v++)if(r[v]){
    let j=(u+v)%m, x=l[u]+r[v];if(x>row[j])row[j]=x;
    j=(u*v)%m;x=l[u]*r[v];if(x>row[j])row[j]=x;
   }}g[b]=row;
  }return g;});
const base=(n,b)=>mods.every((m,i)=>maxres[i][b][Number(n%BigInt(m))]>=n);
let results=P.map(([s])=>{const d=BigInt(s);if(N%d)throw Error('divisor');const q=N/d;let allowed=[],excluded=[],old=[],added=[];for(let i=1;i<B;i++){let b=B-i;if(d>E[i]||q>E[b])continue;const reason=[!pass(d,i)?'left':null,!pass(q,b)?'right':null].filter(Boolean);if(reason.length)excluded.push([i,b,reason]);else allowed.push([i,b]); if(base(d,i)&&base(q,b)){old.push([i,b]);if(reason.length)added.push([i,b]);}}return{d:s,allowed,excluded,old,added};});
return{shells:hi.slice(1).reduce((m,x)=>Math.max(m,x.size),0),pairOps,results};
};
const r=replay(["1063846660765168474360135184758151440",232,{"cap":6,"A":[[1,231]],"P":[[2,230,3],[4,228,5],[5,227,5],[8,226,7],[10,225,7],[13,224,8],[16,224,9],[20,223,9],[26,222,10],[40,221,11],[52,220,12],[80,219,13],[104,218,14],[208,216,16]]}]);
const count=r.results.reduce((a,x)=>[a[0]+x.allowed.length+x.excluded.length,a[1]+x.allowed.length,a[2]+x.old.length,a[3]+x.added.length],[0,0,0,0]);
if(JSON.stringify(count)!=="[77,63,48,0]")throw Error('mismatch');
console.log(JSON.stringify({count,...r}));
