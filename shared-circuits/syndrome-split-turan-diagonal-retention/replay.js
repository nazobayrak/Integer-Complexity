function candidates(q,k){
 const out=[];
 function rec(s,lo){if(s.length===k){out.push(s);return}for(let a=lo;a<=Math.floor((q-1)/3);a++){let t=[...s,a];if(t.every(x=>t.every(y=>t.every(z=>(x===y&&y===z)||(x+y+z)%3||!t.includes((x+y+z)/3)))))rec(t,a+1);}}
 rec([],0);return out;
}
function hist(q,n,S){
 const m=x=>(x%q+q)%q, W=([a,b,c])=>[n*(a+b+c),(-n-1)*a-n*b+(3*n+1)*c,(n+1)*a+(-3*n-1)*b+n*c];
 const d=new Map();
 for(const a of S)for(const b of S)for(const c of S){const [u,v,w]=W([a,b,c]);for(const x of S)for(const y of S)for(const z of S){
  const l=(m(3*n*x-u)*q+m(n*y-v))*q+m(-n*z-w);
  d.set(l,(d.get(l)??0)+1);
 }}
 if(d.get(0)!==S.length)throw Error('not diagonal');
 return d;
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const q=37,n=9;
const boxes=[...candidates(q,5).filter(a=>a[0]===0),[0,1,6,7]],H=boxes.map(S=>hist(q,n,S)),U=[...new Set(H.flatMap(h=>[...h.keys()]))];

const assert=require("node:assert/strict");
const P=[0,9,0,2,9,2],D=[4,7,4,7],J=[24030,42692,28029,9367],A=U.filter(x=>x!==0);
const wx=j=>P.reduce((s,w,i)=>s+w*(H[i].get(j)??0),0), wy=j=>H[6].get(j)??0;
assert.equal(Math.max(...A.map(wx)),162);
for(let i=0;i<6;i++)assert.ok(D.reduce((s,w,j)=>s+w*(H[i].get(J[j])??0),0)>=162);
assert.equal(Math.max(...A.map(wy)),4);

const choose2=n=>n*(n-1)/2;
function turanDelete(l,k){
 if(l<k)return 0;
 const q=Math.floor(l/(k-1)),r=l%(k-1);
 return (k-1-r)*choose2(q)+r*choose2(q+1);
}
let graphs=0;
for(let l=1;l<=5;l++){
 const E=[];for(let i=0;i<l;i++)for(let j=i+1;j<l;j++)E.push((1<<i)|(1<<j));
 const pop=i=>i.toString(2).replaceAll("0","").length;
 for(let k=2;k<=l;k++){
  const K=Array.from({length:1<<l},(_,i)=>i).filter(i=>pop(i)===k);
  let min=100;
  for(let u=0;u<(1<<E.length);u++){
   graphs++;
   if(K.every(v=>E.some((e,i)=>(u&(1<<i))&&(e&v)===e)))min=Math.min(min,pop(u));
  }
  assert.equal(min,turanDelete(l,k));
 }
}
const norm=(a,b)=>{if(b<0){a=-a;b=-b;}const g=gcd(Math.abs(a),b);return [a/g,b/g]};
const report=[];
for(let k=2;k<=5;k++){
 const f5=turanDelete(5,k),f4=turanDelete(4,k);
 const row={k,T5:f5,T4:f4,fiveOnly:norm(22*f5,162).join("/"),fourOnly:f4?norm(f4,4).join("/"):null};
 if(f4){
  // Combine distribution strategies after normalizing each payoff by its Turan obstruction.
  // Line (a*w+b*(1-w)) / (22*T5*T4), w=probability weight in the normalized mixture.
  const L=[...new Map(A.map(j=>{const a=wx(j)*f4,b=wy(j)*22*f5;return [a+":"+b,{a,b,j}];})).values()];
  let best={num:Infinity,den:1};
  for(const C of L){
   for(const V of [{a:1,b:1},{a:0,b:0},...L]){
    if(C===V)continue;
    let [p,q]=V.a===V.b?[V.a,1]:[V.b-C.b,C.a-C.b-V.a+V.b];
    if(q===0)continue;if(q<0){p=-p;q=-q;}
    if(p<0||p>q)continue;
    const worst=Math.max(...L.map(({a,b})=>a*p+b*(q-p)));
    if(worst*best.den<best.num*q)best={num:worst,den:q,p,q};
   }
  }
  const {p,q}=best;
  // Expected cost divided by expected Turan bound uses the following ordinary probability.
  row.mixFiveProbability=norm(p*f4,p*f4+(q-p)*f5).join("/");
  row.openMixThreshold=norm(22*f5*f4*best.den,best.num).join("/");
  row.lineCount=L.length;
  const [a,b]=row.mixFiveProbability.split("/").map(Number);
  const [s,t]=row.openMixThreshold.split("/").map(Number);
  assert.equal(Math.max(...A.map(j=>s*(a*wx(j)+(b-a)*22*wy(j))-t*(a*22*f5+(b-a)*22*f4))),0);
 }
 report.push(row);
}
console.log(JSON.stringify({activeNonzero:A.length,graphs,report},null,2));
