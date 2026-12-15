
const gcd=(a,b)=>b?gcd(b,a%b):a;
const rat=(a,b=1n)=>{const g=gcd(a,b);return [a/g,b/g];};
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]);
const pw=(x,k)=>rat(x[0]**BigInt(k),x[1]**BigInt(k));
const lt=(x,y)=>x[0]*y[1]<y[0]*x[1];
const def=(n,c)=>rat(3n**BigInt(c),BigInt(n)**3n);
const eps=rat(9n,8n),eta=mul(rat(3n),pw(rat(6n,7n),3)),cut=4n;
const assert=(x,s)=>{if(!x)throw Error(s||'assert');};
const C=[0,1],Add=[false,false];
for(let n=2;n<=128;n++){
 let a=n,m=n;for(let i=1;2*i<=n;i++)a=Math.min(a,C[i]+C[n-i]);
 for(let i=2;i*i<=n;i++)if(n%i===0)m=Math.min(m,C[i]+C[n/i]);
 C[n]=Math.min(a,m);Add[n]=C[n]===a;
}
const N=[];for(const a of [5,6]){
 const D=mul(rat(3n),pw(eps,a+1)),R=mul(pw(eps,a+1),pw(rat(129n,128n),3));
 assert(lt(D,mul(rat(81n),pw(rat(1n,2n),3))));
 assert(lt(D,mul(rat(9n),pw(rat(64n,67n),3))));
 assert(lt(R,mul(rat(3n),pw(rat(13n,14n),3)))); // +1 child >=13
 assert(lt(R,mul(rat(9n),pw(rat(4n,6n),3)))); // +2 child >=4
 assert(lt(R,mul(rat(27n),pw(rat(1n,2n),3))));
 assert(lt(R,pw(eps,8)));
 assert(lt(R,pw(def(5,5),2)));
 assert(lt(R,mul(def(5,5),pw(eps,2))));
 assert(lt(R,mul(def(7,6),eps)));
 const atoms=Array.from({length:13},(_,i)=>i+1).filter(n=>Add[n]&&lt(def(n,C[n]),R));
 assert(atoms.every(n=>[2,3,4,5,7,10].includes(n)));
 const smooth={2:[1,0,0,0],3:[0,1,0,0],4:[2,0,0,0],5:[0,0,1,0],7:[0,0,0,1],10:[1,0,1,0]};
 for(const n of atoms)assert(smooth[n].reduce((s,k,i)=>s+[2,3,5,6][i]*k,0)===C[n]);
 let m=0;while(lt(pw(eta,m+1),D))m++;
 const norm=n=>{while(n%3===0)n/=3;return n;};
 const A=Array.from({length:64},(_,i)=>2*i+1).filter(n=>n>=5&&Add[n]&&lt(def(n,C[n]),D));
 const canon=new Map();
 function enumerate(start,level,z,b){
  if(level>0&&lt(def(z,b),D))canon.set(norm(z),[z,b]);
  if(level===m)return;
  for(let i=start;i<A.length;i++){const n=A[i];if(lt(def(z*n,b+C[n]),D))enumerate(i,level+1,z*n,b+C[n]);}
 }
 enumerate(0,0,1,0);
 let h=4;while(BigInt(2**(a+1))*3n**BigInt(h)<127n**BigInt(m))h++;
 const tests=[];
 for(let k=2;k<h-1;k++)for(let l=2;l<h-k;l++){
  const Q=(1+2*3**k)*(1+2**a*3**l);
  assert(!canon.has(Q),'candidate a '+a+' Q '+Q);
  tests.push([k,l,Q]);
 }
 const states=[A.length,canon.size], cands=[...canon.keys()].sort((a,b)=>a-b);
 N.push({a,atoms,m,h,tests,states,cands});
}
console.log(JSON.stringify(N,null,2));
