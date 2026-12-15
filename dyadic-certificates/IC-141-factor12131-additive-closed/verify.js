
const B=247,P=[1n],E=[0n,1n],F=[[],[1n]];
for(let i=1;i<=B;i++)P.push(3n*P[i-1]);
for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const desc=(a,b)=>a>b?-1:a<b?1:0;
const assert=(r,x='bad')=>{if(!r)throw Error(x)};
for(let b=2;b<=16;b++){const Z=new Set();for(let i=1;i<=b-i;i++)for(const x of F[i])for(const y of F[b-i]){Z.add(x+y);Z.add(x*y);} F[b]=[...Z];}
function shells(a,d){
 const S=[[],[1n]];
 for(let b=2;b<=B;b++){
  const high=x=>d*x>a*E[b],Z=new Set();
  if(b<=15)for(const n of F[b]){if(high(n))Z.add(n);}
  else for(let i=1;i<=b-i;i++){
   const j=b-i;
   assert(E[i]*E[j]<=E[b],'growth not supermult');
   if(high(E[i]+E[j])){
    assert(i<=2,'need larger small sum');
    for(const x of F[i]){
     assert(a*E[b]-d*x>=a*E[j],'not inherited');
     for(const y of S[j]){if(!high(x+y))break;Z.add(x+y);}
    }
   }
   for(const x of S[i]){
    if(!high(x*E[j]))break;
    for(const y of S[j]){if(!high(x*y))break;Z.add(x*y);}
   }
  }
  S[b]=[...Z].sort(desc);
  if(b<=16){
   const t=F[b].filter(high).sort(desc);assert(t.length===S[b].length&&t.every((x,j)=>x===S[b][j]),'small mismatch');
  }
 }
 return S;
}

const fs=require('node:fs'), ms=[64,81,125,128,169,243,256,343,625,729];
const D=ms.map(m=>fs.readFileSync('m'+m,'utf8').trim().split('\n').map(r=>r.trim().split(/ +/).map(BigInt)));
for(const [i,m] of ms.entries()){
 assert(D[i].length>B,'table horizon');
 for(let b=0;b<=B;b++){
  const r=D[i][b];assert(r.length===m);
  let v=0n;
  for(let x=0;x<m;x++){assert(r[x]===0n||r[x]%BigInt(m)===BigInt(x));if(r[x]>v)v=r[x];}
  assert(v===E[b]);
 }
}
const Sm=1000,C=[0,1];
for(let n=2;n<=Sm;n++){
 let v=n;
 for(let i=1;i*2<=n;i++)v=Math.min(v,C[i]+C[n-i]);
 for(let d=2;d*d<=n;d++)if(n%d===0)v=Math.min(v,C[d]+C[n/d]);
 C[n]=v;
}
const rules=[[4n,5n],[2n,3n],[8n,15n],[1n,2n],[7n,15n]].map(([a,d])=>({a,d,S:null,sets:null}));
function fill(rule){
 if(!rule.S){rule.S=shells(rule.a,rule.d);rule.sets=rule.S.map(x=>new Set(x));}
 return rule;
}
const known=new Map(), proof=[];
const M=ms.map(BigInt);
function live(n,b){
 if(n<1n||b<1||E[b]<n)return false;
 if(n<=BigInt(Sm))return C[Number(n)]<=b;
 if((known.get(n)??0)>b)return false;
 for(let i=0;i<M.length;i++)if(n>D[i][b][Number(n%M[i])])return false;
 const R=rules.find(t=>t.d*n>t.a*E[b]);
 if(R&&!fill(R).sets[b].has(n))return false;
 return true;
}
function add(n,b){
 let cap=0n;
 for(let i=1;2*i<=b;i++)if(E[i]+E[b-i]>=n&&E[i]>cap)cap=E[i];
 cap=cap>n/2n?n/2n:cap;
 if(cap>BigInt(Sm))return null;
 const a=[];for(let x=1;x<=Number(cap);x++)if(live(n-BigInt(x),b-C[x]))a.push([x,b-C[x]]);
 return a;
}
const memprod=new Map();
function product(n,b){
 const rule=rules.find(t=>t.d*t.d*n>t.a*t.a*E[b]);if(!rule)return null;
 const {S,sets,a,d}=fill(rule), key=n+':'+b;
 let R=memprod.get(key);
 if(!R){
  R=new Map();
  for(let i=1;i<b;i++){
   const j=b-i;
   for(const x of S[i]){
    if(x*E[j]<n)break;
    if(x<=1n||x>=n||n%x)continue;
    const y=n/x;
    if(d*y>a*E[j]&&!sets[j].has(y))continue;
    const small=x<y?x:y,k=x<=y?i:j;
    if(!R.has(small))R.set(small,new Set());
    R.get(small).add(k);
   }
  }
  memprod.set(key,R);
 }
 return [...R].sort((a,b)=>a[0]<b[0]?-1:1).map(([x,ks])=>[x,[...ks].sort((x,y)=>x-y).filter(k=>live(x,k)&&live(n/x,b-k))]).filter(([,ks])=>ks.length);
}
function next(n,b){
 if(!live(n,b))return [];
 if(n<=BigInt(Sm))return null;
 const A=add(n,b),P=product(n,b);
 if(A===null||P===null)return null;
 const children=A.map(([x,c])=>[n-BigInt(x),c]);
 if(!P.length)return children;
 const D=P.at(-1)[0];
 if(D<=BigInt(Sm)&&n>D**3n){
  for(const [d] of P){
   const z=n/d,c=b-C[Number(d)], t=add(z,c);
   if(t===null)return null;
   for(const [x,k] of t)children.push([z-BigInt(x),k]);
  }
  return children;
 }
 return null;
}
const T=455934283185072203297200793467779188n;
const cases=[['T−1',T-1n,228],['T−2',T-2n,227],['T/2−1',T/2n-1n,226],['T/4−1',T/4n-1n,224]];
function record(n,b){known.set(n,Math.max(known.get(n)??0,b+1));proof.push([String(n),b]);}

