// node replay.js; exact shell sets and matched factor-5199 allocations
const r=(function verify(rec){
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
let total=0,max=0,legacy=0;for(let b=9;b<=B;b++){
 const z=new Set();function put(d,n){if(d<=b&&(b-d)%3===0){const x=n*P[(b-d)/3];if(gt(x,b))z.add(x);}}
 for(const [d,c] of profiles.values()){if(d>b)continue;put(d,c);if(125n*c**3n>64n*P[d])for(let a=9+(b-d)%3;a+d<=b;a+=3)for(const x of A[a])put(a+d,c*x);}
 if(z.size!==X[b].size||[...z].some(x=>!X[b].has(x)))throw Error('grammar '+b);
 const atMost=new Set([...X[b],...[...X[b-1]].filter(n=>gt(n,b))]);if(b<=18){const check=new Set([...F[b],...F[b-1]].filter(n=>gt(n,b)));if(atMost.size!==check.size||[...check].some(n=>!atMost.has(n)))throw Error('at most');}
 total+=z.size;max=Math.max(max,z.size);legacy+=atMost.size-z.size;
}const [s,bb,ids]=rec,N=BigInt(s); const ms=[8,27,32];const R=ms.map(m=>{const Q=[[],Array(m).fill(0n)];Q[1][1]=1n;for(let b=2;b<B;b++){const a=Q[b-1].slice();for(let i=1;i<=b-i;i++)for(let u=0;u<m;u++)if(Q[i][u])for(let v=0;v<m;v++)if(Q[b-i][v]){let j=(u+v)%m,z=Q[i][u]+Q[b-i][v];if(z>a[j])a[j]=z;j=u*v%m;z=Q[i][u]*Q[b-i][v];if(z>a[j])a[j]=z;}Q[b]=a;}return Q;});
 const pass=(n,b)=>ms.every((m,i)=>n<=R[i][b][Number(n%BigInt(m))]);const hit=(n,b)=>gt(n,b)&&!X[b].has(n);let raw=0,old=0,shell=0,extra=[];
 for(const j of ids){const v=BigInt(j),w=N/v;if(N%v)throw Error('factor');for(let b=1;b<bb;b++){const c=bb-b;if(v>E[b]||w>E[c])continue;raw++;const h=hit(v,b)||hit(w,c);if(h)shell++;if(pass(v,b)&&pass(w,c)){old++;if(h)extra.push([j,b,c]);}}}
 return {B,smallTypes:T.length,profiles:profiles.size,total,max,atMostExtra:legacy,raw,old,shell,extra};
})(["1063846660765168474360135184758151440",232,[2,4,5,8,10,13,16,20,26,40,52,80,104,208]]);
if(JSON.stringify(r)!=="{\"B\":232,\"smallTypes\":16,\"profiles\":368,\"total\":29454,\"max\":379,\"atMostExtra\":0,\"raw\":77,\"old\":48,\"shell\":21,\"extra\":[]}")throw Error('counter mismatch');
console.log(JSON.stringify(r));
