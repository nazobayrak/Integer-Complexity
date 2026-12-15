
const gcd=(a,b)=>b?gcd(b,a%b):a;
const rat=(a,b=1n)=>{const g=gcd(a,b);return [a/g,b/g];};
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]);
const pw=(x,k)=>rat(x[0]**BigInt(k),x[1]**BigInt(k));
const lt=(x,y)=>x[0]*y[1]<y[0]*x[1];
const def=(n,c)=>rat(3n**BigInt(c),BigInt(n)**3n);
const eps=rat(9n,8n),eta=mul(rat(3n),pw(rat(6n,7n),3)),cut=4n;
const assert=(x,s)=>{if(!x)throw Error(s||'assert');};

const Y=4096, C=[0,1], add=[false,false];
for(let n=2;n<=Y;n++){
 let aa=n,pp=n;
 for(let i=1;2*i<=n;i++)aa=Math.min(aa,C[i]+C[n-i]);
 for(let i=2;i*i<=n;i++)if(n%i===0)pp=Math.min(pp,C[i]+C[n/i]);
 C[n]=Math.min(aa,pp);add[n]=C[n]===aa;
}
assert(!add[6]&&C[6]===5,'6 is not an optimal additive block');
const norm=n=>{while(n%3n===0n)n/=3n;return n;};
function states(A,D){
 const M=new Map([[1n,rat(1n)]]);
 let calls=0;
 function go(i,n,b){
  for(let j=i;j<A.length;j++){
   let k=b+A[j].c,x=n*BigInt(A[j].n),v=def(x,k);
   if(!lt(v,D))continue;
   calls++;
   let a=norm(x);
   if(!M.has(a)||lt(v,M.get(a)))M.set(a,v);
   go(j,x,k);
  }
 }
 go(0,1n,0); return {M,calls};
}
function valuation(n){let v=0;while(n%3n===0n){n/=3n;v++;}return v;}
const results=[];
for(const a of [7,8]){
 const D=mul(rat(3n),pw(eps,a+1)),R=mul(pw(eps,a+1),pw(rat(BigInt(Y+1),BigInt(Y)),3));
 assert(lt(D,rat(81n,8n))&&lt(D,mul(rat(9n),pw(rat(2048n,2051n),3))));
 assert(lt(R,rat(3n))&&lt(R,rat(27n,8n))&&lt(R,mul(rat(9n),pw(rat(5n,7n),3))));
 let h=2;while(lt(mul(rat(3n),pw(rat(BigInt(h),BigInt(h+1)),3)),R))h++;
 assert(h<=Y,'small table horizon');
 const A=Array.from({length:h},(_,i)=>i+1).filter(n=>add[n]&&norm(BigInt(n))!==1n&&lt(def(n,C[n]),R)).map(n=>({n,c:C[n]}));
 const {M,calls}=states(A,R),pairs=[];
 for(const [u,du] of M)for(const [v,dv] of M)if(u%2n===1n&&v%2n===0n&&lt(mul(du,dv),R))pairs.push([Number(u),Number(v)]);
 const V=Math.max(...pairs.map(x=>x[1]));
 assert(3*V<Y&&pairs.every(([w])=>w===1||w%9!==1),'odd multiplier obstruction');
 let b=2n**BigInt(a+1),q=2n+2n**BigInt(a),v=valuation(q);
 assert(v<2&&BigInt(V)<b*3n**BigInt(2-v),'normalized');
 const B=Array.from({length:Y>>1},(_,i)=>2*i+1).filter(n=>add[n]&&norm(BigInt(n))!==1n&&lt(def(n,C[n]),D)).map(n=>({n,c:C[n]}));
 const {M:SM,calls:smallCalls}=states(B,D);
 let m=0;while(lt(pw(eta,m+1),D))m++;
 let K=4;while(b*3n**BigInt(K)<BigInt(Y-1)**BigInt(m))K++;
 const targets=[];
 for(let k=2;k<K-1;k++)for(let l=2;l<K-k;l++){
  const Q=(1n+2n*3n**BigInt(k))*(1n+2n**BigInt(a)*3n**BigInt(l));
  assert(!SM.has(Q),'unsettled '+a+' '+k+' '+l+' '+Q);
  targets.push([k,l,String(Q)]);
 }
 results.push({a,h,A,calls,profileCount:M.size,pairs,V,valuation:v,smallAtoms:B.length,smallCalls,smallNormCount:SM.size,m,K,targets});
}
console.log(JSON.stringify(results,null,2));
