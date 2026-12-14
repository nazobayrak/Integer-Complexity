function build(T,R,M,tri){const alloc=process.hrtime.bigint();const A=Array.from({length:T+1},()=>Array.from({length:M},()=>[])),P=Array.from({length:T+1},()=>Array.from({length:M},()=>[]));A[1][1]=[1n];const allocMs=Number(process.hrtime.bigint()-alloc)/1e6;let ops=0;const push=(dst,v)=>{if(dst.length===R&&v<=dst[R-1])return;if(dst.includes(v))return;let i=dst.findIndex(x=>x<v);if(i<0)i=dst.length;dst.splice(i,0,v);if(dst.length>R)dst.pop();};for(let b=2;b<=T;b++){const out=A[b]=A[b-1].map(x=>x.slice()),products=P[b]=P[b-1].map(x=>x.slice());for(let i=1;2*i<=b;i++)for(let u=0;u<M;u++)for(let v=0;v<M;v++){const x=A[i][u],y=A[b-i][v];for(let j=0;j<x.length;j++)for(let k=0;k<y.length&&(!tri||j+k<R);k++){const a=x[j],c=y[k];push(out[(u+v)%M],a+c);ops++;if(a>1n&&c>1n){const p=a*c;push(products[(u*v)%M],p);push(out[(u*v)%M],p);ops++;}}}}return {A,P,ops,allocMs};}
const assert=require('node:assert/strict'),crypto=require('node:crypto'), fs=require('node:fs');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const [m0,t0,r0,mode='tri']=process.argv.slice(2),M=Number(m0),T=Number(t0),R=Number(r0);
assert(M>=2&&T>=2&&R>=2&&['tri','square'].includes(mode));
const t1=process.hrtime.bigint(), data=build(T,R,M,mode==='tri'), t2=process.hrtime.bigint();
const {A,P,ops,allocMs}=data, enc=v=>JSON.stringify(v,(_,x)=>typeof x==='bigint'?String(x):x);
const result=enc({A,P});
const t3=process.hrtime.bigint();
let checks=0; const gap={};
if(M===3&&T>=399){
 const small=build(9,2,3,true).A; // only used as a consistency control
 assert.equal(small[9][0][0],27n);
 const S=[[0,1n],[1,1n],[2,2n],[3,2n],[4,4n],[4,2n],[5,4n],[5,5n],[6,7n],[6,5n],[7,10n],[7,8n],[8,13n],[8,11n],[9,19n],[9,17n]];
 const op=new Map([['0/1',[0,1n]]]);let d=[[0,1n]];
 for(let j=1;j<=3;j++){d=d.flatMap(([a,b])=>S.slice(1).map(([c,e])=>[a+c,b*e]));for(const [j,v] of d)op.set(j+'/'+v,[j,v]);}
 const E=b=>b<5?BigInt(b):[1n,4n,2n][b%3]*3n**BigInt(Math.floor(b/3)-(b%3===1?1:0));
 let exact=0, choices=0, X=3n**99n;
 for(const [j,v] of op.values())if(v>1n&&v%3n===1n){
   const leading=v*E(3*109-j)/X, goal=8n*3n**8n;
   assert(leading<=goal&&(goal-leading)*X>=v-4n);choices++;
   if(leading===goal&&v===4n)exact++;
 }
 assert(exact>=1);gap.properProductOptions=choices;
 for(let k=6;k<=132;k++){
  const b=3*k+1, value=3n**BigInt(k)-2n**BigInt(k),res=k%2?1:2,cap=A[b][res];
  assert(value>cap[0]||value<cap[0]&&value>cap[1],fail(k,cap));checks++;
  if(b>=329){
   const sec=8n*3n**BigInt(k-2)+4n;
   assert.equal(A[b][1][1],sec);assert.equal(P[b][1][0],sec);
  }
 }
 gap.checked={first:6,last:132,cases:checks};
}
function fail(k,cap){return 'target still survives at k='+k+': '+cap.join(',');}
console.log(enc({M,T,R,sha256:hash(result),gap}));
console.error(enc({mode,ops,setupMs:allocMs,computeMs:Number(t2-t1)/1e6-allocMs,serializationMs:Number(t3-t2)/1e6,rssKiB:process.resourceUsage().maxRSS}));
