
const gcd=(a,b)=>b?gcd(b,a%b):a;
const rat=(a,b=1n)=>{const g=gcd(a,b);return [a/g,b/g];};
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]);
const pw=(x,k)=>rat(x[0]**BigInt(k),x[1]**BigInt(k));
const lt=(x,y)=>x[0]*y[1]<y[0]*x[1];
const def=(n,c)=>rat(3n**BigInt(c),BigInt(n)**3n);
const eps=rat(9n,8n),eta=mul(rat(3n),pw(rat(6n,7n),3)),cut=4n;
const assert=(x,s)=>{if(!x)throw Error(s||'assert');};

const Y=8192, C=[0,1], add=[false,false];
for(let n=2;n<=Y;n++){
 let aa=n,pp=n;
 for(let i=1;2*i<=n;i++)aa=Math.min(aa,C[i]+C[n-i]);
 for(let i=2;i*i<=n;i++)if(n%i===0)pp=Math.min(pp,C[i]+C[n/i]);
 C[n]=Math.min(aa,pp);add[n]=C[n]===aa;
}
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

const a=9,Z=1024,D=mul(rat(3n),pw(eps,10)),H=mul(pw(eps,10),pw(rat(8193n,8192n),3));
assert(lt(D,rat(81n,8n))&&lt(D,mul(rat(27n),pw(rat(4096n,4099n),3))));
assert(lt(mul(D,mul(rat(1n,9n),pw(rat(8193n,8191n),3))),eps));
assert(lt(H,rat(27n,8n))&&lt(H,mul(rat(9n),pw(rat(512n,514n),3))));
assert(lt(mul(H,mul(rat(1n,3n),pw(rat(1025n,1024n),3))),eps)&&lt(eps,eta));
const A=Array.from({length:Z},(_,i)=>i+1).filter(n=>add[n]&&norm(BigInt(n))!==1n&&lt(def(n,C[n]),H)).map(n=>({n,c:C[n]}));
const {M,calls}=states(A,H),pairs=[];
for(const [w,dw] of M)for(const [v,dv] of M)if(w%2n===1n&&v%2n===0n&&lt(mul(dw,dv),H))pairs.push([Number(w),Number(v)]);
const V=Math.max(...pairs.map(x=>x[1]));
const survivor=pairs.filter(([w])=>w%9===1);
assert(3*V<Y&&survivor.filter(([w])=>w!==1).map(x=>x.join()).join()==='19,2','finite residual');
assert(512%3===2&&514%3===1&&valuation(513n)===3&&valuation(4590n)===3);
assert(norm(513n+1024n*9n)===1081n&&norm(513n+1024n*27n)===1043n);
assert(norm(4590n+9218n*27n)===9388n);
const B=Array.from({length:Y>>1},(_,i)=>2*i+1).filter(n=>add[n]&&norm(BigInt(n))!==1n&&lt(def(n,C[n]),D)).map(n=>({n,c:C[n]}));
const {M:SM,calls:smallCalls}=states(B,D);
let m=0;while(lt(pw(eta,m+1),D))m++;
let K=4;while(1024n*3n**BigInt(K)<BigInt(Y-1)**BigInt(m))K++;
const targets=[],bad=[];
for(let k=2;k<K-1;k++)for(let l=2;l<K-k;l++){
 const Q=(1n+2n*3n**BigInt(k))*(1n+512n*3n**BigInt(l));
 assert(!SM.has(Q),'unsettled target');targets.push([k,l,String(Q)]);
}
console.log(JSON.stringify({A,calls,pairs,V,m,K,smallAtoms:B.length,smallCalls,smallNormCount:SM.size,targets,bad,survivor},null,2));