for(let b=2;b<=B;b++){
 let best=0n;
 for(let i=1;2*i<=b;i++)for(const v of [E[i]+E[b-i],E[i]*E[b-i]])if(v>best)best=v;
 assert(best===E[b],'exact E '+b);
}
const initial=cases.map(([id,n,b])=>({id,add:add(n,b),product:product(n,b)?.map(([n,s])=>[String(n),s]),children:next(n,b)?.map(([n,c])=>[String(n),c])}));
for(const [z,b] of JSON.parse(fs.readFileSync('proof.json','utf8'))){
 const n=BigInt(z),t=next(n,b);
 assert(t!==null&&t.every(([z,c])=>!live(z,c)),String(n)+':'+b);
 record(n,b);
}
const final=cases.map(([id,n,b])=>({id,closed:!live(n,b),remaining:next(n,b)?.map(([n,c])=>[String(n),c])??null}));
assert(final.every(x=>x.closed),'open required descendant');

const cert=JSON.parse(fs.readFileSync('lucas.json','utf8')), passed=new Set();
const gcd=(a,b)=>b?gcd(b,a%b):a;
function power(a,e,p){let v=1n;while(e){if(e&1n)v=v*a%p;a=a*a%p;e>>=1n;}return v;}
function lucas(p){
 if(passed.has(p))return;
 if(p<=1000n){
  assert(p>1n);for(let i=2n;i*i<=p;i++)assert(p%i!==0n,'small primality');
 }else{
  const [L,w]=cert[String(p)], l=L.map(BigInt), a=BigInt(w);
  assert(l.every(q=>q>=2n&&q<p)&&l.reduce((a,b)=>a*b,1n)===p-1n);
  for(const q of l)lucas(q);
  assert(power(a,p-1n,p)===1n);
  for(const q of new Set(l))assert(gcd(power(a,(p-1n)/q,p)+p-1n,p)===1n,'Lucas witness');
 }
 passed.add(p);
}
const fac=[2n,2n,2419873n,2312096153n,20372474980721988613n];
assert(fac.reduce((a,b)=>a*b,1n)===T);
for(const n of fac)lucas(n);
const divisors=[...fac.reduce((S,p)=>new Set([...S,...[...S].map(x=>x*p)]),new Set([1n]))];
const potential=divisors.filter(d=>d>1n&&d*d<=T&&Array.from({length:228},(_,i)=>i+1).some(k=>live(d,k)&&live(T/d,229-k)));
assert(potential.every(d=>d===2n||d===4n)&&T>4n**3n,'parent product census');
assert(add(T,229)?.length===0);
for(const d of potential)assert(add(T/d,229-C[Number(d)])?.length===0);
known.set(T,230);
const W=T+1n;
assert(W*12131n===5530938789318110898198342825557629341759n);
assert(add(W,230)?.length===0);
console.log(JSON.stringify({initial,proofRows:proof.length,final,parent:{T:String(T),productSmallIDs:potential.map(String),lowerBound:230},outer:{W:String(W),trial:230,additive:[]}},null,2));
