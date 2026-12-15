console.log(JSON.stringify((()=>{
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const rng=n=>[...Array(n).keys()];
function predicted(P,Q,N){
 const d=gcd(P,Q),p=P/d,q=Q/d,trip=[];
 N=Math.min(N,p*q*d);
 let units=0,ts=[];
 for(let r=0;r<d;r++){
  const n=Math.max(0,Math.floor((N-1-r)/d)+1),
        iq=p===1?0:rng(p).find(i=>i*q%p===1),A=rng(p).map(()=>[]),edges=[];
  for(let c=0;c<q;c++){
   let z=Math.floor(n/q)+(c<n%q?1:0);
   if(!z)continue;
   let u=c*iq%p,v=(u+z)%p,w=Math.floor((u+z)/p);
   edges.push([u,v,w]);A[u].push([v,w]);A[v].push([u,-w]);
  }
  let comp=0,pot=Array(p);
  for(let start=0;start<p;start++)if(pot[start]===undefined){
   comp++;pot[start]=0;const qq=[start];
   for(const a of qq)for(const [v,w] of A[a])if(pot[v]===undefined){pot[v]=pot[a]+w;qq.push(v);}
  }
  const g=edges.reduce((g,[u,v,w])=>gcd(g,pot[u]+w-pot[v]),0);
  units+=p-comp;
  if(g)ts.push(g);
  trip.push({p,q,n,comp,g});
 }
 const primes=new Set();
 for(let x of ts){for(let i=2;i<=x;i++)if(x%i===0){primes.add(i);while(x%i===0)x/=i;}}
 const rearr=Array(ts.length).fill(1);
 for(const p of primes){
  const vv=ts.map(x=>{let j=0;while(x%p===0){x/=p;j++;}return j;}).sort((a,b)=>a-b);
  vv.forEach((v,i)=>rearr[i]*=p**v);
 }
 return {snf:[...Array(units).fill(1),...rearr],trip};
}
function exact(P,Q,N){
 const a=rng(P).map(()=>Array(Q).fill(0));
 for(let i=0;i<N;i++)a[i%P][i%Q]=1;
 const memo=new Map();
 function det(I,J){
  if(!I)return 1;
  const key=I*256+J;if(memo.has(key))return memo.get(key);
  const b=I&-I,u=31-Math.clz32(b);let v=0,sgn=1;
  for(let j=J;j;j&=j-1){let c=j&-j,w=31-Math.clz32(c);if(a[u][w])v+=sgn*det(I^b,J^c);sgn=-sgn;}
  memo.set(key,v);return v;
 }
 function groups(n){const g=rng(n+1).map(()=>[]);for(let m=1;m<2**n;m++){let k=0;for(let j=m;j;j&=j-1)k++;g[k].push(m);}return g;}
 const U=groups(P),V=groups(Q),out=[];let last=1;
 for(let k=1;k<=Math.min(P,Q);k++){
  let d=0;
  scan:for(let i of U[k])for(let j of V[k]){d=gcd(d,det(i,j));if(d===last)break scan;}
  if(!d)break;
  if(d%last)throw Error("noninteger Smith factor");
  out.push(d/last);last=d;
 }
 return out;
}
let tested=0,torsion=0,max=0,examples={};
for(let P=1;P<=8;P++)for(let Q=1;Q<=8;Q++)for(let N=0;N<=P*Q/gcd(P,Q)+1;N++){
 let u=predicted(P,Q,N),v=exact(P,Q,N);if(JSON.stringify(u.snf)!==JSON.stringify(v))throw Error("SNF mismatch "+[P,Q,N,u.snf,v]);
 tested++;
 if(v.some(x=>x>1)){torsion++;let m=Math.max(...v);max=Math.max(max,m);examples[m]??={P,Q,N,snf:v,blocks:u.trip};}
}
return {tested,torsion,max,examples,control:predicted(3,4,8)};

})()));
