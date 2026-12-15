const B=390,cut=15,P=[1n],E=[0n,1n];
for(let i=1;i<=B;i++)P.push(3n*P.at(-1));
for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const desc=(a,b)=>a<b?1:a>b?-1:0;
const gt=(n,b)=>15n*n>8n*E[b],gt2=(n,b)=>3n*n>2n*E[b];
const F=[[],[1n]];
for(let b=2;b<=18;b++){const z=new Set();for(let i=1;i<=b-i;i++)for(const x of F[i])for(const y of F[b-i]){z.add(x+y);z.add(x*y);} F[b]=[...z].sort(desc);}
function shell(high,start){
 const X=[[],[1n]],A=[];
 for(let b=2;b<=B;b++){
  const z=new Set();A[b]=[];
  if(b<start)for(const v of F[b]){if(high(v,b))z.add(v);}
  else for(let i=1;i<=b-i;i++){
   const j=b-i;
   if(high(E[i]+E[j],b)){
    if(i!==1)throw Error('non-unit '+b);
    for(const v of X[b-1]){if(!high(v+1n,b))break;z.add(v+1n);A[b].push(v+1n);}
   }
   for(const x of X[i]){
    if(!high(x*E[j],b))break;
    for(const y of X[j]){const v=x*y;if(!high(v,b))break;z.add(v);}
   }
  }
  X[b]=[...z].sort(desc);
  if(b<=18){const Y=F[b].filter(x=>high(x,b));if(Y.length!==X[b].length||Y.some((x,i)=>x!==X[b][i]))throw Error('exact small');}
 }
 return [X,A];
}
const [X,A]=shell(gt,cut),[Y]=shell(gt2,9);
const shell2Types=[];
for(let b=1;b<=8;b++)for(const x of Y[b])if(x**3n!==P[b])shell2Types.push([b,x]);
function prefix(T,c,d){
 const profiles=new Map(),seen=new Set(),c3=BigInt(c)**3n,d3=BigInt(d)**3n;
 function gen(i,b,n){
  const k=b+':'+n,sk=i+':'+k;if(seen.has(sk))return;seen.add(sk);profiles.set(k,[b,n]);
  for(let j=i;j<T.length;j++){
   const [v,x]=T[j],t=b+v,y=n*x;
   if(d3*y**3n>c3*3n**BigInt(t))gen(j,t,y);
  }
 }
 gen(0,0,1n);return [...profiles.values()];
}
const pr2=prefix(shell2Types,3,5),A2=[];
for(let a=cut;a<=B;a++){
 const z=new Set();for(const [d,u] of pr2){const r=a-1-d;if(r<0||r%3!==0)continue;const x=u*P[r/3];if(gt(x+1n,a)&&gt2(x,a-1))z.add(x+1n);}
 if(A[a].length!==z.size||A[a].some(x=>!z.has(x)))throw Error('large grammar '+a);
 A2[a]=[...z];
}
const T=[];
for(let b=1;b<cut;b++)for(const x of X[b])if(x**3n!==P[b])T.push([b,x]);
const pr=prefix(T,12,25);
const K0=120,L=30;
const assert=(x,msg='assert')=>{if(!x)throw Error(msg)};
function decorate(s){
 const threshold=8n*E[3*K0+s];
 const monomials=new Set(), groups=new Map(), pure=new Set();
 for(const [d,u] of pr){
  if((s-d)%3===0){const v=(s-d)/3, D=Math.max(1,-v);
   if(15n*u*3n**BigInt(v+D)>8n*[3n,4n,6n][s]*3n**BigInt(D-1)){
     assert(K0+v>=0,'pure onset');pure.add(u*3n**BigInt(K0+v));
   }
  }
  if(42875n*u**3n<=13824n*3n**BigInt(d))continue;
  for(const [g,v] of pr2){
   if((s-d-g-1)%3!==0)continue;
   const jmin=Math.max(0,Math.ceil((cut-1-g)/3));
   const m0=1+g+3*jmin;
   const a0=v*3n**BigInt(jmin);
   if(!gt2(a0,m0-1))continue;
   // We may admit every syntactically constructible branch.
   // All branches below have explicit total cost; the global threshold is checked independently.
   let f=u,lo=0;while(f%3n===0n){f/=3n;lo++;}
   const shift=(s-d-g-1)/3, hi=shift-jmin+lo;

   const D=Math.max(1,-shift,-hi);
   if(15n*(u*v*3n**BigInt(shift+D)+f*3n**BigInt(hi+D))<=8n*[3n,4n,6n][s]*3n**BigInt(D-1))continue;
   assert(K0+shift>=0,'competitive onset '+JSON.stringify([s,d,g,hi,lo]));
   const W=u*v*3n**BigInt(K0+shift);
   if(15n*W>=threshold){
    assert(hi>=-L&&K0-L>=lo,'incompatible trim '+JSON.stringify([s,d,g,hi,lo]));
    const id=W+':'+f;
    if(!groups.has(id)||groups.get(id).lo>lo)groups.set(id,{W,f,lo});
   }else assert(15n*(W+f*3n**BigInt(K0-L))<=threshold,'finite tail not in cut');
   for(let r=K0-L+1;r<=K0+hi;r++){
    const val=W+f*3n**BigInt(r);if(15n*val>threshold)monomials.add(val);
   }
  }
 }
 for(const w of pure)monomials.add(w);
 const independent=[...groups.values()];
 for(const A of independent)for(const D of independent)if(A.W<D.W)assert(A.W+A.f*3n**BigInt(K0-L)<D.W,'overlapping leading intervals');
 for(const v of monomials)for(const {W,f,lo} of independent){
  if(v<=W||(v-W)%f)continue;
  let z=(v-W)/f,k=0;while(z%3n===0n){z/=3n;k++;}
  if(z!==1n||k>K0-L)continue;
  assert(k>=lo,'late tail collision');
  monomials.delete(v);break;
 }
 const offset=monomials.size+independent.reduce((n,x)=>n+1-L-x.lo,0);
 return {s,monomials:[...monomials],independent,offset,slope:independent.length};
}
const info=[0,1,2].map(s=>decorate(s));
function evalShell(K,I){
 const u=3n**BigInt(K-K0), z=new Set(I.monomials.map(x=>u*x));
 for(const {W,f,lo} of I.independent)for(let r=lo;r<=K-L;r++)z.add(u*W+f*3n**BigInt(r));
 assert(z.size===I.slope*K+I.offset);
 return z;
}
let checks=0, budgets=0;
for(const I of info)for(let K=K0;3*K+I.s<=B;K++){
 const z=evalShell(K,I),Z=X[3*K+I.s];
 assert(z.size===Z.length&&Z.every(x=>z.has(x)),'exact shell mismatch '+(3*K+I.s));
 budgets++;checks+=z.size;
}
console.log(JSON.stringify({K0,L,prefixes:[pr.length,pr2.length],checks,budgets,classes:info.map(I=>({s:I.s,offset:I.offset,slope:I.slope,finite:I.monomials.length,finiteMonomials:I.monomials.map(String),terms:I.independent.map(({W,f,lo})=>[String(W),String(f),lo])}))},null,2));
