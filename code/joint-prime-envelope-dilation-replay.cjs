'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},abs=a=>a<0n?-a:a;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},Q=(a,b=1n)=>{let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),one=[1n,1n],zero=[0n,1n],eq=(a,b)=>a[0]*b[1]===a[1]*b[0],less=(a,b)=>a[0]*b[1]<a[1]*b[0];
function depth(c,p){if(c[0]===0n)return 0;let a=abs(c[0]),b=c[1],v=0;while(a%p===0n){a/=p;v++}while(b%p===0n){b/=p;v--}return Math.max(0,-v)}
const dv=(c,ps)=>ps.map(p=>depth(c,p)),le=(a,b)=>a.every((x,i)=>x<=b[i]),plus=(a,b)=>a.map((x,i)=>x+b[i]);
function insert(L,v){if(L.some(w=>le(v,w)))return;for(let i=L.length-1;i>=0;i--)if(le(L[i],v))L.splice(i,1);L.push(v)}
function make(g,N,M,k){let D=Array.from({length:N+1},()=>Array.from({length:M+1},()=>[])),zero=Array(k).fill(0);
 for(let x=0;x<=N;x++)for(let y=0;y<=M;y++){let L=D[x][y];insert(L,zero);if(x)for(let w of D[x-1][y])insert(L,w);if(y)for(let w of D[x][y-1])insert(L,w);
  for(let {cost:[a,b],d} of g)if(x>=a&&y>=b){assert(a+b>0,'pointed');for(let w of D[x-a][y-b])insert(L,plus(w,d));}
 }return D}
const contains=(A,B)=>B.every(v=>A.some(w=>le(v,w)));
const maxima=(L,k)=>Array.from({length:k},(_,i)=>Math.max(...L.map(v=>v[i])));
let seed=193811,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
let stats={prefixPairs:0,scalarComparisons:0,jointInclusions:0,jointDifferences:0,paretoStates:0,sharpPrefix:0,sharpForest:0,sharpPrimeCoordinates:0,rayControls:0};
for(let rep=0;rep<320;rep++){
 let k=2+rnd(2),ps=[2n,3n,5n].slice(0,k),P=new Map([['0,0',one]]),H=new Map,Qp=new Map([['0,0',one]]);
 for(let [i,j] of [[1,0],[0,1],[1,1],[2,0]]){let d=ps.reduce((v,p)=>v*p**BigInt(rnd(3)),1n),a=BigInt(rnd(13)-6);if(a)P.set(i+','+j,Q(a,d))}
 for(let a=0;a<=2;a++)for(let b=0;b<=2;b++){if(!a&&!b)continue;let v=Q(BigInt(rnd(7)-3));H.set(a+','+b,v);
  for(let [key,c] of P){if(key==='0,0')continue;let [i,j]=key.split(',').map(Number);if(i<=a&&j<=b)v=sub(v,mul(c,Qp.get((a-i)+','+(b-j))||zero));}
  Qp.set(a+','+b,v);
 }
 for(let a=0;a<=2;a++)for(let b=0;b<=2;b++){let v=zero;for(let [s,c] of P){let [i,j]=s.split(',').map(Number);if(i<=a&&j<=b)v=add(v,mul(c,Qp.get((a-i)+','+(b-j))||zero));}
 assert(eq(v,H.get(a+','+b)||one),'integral rectangle');}
 let resource=rep%2===0?([a,b])=>[a,b]:([a,b])=>[a+b,b],gens=F=>[...F].filter(([s,c])=>s!=='0,0'&&c[0]).map(([s,c])=>({cost:resource(s.split(',').map(Number)),d:dv(c,ps)}));
 let A=make(gens(P),2*k,2*k,k),B=make(gens(Qp),2*k,2*k,k);stats.prefixPairs++;
 for(let a=0;a<=2;a++)for(let b=0;b<=2;b++){
   let x=A[a][b],y=B[a][b];assert(maxima(x,k).every((v,i)=>v===maxima(y,k)[i]),'scalar common envelope');stats.scalarComparisons+=k;
   assert(contains(A[a*k][b*k],y)&&contains(B[a*k][b*k],x),'joint factor m');stats.jointInclusions+=2;
   if(!contains(x,y)||!contains(y,x))stats.jointDifferences++;stats.paretoStates+=x.length+y.length;
   for(let [from,to] of [[x,B],[y,A]])for(let v of from){let d=v.filter(z=>z>0).length;assert(to[a*d][b*d].some(w=>le(v,w)),'active prime refinement');}
 }
}
const primes=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n],degrees=[1,2,3,4,5,6,10,12,15,20];
function lcm(a,b){return a*b/Number(gcd(BigInt(a),BigInt(b)))}
for(let m=1;m<=10;m++){
 let ps=primes.slice(0,m),h=m+1,N=1;for(let j=1;j<=m;j++)N=lcm(N,degrees[j-1]);
 let A=ps.map(p=>Q(1n,p**BigInt(h))),sum=A.reduce(add,zero);assert(less(sum,one),'small positive coefficients');
 let B=[one];for(let n=1;n<=N;n++){let v=one;for(let j=0;j<m;j++)if(degrees[j]<=n)v=sub(v,mul(A[j],B[n-degrees[j]]));assert(v[0]>0n&&!less(one,v),'positive prefix');B.push(v);}
 let d=dv(B[N],ps);assert(d.every((x,j)=>x===h*N/degrees[j]),'sharp synchronized prime box');
 let minCost=d.reduce((s,x,j)=>s+(x/h)*degrees[j],0);assert(minCost===m*N,'sharp prefix dilation');stats.sharpPrefix++;stats.sharpPrimeCoordinates+=m;
 let C=[one];for(let a of A){let D=Array.from({length:C.length+1},()=>zero);for(let i=0;i<C.length;i++){D[i]=add(D[i],C[i]);D[i+1]=add(D[i+1],mul(C[i],a));}C=D;}
 assert(C.every(c=>!less(one,c)),'positive collected coefficient cap');let w=dv(C[1],ps);assert(w.every(x=>x===h),'raw-to-collected sharp box');
 let t=w.reduce((s,x)=>s+x/h,0);assert(t===m,'sharp raw dilation');stats.sharpForest++;
}
for(let rep=0;rep<80;rep++){
 let v=[1+rnd(3),1+rnd(3),1+rnd(3)],gens=Array.from({length:4},()=>{let t=1+rnd(4);return {cost:[1+rnd(4),1+rnd(4)],d:v.map(x=>x*t)}});
 let A=make(gens,6,6,3);for(let i=0;i<=6;i++)for(let j=0;j<=6;j++){let L=A[i][j];assert(L.length===1&&le(maxima(L,3),L[0]),'ray box exact');stats.rayControls++;}
}
if(typeof module!=='undefined')console.log(JSON.stringify(stats));
