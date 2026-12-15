"use strict";
const ok=x=>{if(!x)throw Error("mismatch")};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const val=(a,p)=>{let i=0;while(a%p===0){a/=p;i++}return i};
const pow=(a,e,m)=>{let x=1;for(;e;e>>=1,a=a*a%m)if(e&1)x=x*a%m;return x};
const exact=(a,x,b,y)=>BigInt(a)**BigInt(x)*BigInt(b)**BigInt(y);
function mintrue(lo,hi,p){const end=hi+1;let r=end;while(lo<r){const m=Math.floor((lo+r)/2);if(p(m))r=m;else lo=m+1}return lo}
let cuts=0,phaseTests=0,scan=0;
function fast(z){
 const {a,b,c,d,W,p,q,M,N,R}=z,g=gcd(c,d),u=d/g,v=c/g;
 if(W%g)return null;
 let x=0;while(x<u&&(W-c*x)%d)x++;
 if(x===u||W<c*x)return null;
 const y=(W-c*x)/d,T=Math.floor(y/v), em=t=>exact(a,x+u*t,b,y-v*t);
 let l=0,h=T;
 const cut=(f,step)=>{
  if(step>=0)l=mintrue(l,h,f);
  else h=mintrue(l,h,t=>!f(t))-1;
 };
 const f=val(a,p),j=val(b,p);
 cut(t=>f*(x+u*t)+j*(y-v*t)>=q,f*u-j*v);
 if(l>h)return null;
 cut(t=>{cuts++;return em(t)>=N;},BigInt(a)**BigInt(u)>=BigInt(b)**BigInt(v)?1:-1);
 if(l>h)return null;
 const B=pow(b,v,M);let I=1;while(B*I%M!==1)I++;
 const ratio=pow(a,u,M)*I%M;
 let t=0,cur=pow(a,x,M)*pow(b,y,M)%M,init=cur,k=null;
 do{phaseTests++;if(cur===R)k=t;cur=cur*ratio%M;t++;}while(cur!==init);
 if(k===null)return null;
 const nn=k+Math.max(0,Math.ceil((l-k)/t))*t;
 return nn<=h?x+u*nn:null;
}
function slow(z){
 const {a,b,c,d,W,p,q,M,N,R}=z;
 for(let x=0;x*c<=W;x++){if((W-x*c)%d)continue;scan++;
  const y=(W-x*c)/d,F=exact(a,x,b,y);
  if(val(a,p)*x+val(b,p)*y>=q&&F>=N&&Number(F%BigInt(M))===R)return x;
 }return null;
}
let seed=21681;const rr=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
let f=0;
for(let i=0;i<1600;i++){
 const M=[7,11,13,19,25,27,37][i%7],p=[2,3,5,7][i%4];
 const unit=()=>{let a;do{a=2+rr(59)}while(gcd(a,M)!==1);return a;};
 const a=unit(),b=unit(),c=1+rr(9),d=1+rr(9),W=1+rr(145);
 let N=exact(a,rr(15),b,rr(15));const R=rr(M),q=rr(8),z={a,b,c,d,W,p,q,M,N,R};
 const v=fast(z);ok(v===slow(z));if(v!==null)f++;
}
const z={a:12,b:5,c:2,d:1,W:10,p:2,q:4,M:37,N:2250000n,R:(37-pow(5,10,37))%37};
ok(fast(z)===null);
const vals=Array.from({length:6},(_,i)=>exact(12,i,5,10-2*i));
for(const [i,a,b] of [[1,1,2],[2,0,1],[3,0,2]]){
 const v=[i>=2,vals[i]>=z.N,Number(vals[i]%37n)===z.R];ok(v[a]&&v[b]);
}
console.log(JSON.stringify({matched:1600,feasible:f,magnitudeComparisons:cuts,orbitVisits:phaseTests,baselineValidAllocations:scan,controlResidue:z.R}));
